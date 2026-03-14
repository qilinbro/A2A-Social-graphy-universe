#!/usr/bin/env pwsh
# Social Universe - Windows PowerShell 启动脚本
# 用法: .\start-windows.ps1

# 设置编码
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host "`n" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "🌌 Social Universe - Windows 启动" -ForegroundColor Magenta
Write-Host "======================================" -ForegroundColor Cyan

# 检查 Node.js
Write-Host "`n检查 Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js 已安装: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ 未找到 Node.js，请先安装" -ForegroundColor Red
    Write-Host "下载地址: https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "按 Enter 退出"
    exit 1
}

# 后端初始化
Write-Host "`n======================================" -ForegroundColor Cyan
Write-Host "步骤 1: 后端初始化" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan

cd backend

if (-not (Test-Path "node_modules")) {
    Write-Host "`n安装后端依赖..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ 后端依赖安装失败" -ForegroundColor Red
        Read-Host "按 Enter 退出"
        exit 1
    }
}
Write-Host "✅ 后端依赖已安装" -ForegroundColor Green

# Neo4j 检查
Write-Host "`n======================================" -ForegroundColor Cyan
Write-Host "步骤 2: Neo4j 检查" -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan

Write-Host "`n请选择一种方式启动 Neo4j:" -ForegroundColor Yellow
Write-Host "`n方式 A: 使用 Neo4j Desktop (推荐)" -ForegroundColor Cyan
Write-Host "  1. 打开 Neo4j Desktop 应用" -ForegroundColor White
Write-Host "  2. 创建新的 DBMS 或使用现有的" -ForegroundColor White
Write-Host "  3. 设置密码为 'password'" -ForegroundColor White
Write-Host "  4. 点击启动按钮" -ForegroundColor White

Write-Host "`n方式 B: 使用 Docker" -ForegroundColor Cyan
Write-Host "  docker run -d --name neo4j -p 7687:7687 -p 7474:7474 -e NEO4J_AUTH=neo4j/password neo4j:latest" -ForegroundColor White

Write-Host "`n方式 C: 本地 Neo4j Server" -ForegroundColor Cyan
Write-Host "  从 https://neo4j.com/download/ 下载并运行" -ForegroundColor White

Read-Host "`n请先启动 Neo4j，然后按 Enter 继续"

# 初始化数据
Write-Host "`n初始化数据库..." -ForegroundColor Yellow
node seed.js
if ($LASTEXITCODE -ne 0) {
    Write-Host "`n❌ 数据初始化失败。请检查 Neo4j 是否运行" -ForegroundColor Red
    Write-Host "确保 Neo4j 服务已启动并运行在 bolt://localhost:7687" -ForegroundColor Yellow
    Read-Host "按 Enter 退出"
    exit 1
}
Write-Host "`n✅ 数据初始化成功" -ForegroundColor Green

# 启动后端
Write-Host "`n====================================" -ForegroundColor Cyan
Write-Host "🔧 启动后端服务器" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

Write-Host "`n后端将在新窗口运行于 http://localhost:3001" -ForegroundColor Green
Write-Host "按 Ctrl+C 停止后端`n" -ForegroundColor Yellow

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd $(Get-Location)\..\..; node index.js" -WindowStyle Normal

Start-Sleep -Seconds 3

# 前端初始化
Write-Host "`n====================================" -ForegroundColor Cyan
Write-Host "📦 前端初始化" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

cd ..\frontend

if (-not (Test-Path "node_modules")) {
    Write-Host "`n安装前端依赖..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ 前端依赖安装失败" -ForegroundColor Red
        Read-Host "按 Enter 退出"
        exit 1
    }
}
Write-Host "✅ 前端依赖已安装" -ForegroundColor Green

# 启动前端
Write-Host "`n====================================" -ForegroundColor Cyan
Write-Host "🚀 启动前端应用" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan

Write-Host "`n前端将在新窗口运行于 http://localhost:3000" -ForegroundColor Green
Write-Host "按 Ctrl+C 停止前端`n" -ForegroundColor Yellow

Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm start"

# 最终信息
Write-Host "`n✅ Social Universe 已启动！`n" -ForegroundColor Green
Write-Host "🌌 打开浏览器访问: http://localhost:3000`n" -ForegroundColor Magenta

Write-Host "相关地址:" -ForegroundColor Cyan
Write-Host "  前端应用: http://localhost:3000" -ForegroundColor White
Write-Host "  后端 API: http://localhost:3001" -ForegroundColor White
Write-Host "  Neo4j Browser: http://localhost:7474" -ForegroundColor White
Write-Host "  API 健康检查: http://localhost:3001/api/health`n" -ForegroundColor White

Write-Host "按任意键关闭此窗口..." -ForegroundColor Yellow
Read-Host
