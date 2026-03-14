# 🌌 Social Universe - Windows 完整安装指南

## Windows 用户专用快速启动

### 最简单的方式：双击启动脚本

1. 打开项目根目录中的 [`start-windows.bat`](start-windows.bat)
2. 脚本会自动：
   - 检查 Node.js
   - 安装依赖
   - 初始化数据
   - 启动后端和前端

**就这么简单！** 🎉

---

## 分步手动安装

如果脚本不工作，请按以下步骤操作。

### 第一步：安装前置软件

#### 1.1 安装 Node.js

1. 访问 https://nodejs.org/
2. 下载 **LTS 版本**（推荐）
3. 运行安装程序，选择默认选项
4. 重启电脑

验证安装：
```cmd
node --version
npm --version
```

#### 1.2 安装 Neo4j

**推荐方式：Neo4j Desktop（最简单）**

1. 访问 https://neo4j.com/download/
2. 下载 **Neo4j Desktop** for Windows
3. 安装并打开应用
4. 创建新的 DBMS：
   - 点击"New"按钮
   - 输入名称（如 "Social Universe"）
   - 设置密码：`password`
   - 点击"Create"
5. 启动 DBMS：点击启动按钮

验证运行：
- 打开浏览器访问 http://localhost:7474
- 使用用户名 `neo4j` 和密码 `password` 登录

**可选方案：Docker Desktop**

1. 下载 https://www.docker.com/products/docker-desktop
2. 安装并启用 WSL 2
3. 打开 PowerShell（管理员）：
```powershell
docker run -d --name neo4j -p 7687:7687 -p 7474:7474 -e NEO4J_AUTH=neo4j/password neo4j:latest
```

---

### 第二步：克隆或下载项目

在命令行中（cmd.exe 或 PowerShell）：

```cmd
cd d:\
git clone https://github.com/yourusername/social-universe.git
cd social-universe
```

或者手动下载后解压。

---

### 第三步：安装后端依赖

打开 **命令提示符** 或 **PowerShell**，运行：

```cmd
cd backend
npm install
```

等待安装完成（可能需要 2-5 分钟）。

---

### 第四步：初始化数据库

确保 Neo4j 已启动，然后运行：

```cmd
node seed.js
```

**成功输出应该显示：**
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

🌌 Social Universe 数据初始化完成！
```

**如果失败，检查：**
- Neo4j 是否正在运行
- 密码是否为 `password`
- 连接字符串 `bolt://localhost:7687` 是否正确

---

### 第五步：启动后端服务器

```cmd
node index.js
```

**成功输出：**
```
✨ Social Universe Backend 在 http://localhost:3001 运行
📊 文档: http://localhost:3001/api/health
```

**保持此终端运行！** 不要关闭。

---

### 第六步：启动前端应用

**打开新的命令提示符/PowerShell** 窗口：

```cmd
cd frontend
npm install
npm start
```

**前端会自动在浏览器中打开** `http://localhost:3000`

---

## 验证安装

访问以下地址确认一切正常：

| 地址 | 说明 |
|------|------|
| http://localhost:3000 | 🌌 Social Universe 前端应用 |
| http://localhost:3001/api/health | 后端健康检查 |
| http://localhost:3001/api/graph | 获取图谱数据 |
| http://localhost:7474 | Neo4j Browser |

---

## 常见问题和解决方案

### ❌ 问题 1：无法连接 Neo4j

**错误信息：**
```
Error: connect ECONNREFUSED 127.0.0.1:7687
```

**原因和解决：**
1. 确认 Neo4j 已启动
   - Neo4j Desktop：检查绿色启动按钮
   - Docker：运行 `docker ps` 检查 neo4j 容器
2. 检查端口 7687 是否开放
3. 重启 Neo4j 服务

---

### ❌ 问题 2：npm install 失败

**错误信息：**
```
npm ERR! code E404
```

**解决方案：**
```cmd
npm cache clean --force
del node_modules
npm install
```

---

### ❌ 问题 3：前端无法连接到后端

**浏览器控制台错误：**
```
Failed to fetch /api/graph
```

**解决方案：**
1. 确认后端正在运行（检查终端）
2. 等待 5 秒后刷新浏览器
3. 检查 `frontend/package.json` 中的 proxy 配置：
```json
"proxy": "http://localhost:3001"
```

---

### ❌ 问题 4：port already in use

**错误信息：**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**解决方案：**

在 PowerShell 中找到占用端口的进程：
```powershell
netstat -ano | findstr :3000
```

然后关闭进程：
```powershell
taskkill /PID <PID> /F
```

或者改用其他端口：
```cmd
set PORT=3002 && npm start
```

---

### ❌ 问题 5：数据库连接超时

**解决方案：**
1. 检查防火墙是否阻止了 7687 端口
2. 尝试重启 Neo4j
3. 检查 `backend/index.js` 中的连接字符串

---

## 文物夹结构说明

```
social-universe/
├── start-windows.bat       ⭐ Windows 快速启动脚本
├── backend/
│   ├── index.js           # 服务器主文件
│   ├── seed.js            # 数据初始化
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── Graph.js
│   │   └── components/
│   └── package.json
├── README.md              # 项目说明
├── HOW_TO_USE.md          # 使用指南
└── WINDOWS-GUIDE.md       # 本文件
```

---

## 项目启动后

### 浏览应用

1. 打开 http://localhost:3000
2. 左侧面板显示好友列表
3. 右侧面板显示推荐用户
4. 点击任何节点查看用户详情
5. 拖拽节点调整位置

### 常用操作

- **搜索用户**：在搜索框输入用户名
- **查看详情**：点击任何节点
- **查看好友**：点击用户后，左侧列表更新
- **刷新数据**：点击"刷新推荐"按钮

---

## 停止应用

### 关闭后端
在后端终端中：`Ctrl + C`

### 关闭前端
在前端终端中：`Ctrl + C`

### 关闭 Neo4j
- **Desktop**：点击停止按钮
- **Docker**：`docker stop neo4j`

---

## 下一步

### 开发

查看 [`DEVELOPMENT.md`](DEVELOPMENT.md) 了解开发指南。

### 本地测试 API

使用 **Postman** 或 **curl**：

```cmd
REM 获取图谱
curl http://localhost:3001/api/graph

REM 获取用户详情
curl http://localhost:3001/api/users/1

REM 获取统计信息
curl http://localhost:3001/api/stats
```

---

## 获取帮助

- 📖 查看 [`HOW_TO_USE.md`](HOW_TO_USE.md)
- 🔧 查看 [`DEVELOPMENT.md`](DEVELOPMENT.md)
- 📋 查看 [`README.md`](README.md)
- 🐛 检查浏览器控制台错误（F12）

---

## 快速命令参考

```cmd
REM 启动后端
cd backend && node index.js

REM 启动前端
cd frontend && npm start

REM 初始化数据
cd backend && node seed.js

REM 清空数据库
REM 在 Neo4j Browser 中运行: MATCH (n) DETACH DELETE n;

REM 查看后端状态
curl http://localhost:3001/api/health

REM 查看所有用户
curl http://localhost:3001/api/stats
```

---

**祝您探索 Social Universe 愉快！** 🚀✨

有任何问题，欢迎提 Issue！
