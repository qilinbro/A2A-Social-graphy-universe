const express = require('express');
const neo4j = require('neo4j-driver');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const port = 3001;

// 简单的 AI 聊天模拟 - 在实际应用中应使用真实 LLM API
const generateAIResponse = (userMessage, userName, targetName) => {
  const responses = [
    `你好 ${targetName}！我是 ${userName}。${userMessage}`,
    `很高兴认识你 ${targetName}。我觉得 ${userMessage} 很好。`,
    `${targetName}，我们可能有共同的兴趣。${userMessage}`,
    `这是个有趣的想法。我想 ${userMessage} 对我们双方都有益。`,
    `我同意你的想法。${userMessage} 确实很重要。`
  ];
  return responses[Math.floor(Math.random() * responses.length)];
};

// 匹配度计算算法
const calculateCompatibility = (conversationHistory) => {
  if (!conversationHistory || conversationHistory.length === 0) {
    return 0;
  }

  let score = 0;
  let messageCount = conversationHistory.length;

  // 基础分数（每条消息 5 分，最多 50 分）
  score += Math.min(messageCount * 5, 50);

  // 分析对话内容关键词匹配
  const allText = conversationHistory.map(msg => msg.content.toLowerCase()).join(' ');
  
  const positiveKeywords = ['同意', '很好', '喜欢', '完美', '棒', '高兴', '有趣', '共同', '相同', '志同道合'];
  const matchedPositive = positiveKeywords.filter(kw => allText.includes(kw)).length;
  score += matchedPositive * 8; // 每个正面关键词 8 分

  // 对话连贯性评分（基于消息长度和交互频率）
  const avgMessageLength = allText.length / messageCount;
  if (avgMessageLength > 20) score += 10;
  if (avgMessageLength > 50) score += 10;

  // 确保分数在 0-100 范围内
  return Math.min(score, 100);
};

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// 创建上传目录
const uploadDir = path.join(__dirname, 'public/avatars');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// 配置 multer
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('只支持 JPG, PNG, GIF, WebP 格式'));
    }
  }
});

// Neo4j 驱动配置
const driver = neo4j.driver(
  'bolt://localhost:7687',
  neo4j.auth.basic('neo4j', 'password')
);

// API 端点

/**
 * 获取完整的社交图谱
 * GET /api/graph
 */
