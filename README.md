# Social Universe

一个融合社交图谱（Social Graph）与 AI Agent 的新型社交平台。通过宇宙星空主题，将用户抽象为星星，好友关系表现为星际连线，形成动态的社交宇宙。

## 项目特性

### 🌌 宇宙星空主题
- 深色背景与动态星空效果，营造沉浸式宇宙环境
- 用户节点以发光粒子形式呈现
- 好友关系通过柔性连线展示
- 交互时节点高亮，动态展开社交圈

### 🔗 社交图谱可视化
- 力导向图布局，自动优化节点位置
- 节点大小/亮度表示用户活跃度或社交影响力
- 实时展示用户间的复杂社交关系
- 支持探索多层级社交圈

### 🤖 AI Agent 推荐
- 个人 AI Agent（数字分身）
- Agent-to-Agent（A2A）通信机制
- 智能识别潜在连接
- 推荐流星/星光连接提示

### 💬 实时交互
- 点击节点查看用户详情
- 悬停连线显示关系详情
- 搜索功能快速定位用户
- 好友列表和推荐展示

## 技术栈

- **前端**: React + D3.js + CSS3 动画
- **后端**: Node.js + Express.js
- **数据库**: Neo4j（图数据库）
- **实时通信**: WebSocket（待实现）
- **可视化**: D3.js 力导向图

## 项目结构

```
social-universe/
├── frontend/           # React 前端应用
│   ├── src/
│   │   ├── App.js      # 主应用组件
│   │   ├── Graph.js    # 星空图谱组件
│   │   ├── components/ # 可复用组件
│   │   └── App.css     # 宇宙主题样式
│   └── package.json
├── backend/            # Node.js 后端服务
│   ├── index.js        # 服务器入口
│   ├── routes/         # API 路由
│   └── package.json
└── HOW_TO_USE.md       # 使用指南
```

## 快速开始

### 1. 克隆仓库或初始化项目

```bash
npm install
```

### 2. 配置数据库

修改 `backend/index.js` 中的 Neo4j 连接信息：

```javascript
const driver = neo4j.driver('bolt://localhost:7687', neo4j.auth.basic('neo4j', 'password'));
```

### 3. 启动后端服务

```bash
cd backend
node index.js
```

### 4. 启动前端应用

```bash
cd frontend
npm start
```

前端将在 `http://localhost:3000` 运行，后端在 `http://localhost:3001`。

### 5. 添加示例数据

在 Neo4j Browser 中执行：

```cypher
// 创建用户节点
CREATE (alice:User {id: '1', name: 'Alice', community: 'A', influence: 8})
CREATE (bob:User {id: '2', name: 'Bob', community: 'A', influence: 6})
CREATE (charlie:User {id: '3', name: 'Charlie', community: 'B', influence: 7})
CREATE (dave:User {id: '4', name: 'Dave', community: 'B', influence: 5})
CREATE (eve:User {id: '5', name: 'Eve', community: 'C', influence: 9})

// 创建好友关系
CREATE (alice)-[:FRIEND]->(bob)
CREATE (bob)-[:FRIEND]->(charlie)
CREATE (charlie)-[:FRIEND]->(dave)
CREATE (eve)-[:FRIEND]->(alice)
CREATE (dave)-[:FRIEND]->(eve)
```

## 主要功能

### 已实现
- ✅ 基础社交图谱可视化
- ✅ 力导向图布局
- ✅ 前后端框架搭建
- ✅ Neo4j 数据库集成

### 开发中
- 🔧 宇宙主题 CSS 美化
- 🔧 交互功能增强
- 🔧 用户认证系统

### 计划中
- 📋 AI Agent 匹配算法
- 📋 实时通信（WebSocket）
- 📋 用户个人页面
- 📋 消息系统
- 📋 社交推荐引擎

## 开发指南

### 添加新功能

1. 在 `frontend/src/components/` 中创建新组件
2. 在后端 `backend/` 中添加相应 API 端点
3. 将组件导入 `App.js` 并集成

### 样式规范

使用宇宙主题色彩：
- 主背景：深蓝/深紫（#0a0e27）
- 节点颜色：明亮的蓝/紫/青（#00D4FF, #FF00FF, #00FF88）
- 文字颜色：亮白（#FFFFFF）
- 连线颜色：柔和蓝（#4080FF）

## 常见问题

**Q: 如何重置数据库？**
A: 在 Neo4j Browser 中执行 `MATCH (n) DETACH DELETE n;` 清空所有数据。

**Q: 前端无法连接到后端？**
A: 检查 `frontend/package.json` 中的 proxy 配置是否正确设置为 `http://localhost:3001`。

## 贡献指南

欢迎提交 Pull Request 或 Issue！

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎通过 GitHub Issues 联系我们。

---

**Social Universe** - 探索宇宙中的社交网络 🌌✨
