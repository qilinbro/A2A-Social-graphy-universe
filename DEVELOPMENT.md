# 🌌 Social Universe - 开发与部署指南

## 本地开发设置

### 前置条件

- Node.js v14.0.0+
- npm v6.0.0+
- Neo4j v4.0+

### 开发流程

#### 1. 启动 Neo4j 数据库

```bash
# 使用 Neo4j Desktop 或 Docker
docker run -d --name neo4j -p 7474:7474 -p 7687:7687 -e NEO4J_AUTH=neo4j/password neo4j:latest
```

#### 2. 初始化示例数据

```bash
cd backend
npm install
node seed.js
```

#### 3. 启动后端服务（终端1）

```bash
cd backend
node index.js
```

后端将运行在 `http://localhost:3001`

#### 4. 启动前端开发服务（终端2）

```bash
cd frontend
npm install
npm start
```

前端将在浏览器中打开 `http://localhost:3000`

## 项目架构

### 前端（Frontend）

```
frontend/
├── public/              # 静态资源
├── src/
│   ├── components/      # 可复用组件
│   │   ├── UserCard.js       # 用户卡片组件
│   │   ├── FriendsList.js    # 好友列表组件
│   │   └── StatsPanel.js     # 统计信息面板
│   ├── App.js           # 主应用组件
│   ├── App.css          # 宇宙主题样式
│   ├── Graph.js         # 图谱可视化组件（D3.js）
│   └── index.js         # 入口文件
├── package.json
├── craco.config.js      # CRA 配置覆盖
└── .env                 # 环境变量
```

**前端技术栈**：
- React 19
- D3.js 力导向图
- CSS3 动画与渐变
- Craco（Create React App 配置覆盖）

### 后端（Backend）

```
backend/
├── index.js             # Express 服务器 & API 路由
├── seed.js              # 数据库初始化脚本
├── package.json
└── node_modules/
```

**后端技术栈**：
- Express.js
- Neo4j 驱动
- CORS 中间件

## API 端点完整列表

### 图谱数据

| 方法 | 端点 | 描述 |
|------|------|------|
| GET | `/api/graph` | 获取完整社交图谱 |
| GET | `/api/stats` | 获取统计信息 |
| GET | `/api/communities` | 获取社区信息 |

### 用户管理

| 方法 | 端点 | 描述 |
|------|------|------|
| GET | `/api/users/:userId` | 获取用户详情 |
| POST | `/api/users` | 创建新用户 |
| GET | `/api/users/:userId/friends` | 获取用户好友列表 |
| POST | `/api/users/:userId/friends/:friendId` | 添加好友关系 |

### AI 推荐

| 方法 | 端点 | 描述 |
|------|------|------|
| GET | `/api/recommendations/:userId` | 获取用户推荐 |

### 系统

| 方法 | 端点 | 描述 |
|------|------|------|
| GET | `/api/health` | 健康检查 |

## 功能模块详解

### 1. 图谱可视化模块（Graph.js）

**功能**：
- 力导向图布局
- 节点/边渲染
- 交互高亮
- 拖拽功能
- 缩放和平移

**关键依赖**：D3.js

```javascript
// 力模拟配置
const simulation = d3.forceSimulation(nodes)
  .force('link', d3.forceLink(links).distance(80).strength(0.5))
  .force('charge', d3.forceManyBody().strength(-300))
  .force('center', d3.forceCenter(width/2, height/2))
  .force('collision', d3.forceCollide().radius(25));
```

### 2. 用户界面模块

#### UserCard 组件
- 显示用户详情
- 执行用户操作
- 模态对话框设计

#### FriendsList 组件
- 显示用户好友
- 好友导航
- 动态加载

#### StatsPanel 组件
- 显示全局统计
- 实时更新
- 刷新功能

### 3. 后端 API 模块

**数据库查询优化**：
```cypher
// 推荐算法：共同好友
MATCH (u:User {id: $userId})-[:FRIEND]-(friend)-[:FRIEND]-(recommended:User)
WHERE recommended.id <> $userId AND NOT (u)-[:FRIEND]-(recommended)
RETURN recommended, COUNT(*) as commonFriends
ORDER BY commonFriends DESC, recommended.influence DESC
LIMIT 10
```

## 样式主题

### 宇宙颜色方案

```css
/* 青色 */
--cyan: #00D4FF;

/* 洋红色 */
--magenta: #FF00FF;

/* 绿色 */
--green: #00FF88;

/* 深蓝背景 */
--bg-dark: #0a0e27;

/* 深紫背景 */
--bg-purple: #1a1a3e;
```

### 动画效果

- **发光效果**（glow）：标题闪烁
- **脉冲效果**（pulse）：推荐指示
- **滑入效果**（slideIn）：卡片出现
- **星光动画**（starlight）：推荐节点闪烁
- **流星动画**（meteor）：连接提示

## 开发最佳实践

### 添加新功能步骤

1. **前端**：
   - 在 `components/` 中创建新组件
   - 导入到 `App.js`
   - 编写相应的 CSS 样式

2. **后端**：
   - 在 `index.js` 中添加新路由
   - 编写 Cypher 查询
   - 使用 Postman 测试

3. **数据库**：
   - 在 `seed.js` 中添加初始化逻辑
   - 运行脚本验证

### 代码规范

```javascript
// 使用箭头函数
const handleClick = (event) => {
  // 处理逻辑
};

// 使用 async/await
const fetchData = async () => {
  try {
    const response = await fetch('/api/endpoint');
    const data = await response.json();
  } catch (error) {
    console.error('Error:', error);
  }
};

// 使用结构赋值
const { id, name, community } = user;
```

## 性能优化建议

1. **前端**：
   - 使用 React.memo 避免不必要渲染
   - 虚拟化长列表
   - 代码分割和懒加载

2. **后端**：
   - 添加数据库索引
   - 实现 API 缓存
   - 使用连接池

3. **数据库**：
   - 创建节点标签索引
   - 优化 Cypher 查询
   - 定期分析和优化

## 部署指南

### Docker 部署

#### 创建 Dockerfile（前端）

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY frontend .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

#### 创建 docker-compose.yml

```yaml
version: '3.8'
services:
  neo4j:
    image: neo4j:latest
    ports:
      - "7687:7687"
    environment:
      NEO4J_AUTH: neo4j/password

  backend:
    build: ./backend
    ports:
      - "3001:3001"
    depends_on:
      - neo4j

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    depends_on:
      - backend
```

### 云部署

**推荐平台**：
- Vercel（前端）
- Railway / Railway.app（后端）
- AuraDB（Neo4j 托管）

## 故障排除

### 常见问题解决

1. **Neo4j 连接失败**
   - 检查数据库是否运行
   - 验证连接字符串
   - 检查防火墙设置

2. **前后端通信失败**
   - 确认 proxy 配置
   - 检查 CORS 设置
   - 查看浏览器控制台

3. **数据不更新**
   - 清空浏览器缓存
   - 重启后端服务
   - 检查数据库连接

## 贡献指南

欢迎提交 PR 和 Issue！

1. Fork 项目
2. 创建特性分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 许可证

MIT License

---

**社交宇宙，等待您的探索！** 🚀✨
