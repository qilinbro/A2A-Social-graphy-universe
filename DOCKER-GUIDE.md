# 🐳 Docker 运行 Neo4j 指南

## Docker 密码说明

在我们提供的 Docker 启动命令中：

```bash
docker run -d --name neo4j -p 7687:7687 -p 7474:7474 -e NEO4J_AUTH=neo4j/password neo4j:latest
```

**密码是：`password`**

### 用户名和密码：
- **用户名**：`neo4j`
- **密码**：`password`

---

## Windows 上使用 Docker

### 1. 安装 Docker Desktop

1. 下载：https://www.docker.com/products/docker-desktop
2. 安装并重启电脑
3. 启用 WSL 2（Windows Subsystem for Linux 2）

### 2. 启动 Neo4j 容器

打开 **PowerShell** 或 **命令提示符**，运行：

```powershell
docker run -d --name neo4j -p 7687:7687 -p 7474:7474 -e NEO4J_AUTH=neo4j/password neo4j:latest
```

### 3. 验证容器运行

```powershell
docker ps
```

您应该看到 `neo4j` 容器在列表中。

### 4. 访问 Neo4j Browser

打开浏览器：http://localhost:7474

**登录信息：**
- 用户名：`neo4j`
- 密码：`password`

---

## Docker 常用命令

### 启动 Neo4j
```bash
docker run -d --name neo4j -p 7687:7687 -p 7474:7474 -e NEO4J_AUTH=neo4j/password neo4j:latest
```

### 停止容器
```bash
docker stop neo4j
```

### 启动已停止的容器
```bash
docker start neo4j
```

### 删除容器
```bash
docker rm neo4j
```

### 查看容器状态
```bash
docker ps              # 查看运行中的容器
docker ps -a          # 查看所有容器
docker logs neo4j     # 查看 Neo4j 日志
```

### 连接到容器
```bash
docker exec -it neo4j bash   # 进入容器 shell
```

---

## 修改 Neo4j 密码

### 方式 1：使用新密码重新启动

删除旧容器：
```bash
docker stop neo4j
docker rm neo4j
```

用新密码启动：
```bash
docker run -d --name neo4j -p 7687:7687 -p 7474:7474 -e NEO4J_AUTH=neo4j/yourNewPassword neo4j:latest
```

### 方式 2：在 Neo4j 中修改

1. 打开 http://localhost:7474
2. 登录（默认密码 `password`）
3. 运行查询：
```cypher
ALTER USER neo4j SET PASSWORD 'yourNewPassword'
```

---

## 后端连接 Docker Neo4j

修改 `backend/index.js` 中的连接字符串：

```javascript
const driver = neo4j.driver(
  'bolt://localhost:7687',
  neo4j.auth.basic('neo4j', 'password')  // 改为您的密码
);
```

---

## 故障排除

### ❌ 无法连接到 Docker

**检查docker是否运行：**
```bash
docker --version
```

**重启 Docker Desktop：**
- Windows：重新打开 Docker Desktop 应用

### ❌ 容器启动失败

查看日志：
```bash
docker logs neo4j
```

删除并重新创建：
```bash
docker stop neo4j && docker rm neo4j
docker run -d --name neo4j -p 7687:7687 -p 7474:7474 -e NEO4J_AUTH=neo4j/password neo4j:latest
```

### ❌ 端口被占用

改用其他端口：
```bash
docker run -d --name neo4j -p 7688:7687 -p 7475:7474 -e NEO4J_AUTH=neo4j/password neo4j:latest
```

---

## 持久化数据（重要）

添加数据卷以保存数据：

```bash
docker run -d \
  --name neo4j \
  -p 7687:7687 \
  -p 7474:7474 \
  -e NEO4J_AUTH=neo4j/password \
  -v neo4j_data:/data \
  neo4j:latest
```

---

## Docker Compose 方式（推荐）

创建 `docker-compose.yml`：

```yaml
version: '3.8'

services:
  neo4j:
    image: neo4j:latest
    ports:
      - "7687:7687"
      - "7474:7474"
    environment:
      - NEO4J_AUTH=neo4j/password
    volumes:
      - neo4j_data:/data

volumes:
  neo4j_data:
```

运行：
```bash
docker-compose up -d
```

---

## 常见问题

**Q: 如何找到现有容器的密码？**
A: 删除容器并使用已知密码重新启动。密码存储在容器启动命令中。

**Q: 可以改密码吗？**
A: 可以，在 Neo4j Browser 中运行 `ALTER USER neo4j SET PASSWORD 'newPassword'`

**Q: Docker 占用了多少空间？**
A: 约 600-800 MB

**Q: 如何备份数据？**
A: 使用 `docker cp` 或与卷一起备份 `/data` 目录

---

## 相关资源

- 📖 [`WINDOWS-GUIDE.md`](WINDOWS-GUIDE.md) - Windows 详细指南
- 🚀 [`HOW_TO_USE.md`](HOW_TO_USE.md) - 完整使用指南
- ⚡ [`QUICK-START.md`](QUICK-START.md) - 快速参考

**记住：我们使用的 Docker 密码是 `password`** ✅
