# 🌌 Social Universe - 快速参考

## ⚡ 30 秒快速启动

### Windows 用户

1. **双击运行**：`start-windows.bat`
2. **或使用 PowerShell**：`.\start-windows.ps1`
3. **打开浏览器**：http://localhost:3000

### Mac/Linux 用户

```bash
# 启动后端
cd backend && npm install && node seed.js && node index.js &

# 启动前端（新终端）
cd frontend && npm install && npm start
```

---

## 📋 安装检查清单

- [ ] 已安装 Node.js v14+
- [ ] 已安装 Neo4j（Desktop 或 Docker）
- [ ] 已启动 Neo4j 服务
- [ ] 已下载项目文件
- [ ] 已运行 `npm install` 在 backend 和 frontend 目录

---

## 🚀 启动顺序

```
1. 启动 Neo4j 数据库
   ↓
2. cd backend && node seed.js     (初始化数据)
   ↓
3. cd backend && node index.js    (启动服务器, 保持运行)
   ↓
4. cd frontend && npm start       (新终端, 自动打开浏览器)
```

---

## 🌐 访问地址

| 服务 | 地址 | 用途 |
|------|------|------|
| 前端应用 | http://localhost:3000 | 🌌 Social Universe UI |
| 后端 API | http://localhost:3001 | 数据接口 |
| Neo4j Browser | http://localhost:7474 | 数据库管理 |
| API 文档 | http://localhost:3001/api/health | 健康检查 |

---

## 📡 主要 API 端点

```bash
# 获取完整图谱
curl http://localhost:3001/api/graph

# 获取用户详情
curl http://localhost:3001/api/users/1

# 获取好友列表
curl http://localhost:3001/api/users/1/friends

# 获取推荐用户
curl http://localhost:3001/api/recommendations/1

# 获取统计信息
curl http://localhost:3001/api/stats

# 获取社区信息
curl http://localhost:3001/api/communities

# 健康检查
curl http://localhost:3001/api/health
```

---

## 🛠️ 故障排除

| 问题 | 解决方案 |
|------|---------|
| 无法连接 Neo4j | 检查 Neo4j 是否运行，端口 7687 |
| 前端白屏 | 清除浏览器缓存，刷新页面 |
| npm install 失败 | 运行 `npm cache clean --force` |
| 端口被占用 | 改用其他端口或关闭占用进程 |
| 后端连接超时 | 重启 Neo4j 服务 |

---

## 📁 重要文件

```
social-universe/
├── start-windows.bat       👈 Windows 快速启动
├── start-windows.ps1       👈 PowerShell 启动
├── WINDOWS-GUIDE.md        👈 详细 Windows 指南
├── HOW_TO_USE.md           👈 完整使用指南
├── DEVELOPMENT.md          👈 开发指南
├── README.md               👈 项目说明
├── backend/
│   ├── index.js            👈 API 服务器
│   └── seed.js             👈 数据初始化
└── frontend/
    └── src/
        ├── App.js          👈 主应用
        ├── Graph.js        👈 可视化
        └── components/     👈 UI 组件
```

---

## 🎯 常见操作

### 清空数据库

在 Neo4j Browser 中运行：
```cypher
MATCH (n) DETACH DELETE n;
```

### 重新初始化数据

```bash
cd backend
node seed.js
```

### 查看所有用户

```bash
curl http://localhost:3001/api/users
```

### 创建新用户

```bash
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{"id":"11","name":"Kate","community":"A","influence":7}'
```

### 添加好友关系

```bash
curl -X POST http://localhost:3001/api/users/1/friends/2
```

---

## 🎨 主题颜色

```css
/* 宇宙配色 */
--cyan: #00D4FF      /* 青色 */
--magenta: #FF00FF   /* 洋红色 */
--green: #00FF88     /* 绿色 */
--bg-dark: #0a0e27   /* 深蓝背景 */
--bg-purple: #1a1a3e /* 深紫背景 */
```

---

## 📚 更多资源

- 📖 完整文档：[`HOW_TO_USE.md`](HOW_TO_USE.md)
- 🔧 开发指南：[`DEVELOPMENT.md`](DEVELOPMENT.md)
- 🪟 Windows 指南：[`WINDOWS-GUIDE.md`](WINDOWS-GUIDE.md)
- 📝 项目描述：[`README.md`](README.md)

---

## 🆘 寻求帮助

1. 检查浏览器控制台（F12）中的错误
2. 查看后端终端的日志
3. 在 Neo4j Browser 中验证数据
4. 提交 GitHub Issue

---

## ✨ 键盘快捷键

| 快捷键 | 功能 |
|--------|------|
| F12 | 打开浏览器开发者工具 |
| Ctrl+C | 停止服务器 |
| Ctrl+L | 清屏 |
| Ctrl+Shift+Delete | 清除浏览器缓存 |

---

## 📱 功能概览

- ✅ 社交图谱可视化
- ✅ 用户搜索和筛选
- ✅ 好友列表管理
- ✅ AI 智能推荐
- ✅ 实时统计信息
- ✅ 交互式节点选择
- ✅ 动态拖拽布局
- ✅ 缩放和平移

---

## 🚀 下一步

1. 📖 阅读完整文档
2. 🔍 探索 API 端点
3. 🎨 自定义样式主题
4. 🤖 扩展推荐算法
5. 🔐 添加用户认证
6. 💬 实现实时通信

---

## 📄 许可证

MIT License - 自由使用和修改

---

**🌌 开始您的社交宇宙探索之旅吧！**

有问题？查看文档或提 Issue！✨