app.get('/api/graph', async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (n:User)
       OPTIONAL MATCH (n)-[r:FRIEND]-(m:User)
       RETURN n, r, m`
    );

    const nodes = [];
    const links = [];
    const nodeMap = new Map();

    result.records.forEach(record => {
      const n = record.get('n');
      const r = record.get('r');
      const m = record.get('m');

      // 添加节点
      if (n && !nodeMap.has(n.properties.id)) {
        const nodeData = {
          id: n.properties.id,
          name: n.properties.name,
          community: n.properties.community || 'A',
          influence: n.properties.influence || 5
        };
        nodes.push(nodeData);
        nodeMap.set(n.properties.id, nodeData);
      }

      // 添加关系
      if (r && m && !nodeMap.has(m.properties.id)) {
        const targetData = {
          id: m.properties.id,
          name: m.properties.name,
          community: m.properties.community || 'A',
          influence: m.properties.influence || 5
        };
        nodes.push(targetData);
        nodeMap.set(m.properties.id, targetData);
      }

      // 添加边
      if (r && m) {
        links.push({
          source: n.properties.id,
          target: m.properties.id,
          type: r.type
        });
      }
    });

    res.json({ nodes, links, success: true });
  } catch (error) {
    console.error('获取图谱数据错误:', error);
    res.status(500).json({ error: '获取图谱数据失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 上传用户头像
 * POST /api/users/:userId/avatar
 */
app.post('/api/users/:userId/avatar', upload.single('avatar'), async (req, res) => {
  const session = driver.session();
  try {
    if (!req.file) {
      return res.status(400).json({ error: '未上传文件', success: false });
    }

    const avatarUrl = `/avatars/${req.file.filename}`;
    
    await session.run(
      `MATCH (u:User {id: $userId})
       SET u.avatar = $avatarUrl
       RETURN u`,
      { userId: req.params.userId, avatarUrl }
    );

    res.json({
      message: '头像上传成功',
      avatarUrl,
      success: true
    });
  } catch (error) {
    console.error('头像上传错误:', error);
    res.status(500).json({ error: '头像上传失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 获取用户详情
 * GET /api/users/:userId
 */
app.get('/api/users/:userId', async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (u:User {id: $userId})
       OPTIONAL MATCH (u)-[:FRIEND]-(friends:User)
       RETURN u, COUNT(friends) as friendCount`,
      { userId: req.params.userId }
    );

    if (result.records.length === 0) {
      return res.status(404).json({ error: '用户不存在', success: false });
    }

    const record = result.records[0];
    const user = record.get('u').properties;
    const friendCount = record.get('friendCount').toNumber();

    res.json({
      ...user,
      friendCount,
      success: true
    });
  } catch (error) {
    console.error('获取用户详情错误:', error);
    res.status(500).json({ error: '获取用户详情失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 获取用户的好友列表
 * GET /api/users/:userId/friends
 */
app.get('/api/users/:userId/friends', async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (u:User {id: $userId})-[:FRIEND]-(friends:User)
       RETURN friends ORDER BY friends.influence DESC`,
      { userId: req.params.userId }
    );

    const friends = result.records.map(record => record.get('friends').properties);

    res.json({
      friends,
      count: friends.length,
      success: true
    });
  } catch (error) {
    console.error('获取好友列表错误:', error);
    res.status(500).json({ error: '获取好友列表失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 获取推荐用户 (AI Agent 推荐)
 * GET /api/recommendations/:userId
 */
app.get('/api/recommendations/:userId', async (req, res) => {
  const session = driver.session();
  try {
    // 推荐逻辑：用户的朋友的朋友（Common Neighbor 算法）
    const result = await session.run(
      `MATCH (u:User {id: $userId})-[:FRIEND]-(friend)-[:FRIEND]-(recommended:User)
       WHERE recommended.id <> $userId AND NOT (u)-[:FRIEND]-(recommended)
       RETURN recommended, COUNT(*) as commonFriends
       ORDER BY commonFriends DESC, recommended.influence DESC
       LIMIT 10`,
      { userId: req.params.userId }
    );

    const recommendations = result.records.map(record => ({
      ...record.get('recommended').properties,
      commonFriends: record.get('commonFriends').toNumber(),
      reason: '共同好友'
    }));

    res.json({
      recommendations,
      count: recommendations.length,
      success: true
    });
  } catch (error) {
    console.error('获取推荐用户错误:', error);
    res.status(500).json({ error: '获取推荐用户失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 添加新用户
 * POST /api/users
 */
app.post('/api/users', async (req, res) => {
  const session = driver.session();
  try {
    const { id, name, community, influence } = req.body;

    if (!id || !name) {
      return res.status(400).json({ 
        error: '缺少必要字段 (id, name)', 
        success: false 
      });
    }

    await session.run(
      `CREATE (u:User {id: $id, name: $name, community: $community, influence: $influence})`,
      { 
        id, 
        name, 
        community: community || 'A',
        influence: influence || 5
      }
    );

    res.json({ 
      message: '用户创建成功',
      success: true 
    });
  } catch (error) {
    console.error('创建用户错误:', error);
    res.status(500).json({ error: '创建用户失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 添加好友关系
 * POST /api/users/:userId/friends/:friendId
 */
app.post('/api/users/:userId/friends/:friendId', async (req, res) => {
  const session = driver.session();
  try {
    const { userId, friendId } = req.params;

    await session.run(
      `MATCH (u:User {id: $userId}), (f:User {id: $friendId})
       CREATE (u)-[:FRIEND]->(f)`,
      { userId, friendId }
    );

    res.json({ 
      message: '好友关系创建成功',
      success: true 
    });
  } catch (error) {
    console.error('创建好友关系错误:', error);
    res.status(500).json({ error: '创建好友关系失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 获取统计信息
 * GET /api/stats
 */
app.get('/api/stats', async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (u:User)
       WITH COUNT(u) as totalUsers
       MATCH (u1:User)-[:FRIEND]-(u2:User)
       WITH totalUsers, COUNT(*) as totalFriendships
       RETURN totalUsers, totalFriendships / 2 as totalConnections`
    );

    const record = result.records[0];
    const totalUsers = record.get('totalUsers').toNumber();
    const totalConnections = record.get('totalConnections').toNumber();

    res.json({
      totalUsers,
      totalConnections,
      avgConnections: totalUsers > 0 ? (totalConnections / totalUsers).toFixed(2) : 0,
      success: true
    });
  } catch (error) {
    console.error('获取统计信息错误:', error);
    res.status(500).json({ error: '获取统计信息失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * AI 聊天 API - 与 AI Agent 对话
 * POST /api/chat
 */
app.post('/api/chat', async (req, res) => {
  const session = driver.session();
  try {
    const { userId, targetUserId, userMessage } = req.body;

    if (!userId || !userMessage) {
      return res.status(400).json({
        error: '缺少必要字段 (userId, userMessage)',
        success: false
      });
    }

    // 获取用户信息
    const userResult = await session.run(
      `MATCH (u:User {id: $userId}) RETURN u`,
      { userId }
    );

    if (userResult.records.length === 0) {
      return res.status(404).json({ error: '用户不存在', success: false });
    }

    const user = userResult.records[0].get('u').properties;
    const targetName = targetUserId ? `User_${targetUserId}` : 'AI_Agent';

    // 生成 AI 响应
    const aiResponse = generateAIResponse(userMessage, user.name, targetName);

    // 存储聊天记录到数据库
    const timestamp = new Date().toISOString();
    
    // 创建或更新聊天会话节点
    const sessionId = `chat_${userId}_${targetUserId || 'ai'}`;
    
    await session.run(
      `MATCH (u:User {id: $userId})
       MERGE (c:ChatSession {id: $sessionId})
       ON CREATE SET c.createdAt = $timestamp, c.messageCount = 1
       ON MATCH SET c.messageCount = c.messageCount + 1, c.updatedAt = $timestamp
       MERGE (u)-[:HAS_CHAT]->(c)
       `,
      { userId, sessionId, timestamp }
    );

    // 存储消息
    const messageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await session.run(
      `MATCH (c:ChatSession {id: $sessionId})
       CREATE (m:Message {
         id: $messageId,
         content: $content,
         sender: $sender,
         timestamp: $timestamp,
         type: $type
       })
       MERGE (c)-[:HAS_MESSAGE]->(m)`,
      {
        sessionId,
        messageId,
        content: userMessage,
        sender: userId,
        timestamp,
        type: 'user'
      }
    );

    // 存储 AI 响应
    const aiMessageId = `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await session.run(
      `MATCH (c:ChatSession {id: $sessionId})
       CREATE (m:Message {
         id: $aiMessageId,
         content: $content,
         sender: $sender,
         timestamp: $timestamp,
         type: $type
       })
       MERGE (c)-[:HAS_MESSAGE]->(m)`,
      {
        sessionId,
        aiMessageId,
        content: aiResponse,
        sender: 'ai_agent',
        timestamp,
        type: 'ai'
      }
    );

    res.json({
      userMessage,
      aiResponse,
      sessionId,
      timestamp,
      success: true
    });
  } catch (error) {
    console.error('聊天错误:', error);
    res.status(500).json({ error: '聊天失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 获取聊天历史
 * GET /api/chat/:userId/history
 */
app.get('/api/chat/:userId/history', async (req, res) => {
  const session = driver.session();
  try {
    const { userId } = req.params;
    const { targetUserId } = req.query;

    const sessionId = `chat_${userId}_${targetUserId || 'ai'}`;

    const result = await session.run(
      `MATCH (c:ChatSession {id: $sessionId})-[:HAS_MESSAGE]->(m:Message)
       RETURN m ORDER BY m.timestamp ASC`,
      { sessionId }
    );

    const messages = result.records.map(record => record.get('m').properties);

    res.json({
      sessionId,
      messages,
      count: messages.length,
      success: true
    });
  } catch (error) {
    console.error('获取聊天历史错误:', error);
    res.status(500).json({ error: '获取聊天历史失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 计算用户匹配度
 * GET /api/compatibility/:userId/:targetUserId
 */
app.get('/api/compatibility/:userId/:targetUserId', async (req, res) => {
  const session = driver.session();
  try {
    const { userId, targetUserId } = req.params;

    // 获取两用户之间的聊天记录
    const sessionId = `chat_${userId}_${targetUserId}`;

    const result = await session.run(
      `MATCH (c:ChatSession {id: $sessionId})-[:HAS_MESSAGE]->(m:Message)
       RETURN m ORDER BY m.timestamp ASC`,
      { sessionId }
    );

    const messages = result.records.map(record => record.get('m').properties);
    const compatibility = calculateCompatibility(messages);

    // 存储或更新匹配度关系
    await session.run(
      `MATCH (u1:User {id: $userId}), (u2:User {id: $targetUserId})
       MERGE (u1)-[r:COMPATIBILITY]->(u2)
       SET r.score = $score, r.updatedAt = $timestamp`,
      {
        userId,
        targetUserId,
        score: compatibility,
        timestamp: new Date().toISOString()
      }
    );

    res.json({
      userId,
      targetUserId,
      compatibility: Math.round(compatibility),
      messageCount: messages.length,
      success: true
    });
  } catch (error) {
    console.error('计算匹配度错误:', error);
    res.status(500).json({ error: '计算匹配度失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 获取所有用户的匹配度
 * GET /api/user/:userId/compatibility-scores
 */
app.get('/api/user/:userId/compatibility-scores', async (req, res) => {
  const session = driver.session();
  try {
    const { userId } = req.params;

    const result = await session.run(
      `MATCH (u:User {id: $userId})-[r:COMPATIBILITY]->(other:User)
       RETURN other.id, other.name, r.score as score
       ORDER BY r.score DESC`,
      { userId }
    );

    const compatibilityScores = result.records.map(record => ({
      userId: record.get('other.id'),
      name: record.get('other.name'),
      score: record.get('score')
    }));

    res.json({
      userId,
      compatibilityScores,
      count: compatibilityScores.length,
      success: true
    });
  } catch (error) {
    console.error('获取匹配度分数错误:', error);
    res.status(500).json({ error: '获取匹配度分数失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 获取社区信息
 * GET /api/communities
 */
app.get('/api/communities', async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run(
      `MATCH (u:User)
       RETURN u.community as community, COUNT(u) as count, AVG(u.influence) as avgInfluence
       GROUP BY community`
    );

    const communities = result.records.map(record => ({
      name: record.get('community'),
      count: record.get('count').toNumber(),
      avgInfluence: record.get('avgInfluence').toFixed(2)
    }));

    res.json({
      communities,
      success: true
    });
  } catch (error) {
    console.error('获取社区信息错误:', error);
    res.status(500).json({ error: '获取社区信息失败', success: false });
  } finally {
    await session.close();
  }
});

/**
 * 健康检查
 * GET /api/health
 */
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Social Universe Backend 运行中',
    timestamp: new Date().toISOString()
  });
});

// 错误处理
app.use((err, req, res, next) => {
  console.error('错误:', err);
  res.status(500).json({ 
    error: '服务器内部错误', 
    success: false 
  });
});

// 启动服务器
app.listen(port, () => {
  console.log(`✨ Social Universe Backend 在 http://localhost:${port} 运行`);
  console.log(`📊 文档: http://localhost:${port}/api/health`);
});

// 优雅关闭
process.on('SIGINT', async () => {
  console.log('关闭服务器...');
  await driver.close();
  process.exit(0);
});
