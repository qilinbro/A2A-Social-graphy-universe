# 🌌 Social Universe 使用指南

欢迎使用 Social Universe！这是一个融合社交图谱与 AI Agent 的创新社交平台。

## 📋 目录

1. [快速开始](#快速开始)
2. [系统要求](#系统要求)
3. [详细安装步骤](#详细安装步骤)
4. [初始化数据](#初始化数据)
5. [运行应用](#运行应用)
6. [API 文档](#api-文档)
7. [功能介绍](#功能介绍)
8. [常见问题](#常见问题)
9. [开发指南](#开发指南)

## ⚡ 快速开始

```bash
# 1. 后端依赖安装
cd backend
npm install
node seed.js        # 初始化数据
node index.js       # 启动后端

# 2. 前端依赖安装（新终端）
cd frontend
npm install
npm start           # 启动前端
```

前端会在 `http://localhost:3000` 打开，后端在 `http://localhost:3001`。

## 💻 系统要求

- **Node.js**: v14.0.0 或更高版本
- **npm**: v6.0.0 或更高版本
- **Neo4j**: v4.0 或更高版本（Desktop 或 Server）
- **操作系统**: Windows, macOS, Linux

## 📦 详细安装步骤

### 步骤 1: 安装 Node.js 和 npm

访问 [https://nodejs.org](https://nodejs.org)，下载并安装 LTS 版本。

验证安装：
```bash
node --version
npm --version
```

### 步骤 2: 安装并启动 Neo4j

#### 选项 A: 使用 Neo4j Desktop（推荐）

1. 下载 [Neo4j Desktop](https://neo4j.com/download/)
2. 安装并打开应用
3. 创建新的 DBMS 实例
4. 设置密码（建议：`password`）
5. 启动 DBMS

#### 选项 B: 使用 Docker

```bash
docker run -d \
  --name neo4j \
  -p 7474:7474 \
  -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/password \
  neo4j:latest
```

### 步骤 3: 克隆或下载项目

```bash
git clone https://github.com/yourusername/social-universe.git
cd social-universe
```

### 步骤 4: 配置数据库连接

编辑 `backend/index.js`，确保数据库连接信息正确：

```javascript
const driver = neo4j.driver(
  'bolt://localhost:7687',  // 默认端口
  neo4j.auth.basic('neo4j', 'password')  // 用户名和密码
);
```

如果您的 Neo4j 运行在不同的主机或端口，请相应修改。

### 步骤 5: 安装依赖

```bash
# 后端依赖
cd backend
npm install

# 前端依赖
cd ../frontend
npm install
```

## 🌱 初始化数据

在启动应用之前，需要向数据库中添加示例数据。

```bash
cd backend
node seed.js
```

您应该看到类似的输出：

```
🌌 开始初始化 Social Universe 数据...

清空现有数据...
✅ 数据库已清空

创建用户节点...
✅ 创建了 10 个用户

创建好友关系...
✅ 创建了 20 个好友关系

📊 数据验证...
✅ 总用户数: 10
✅ 总关系数: 40

📈 社区统计:
  社区 A: 4 人, 平均影响力: 7.0, 最大影响力: 9
  社区 B: 3 人, 平均影响力: 7.3, 最大影响力: 8
  社区 C: 3 人, 平均影响力: 7.3, 最大影响力: 9

🌌 Social Universe 数据初始化完成！
```

## 🚀 运行应用

### 启动后端服务器

```bash
cd backend
node index.js
```

您应该看到：
```
✨ Social Universe Backend 在 http://localhost:3001 运行
📊 文档: http://localhost:3001/api/health
```

### 启动前端应用（新终端）

```bash
cd frontend
npm start
```

Craco 和 React 脚本会自动编译并在浏览器中打开 `http://localhost:3000`。

## 🌐 API 文档

### 核心端点

#### 1. 获取完整的社交图谱
```
GET /api/graph

响应:
{
  "nodes": [
    {"id": "1", "name": "Alice", "community": "A", "influence": 9},
    ...
  ],
  "links": [
    {"source": "1", "target": "2", "type": "FRIEND"},
    ...
  ],
  "success": true
}
```

#### 2. 获取用户详情
```
GET /api/users/:userId

示例: GET /api/users/1

响应:
{
  "id": "1",
  "name": "Alice",
  "community": "A",
  "influence": 9,
  "friendCount": 5,
  "success": true
}
```

#### 3. 获取用户好友列表
```
GET /api/users/:userId/friends

示例: GET /api/users/1/friends

响应:
{
  "friends": [
    {"id": "2", "name": "Bob", "community": "A", "influence": 7},
    ...
  ],
  "count": 5,
  "success": true
}
```

#### 4. 获取 AI 推荐用户
```
GET /api/recommendations/:userId

示例: GET /api/recommendations/1

响应:
{
  "recommendations": [
    {
      "id": "5",
      "name": "Eve",
      "community": "C",
      "influence": 9,
      "commonFriends": 2,
      "reason": "共同好友"
    },
    ...
  ],
  "count": 3,
  "success": true
}
```

#### 5. 添加新用户
```
POST /api/users

请求体:
{
  "id": "11",
  "name": "Kate",
  "community": "A",
  "influence": 7
}

响应:
{
  "message": "用户创建成功",
  "success": true
}
```

#### 6. 添加好友关系
```
POST /api/users/:userId/friends/:friendId

示例: POST /api/users/1/friends/11

响应:
{
  "message": "好友关系创建成功",
  "success": true
}
```

#### 7. 获取统计信息
```
GET /api/stats

响应:
{
  "totalUsers": 10,
  "totalConnections": 20,
  "avgConnections": "2.00",
  "success": true
}
```

#### 8. 获取社区信息
```
GET /api/communities

响应:
{
  "communities": [
    {
      "name": "A",
      "count": 4,
      "avgInfluence": "7.0"
    },
    ...
  ],
  "success": true
}
```

#### 9. AI 聊天 API
```
POST /api/chat

请求体:
{
  "userId": "1",
  "targetUserId": "2",
  "userMessage": "你好，很高兴认识你！"
}

响应:
{
  "userMessage": "你好，很高兴认识你！",
  "aiResponse": "你好！我也很高兴认识你。我们可能有很多共同的兴趣。",
  "sessionId": "chat_1_2",
  "timestamp": "2026-03-14T08:10:00.000Z",
  "success": true
}
```

#### 10. 获取聊天历史
```
GET /api/chat/:userId/history?targetUserId=2

示例: GET /api/chat/1/history?targetUserId=2

响应:
{
  "sessionId": "chat_1_2",
  "messages": [
    {
      "id": "msg_1",
      "content": "你好，很高兴认识你！",
      "sender": "1",
      "type": "user",
      "timestamp": "2026-03-14T08:10:00.000Z"
    },
    {
      "id": "msg_2",
      "content": "你好！我也很高兴认识你。",
      "sender": "ai_agent",
      "type": "ai",
      "timestamp": "2026-03-14T08:10:01.000Z"
    }
  ],
  "count": 2,
  "success": true
}
```

#### 11. 计算用户匹配度
```
GET /api/compatibility/:userId/:targetUserId

示例: GET /api/compatibility/1/2

响应:
{
  "userId": "1",
  "targetUserId": "2",
  "compatibility": 72,
  "messageCount": 5,
  "success": true
}
```

#### 12. 获取用户匹配度排行
```
GET /api/user/:userId/compatibility-scores

示例: GET /api/user/1/compatibility-scores

响应:
{
  "userId": "1",
  "compatibilityScores": [
    {
      "userId": "3",
      "name": "Charlie",
      "score": 85
    },
    {
      "userId": "2",
      "name": "Bob",
      "score": 72
    }
  ],
  "count": 2,
  "success": true
}
```

#### 13. 健康检查
```
GET /api/health

响应:
{
  "status": "ok",
  "message": "Social Universe Backend 运行中",
  "timestamp": "2026-03-14T08:10:00.000Z"
}
```

## ✨ 功能介绍

### 🔍 探索面板
- **搜索功能**: 输入用户名快速查找
- **清空选择**: 重置已选中的用户
- **查看全网络**: 返回完整的社交图谱视图

### 👤 用户信息卡片
- 显示选中用户的详细信息
- 社区、影响力、ID 等属性
- **AI 聊天按钮**: 启动 AI 对话并计算匹配度
- 点击关闭按钮隐藏面板

### 💬 AI 聊天系统（新功能）
用户可以与 AI Agent 进行自然对话，系统会根据对话内容智能计算用户间的匹配度：

- **实时对话**: 输入消息与 AI Agent 互动
- **智能响应**: AI 生成上下文相关的回复
- **匹配度实时显示**: 对话框上方显示当前匹配度百分比
- **聊天历史**: 保存完整的对话记录
- **匹配度分析**: 基于关键词、消息内容和交互频率计算

### ❤️ 匹配度排行面板（新功能）
显示用户与其他用户的匹配度排名：

- **排行榜**: 显示前 5 个匹配度最高的用户
- **匹配度等级**:
  - 🌟 极高匹配 (80-100%)：完美契合
  - ⭐ 高匹配 (60-79%)：很好的兼容性
  - 💫 中等匹配 (40-59%)：有一定共同点
  - ✨ 低匹配 (<40%)：需要深入了解
- **实时更新**: 在聊天后自动刷新排行
- **刷新按钮**: 手动更新匹配度数据

### 🌐 渐进透明效果（优化）
当选中某个用户焦点查看时：

- **焦点用户**: 清晰显示，附带外圈脉冲动画
- **关联用户**: 保持可见但透明度降低
- **其他用户**: 显著降低透明度（约 15%）
- **连线效果**: 非焦点连线变暗，焦点连线高亮
- **蚂蚁搬家效果**: 平滑过渡，提升视觉体验

### 🎯 布局优化（改进）
- **不重叠消息栏**: 聊天对话框、匹配度排行、用户卡片位置独立
- **平面网格布局**: 消息栏采用网格布局，避免相互遮挡
- **响应式设计**: 在获取设备自动调整布局
- **自适应定位**: 组件智能避开相互重叠

### 🎨 可视化交互
- **鼠标悬停**: 高亮相关节点和连线
- **点击节点**: 查看用户详情和启动聊天
- **拖拽节点**: 自由调整位置
- **缩放和平移**: 使用鼠标滚轮和拖拽进行操作
- **焦点视图**: 单击节点进入焦点模式查看关系网络

## ❓ 常见问题

### Q: 无法连接到 Neo4j 数据库
**A**: 检查以下几点：
1. Neo4j 是否已启动
2. 连接字符串是否正确
3. 用户名和密码是否正确
4. 防火墙是否阻止了 7687 端口

### Q: 前端无法连接后端
**A**: 
1. 确认后端已启动在 `http://localhost:3001`
2. 检查 `frontend/package.json` 中的 proxy 配置
3. 检查浏览器控制台是否有网络错误

### Q: 如何重置数据
**A**: 在 Neo4j Browser 中执行：
```cypher
MATCH (n) DETACH DELETE n;
```
然后重新运行 `node seed.js`

### Q: 如何修改示例数据
**A**: 编辑 `backend/seed.js` 中的 `users` 和 `friendships` 数组，然后运行脚本。

### Q: 应用崩溃了怎么办
**A**:
1. 检查终端错误信息
2. 确保所有依赖已安装
3. 尝试删除 `node_modules` 并重新安装：`npm install`
4. 清除前端缓存：`npm run build` 后 `npm start`

### Q: AI 聊天系统无法正常工作
**A**:
1. 检查后端 API 是否正常运行（访问 `http://localhost:3001/api/health`）
2. 确保 Neo4j 数据库已连接
3. 查看浏览器开发者工具（F12）的 Network 和 Console 标签页
4. 确认 `/api/chat` 端点返回 200 状态码

### Q: 匹配度计算不准确
**A**:
1. 增加对话轮次，匹配度会随对话内容增加而更准确
2. 检查对话中是否包含正面关键词（"同意"、"喜欢"、"好"等）
3. 对话内容越长，算法判断越准确
4. 如需更复杂的算法，深思在 `backend/index.js` 的 `calculateCompatibility()` 函数中修改

### Q: 聊天对话框与其他面板重叠
**A**:
1. 这是正常现象，系统采用 z-index 分层来管理优先级
2. 聊天对话框 (z-index: 45) 优先级高于匹配度面板 (z-index: 44)
3. 可以通过调整 CSS 中的 z-index 值来改变层级顺序
4. 建议在较大屏幕（1400px+）上使用以获得最佳体验

### Q: 渐进透明效果卡顿
**A**:
1. 这可能是由于节点过多导致的性能问题
2. 尝试减少图谱中的节点数量（修改 `backend/seed.js`）
3. 使用现代浏览器（Chrome、Firefox、Edge）以获得更好的性能
4. 禁用其他浏览器扩展可能会改善性能

### Q: 如何集成真实的 LLM API（如 OpenAI）
**A**:
1. 安装 OpenAI 客户端：`npm install openai`
2. 在 `backend/index.js` 中替换 `generateAIResponse()` 函数
3. 添加 API 密钥到环境变量（.env 文件）
4. 示例代码：
```javascript
const { Configuration, OpenAIApi } = require("openai");

const openai = new OpenAIApi(
  new Configuration({
    apiKey: process.env.OPENAI_API_KEY,
  })
);

const generateAIResponse = async (userMessage, userName, targetName) => {
  const response = await openai.createChatCompletion({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: `你是一个友好的 AI 助手，代表 ${userName} 与 ${targetName} 交流。`
      },
      {
        role: "user",
        content: userMessage
      }
    ],
  });
  return response.data.choices[0].message.content;
};
```

## 🔧 开发指南

### 项目结构

```
social-universe/
├── backend/
│   ├── index.js          # 主服务器文件（含 AI 聊天 API）
│   ├── seed.js           # 数据初始化脚本
│   ├── package.json
│   └── node_modules/
├── frontend/
│   ├── src/
│   │   ├── App.js        # 主应用组件（集成新组件）
│   │   ├── App.css       # 全局样式（含导入声明）
│   │   ├── Graph.js      # 图谱可视化组件（含渐进透明效果）
│   │   ├── index.js      # 入口文件
│   │   ├── components/
│   │   │   ├── UserCard.js           # 用户卡片
│   │   │   ├── ChatDialog.js         # AI 聊天对话框（新）
│   │   │   ├── CompatibilityPanel.js # 匹配度排行面板（新）
│   │   │   ├── FriendsList.js        # 好友列表
│   │   │   └── StatsPanel.js         # 统计信息面板
│   │   ├── styles/
│   │   │   ├── ChatDialog.css           # 聊天样式（新）
│   │   │   └── CompatibilityPanel.css   # 匹配度样式（新）
│   │   └── ...
│   ├── public/           # 静态资源
│   ├── package.json
│   ├── craco.config.js   # CRA 配置覆盖
│   └── node_modules/
├── README.md
└── HOW_TO_USE.md
```

### 新功能快速教程

#### 如何使用 AI 聊天系统

1. **打开聊天对话框**
   - 在图谱中点击选中某个用户
   - 在用户卡片中点击 "💬 AI 聊天" 按钮
   - 右下方会弹出聊天对话框

2. **进行对话**
   - 在底部输入框输入消息
   - 点击 📤 发送按钮或按 Enter 键
   - AI Agent 会生成智能回复

3. **查看匹配度**
   - 聊天框顶部显示实时匹配度百分比
   - 继续对话以提高匹配度准确性
   - 对话内容越丰富，匹配度越准确

#### 如何查看匹配度排行

1. **打开排行面板**
   - 选中任何用户后，右下角会显示 "❤️ 匹配度排行" 面板
   - 自动显示该用户与其他用户的匹配度前 5 名

2. **解读排行结果**
   - 🥇 第一名：最高匹配度用户
   - 🥈 第二名：第二高匹配度用户
   - 🥉 第三名：第三高匹配度用户
   - 带有匹配等级图标和百分比分数

3. **刷新数据**
   - 点击排行面板顶部的 🔄 刷新按钮
   - 系统会重新计算最新的匹配度排行

#### 如何利用渐进透明效果

1. **进入焦点视图**
   - 点击图谱中的任何用户节点
   - 该用户及其直接连接的用户会高亮显示
   - 其他用户会逐渐变透明

2. **返回全局视图**
   - 点击顶部 "× 返回全网络" 按钮
   - 或再次点击焦点用户的节点
   - 所有用户恢复正常显示

3. **利用透明效果分析**
   - 识别核心用户和边缘用户
   - 查看用户的直接人脉关系
   - 发现潜在的合作机会

### 添加新功能

#### 前端：创建新组件

1. 在 `frontend/src/components/` 中创建新文件
2. 编写 React 组件，并在 `frontend/src/styles/` 创建对应的 CSS 文件
3. 在 `App.js` 中导入和使用该组件

#### 后端：添加新 API

1. 在 `backend/index.js` 中添加新的路由处理器
2. 编写 Cypher 查询进行数据库操作
3. 使用 Postman 或 curl 测试 API
4. 在 HOW_TO_USE.md 中记录新的 API 端点

#### 扩展匹配度算法

当前匹配度的计算基于：
- **消息计数**: 每条消息贡献 5 分（上限 50 分）
- **关键词匹配**: 检测正面关键词（如"喜欢"、"同意"等），每个 8 分
- **消息长度**: 较长的消息表示投入更多，额外加分
- **最终范围**: 0-100 分

你可以在 `backend/index.js` 的 `calculateCompatibility()` 函数中修改算法，例如：
- 添加更多的关键词库
- 实现情感分析
- 考虑用户的影响力和社区信息
- 集成真实的 LLM API（如 OpenAI、Claude）

### 样式定制

修改 `frontend/src/App.css` 中的宇宙主题颜色：

```css
/* 主色调 */
--primary: #00D4FF;    /* 青色 */
--secondary: #FF00FF;  /* 洋红色 */
--accent: #00FF88;     /* 绿色 */
```

### 数据库查询

使用 Neo4j Browser 测试 Cypher 查询：
1. 打开 Neo4j Desktop
2. 打开 Browser
3. 执行查询

## 📞 支持和反馈

如有问题或建议，欢迎：
- 提交 GitHub Issue
- 发送 Pull Request
- 联系开发者

## 📄 许可证

MIT License - 详见 LICENSE 文件

---

**开始探索您的社交宇宙吧！** 🌌✨
