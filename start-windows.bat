@echo off
REM Social Universe - Windows 快速启动脚本
REM 请确保已安装 Node.js 和 Neo4j Desktop

chcp 65001 >nul
cls

echo.
echo ======================================
echo  🌌 Social Universe - Windows 启动
echo ======================================
echo.

REM 检查 Node.js
echo 检查 Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 未找到 Node.js，请先安装
    echo 下载地址: https://nodejs.org/
    pause
    exit /b 1
)
echo ✅ Node.js 已安装
node --version

echo.
echo ======================================
echo  步骤 1: 后端初始化
echo ======================================
echo.

cd backend
if not exist "node_modules" (
    echo 安装后端依赖...
    call npm install
    if errorlevel 1 (
        echo ❌ 后端依赖安装失败
        pause
        exit /b 1
    )
)
echo ✅ 后端依赖已安装

echo.
echo ======================================
echo  步骤 2: 启动 Neo4j
echo ======================================
echo.
echo 请选择一种方式启动 Neo4j:
echo.
echo 方式 A: 使用 Neo4j Desktop (推荐)
echo   1. 打开 Neo4j Desktop 应用
echo   2. 创建新的 DBMS 或使用现有的
echo   3. 设置密码为 "password"
echo   4. 点击启动按钮
echo.
echo 方式 B: 使用 Docker
echo   docker run -d --name neo4j -p 7687:7687 -p 7474:7474 -e NEO4J_AUTH=neo4j/password neo4j:latest
echo.
echo 方式 C: 本地 Neo4j Server
echo   从 https://neo4j.com/download/ 下载并运行
echo.
echo.
echo 请先启动 Neo4j，然后按任意键继续...
pause

echo.
echo 初始化数据库...
node seed.js
if errorlevel 1 (
    echo ❌ 数据初始化失败。请检查 Neo4j 是否运行
    echo 确保 Neo4j 服务已启动并运行在 bolt://localhost:7687
    pause
    exit /b 1
)
echo ✅ 数据初始化成功

echo.
echo ===================================
echo  🔧 启动后端服务器
echo ===================================
echo.
echo 后端将在新窗口运行于 http://localhost:3001
echo 按 Ctrl+C 停止后端
echo.

start "Social Universe Backend" cmd /k "node index.js"
timeout /t 3

echo.
echo ===================================
echo  📦 前端初始化
echo ===================================
echo.

cd ..\frontend

if not exist "node_modules" (
    echo 安装前端依赖...
    call npm install
    if errorlevel 1 (
        echo ❌ 前端依赖安装失败
        pause
        exit /b 1
    )
)
echo ✅ 前端依赖已安装

echo.
echo ===================================
echo  🚀 启动前端应用
echo ===================================
echo.
echo 前端将在新窗口运行于 http://localhost:3000
echo 按 Ctrl+C 停止前端
echo.

start "Social Universe Frontend" cmd /k "npm start"

echo.
echo ✅ Social Universe 已启动！
echo.
echo 🌌 打开浏览器访问: http://localhost:3000
echo.
echo 相关地址:
echo   前端应用: http://localhost:3000
echo   后端 API: http://localhost:3001
echo   Neo4j Browser: http://localhost:7474
echo   API 健康检查: http://localhost:3001/api/health
echo.
echo 按任意键关闭此窗口...
pause
