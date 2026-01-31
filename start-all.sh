#!/bin/bash

echo "🚀 启动记账应用（前端 + 后端）"
echo ""

# 1. 启动后端 API 服务
echo "📦 启动股票数据 API（端口 5001）..."
cd ~/Desktop/ai小玩应儿/记账应用/stock_api

# 检查依赖
if ! python3 -c "import flask, yfinance" 2>/dev/null; then
    echo "   安装 Python 依赖..."
    pip3 install -q flask flask-cors yfinance
fi

# 启动后端（后台）
python3 stock_api.py > /tmp/stock_api.log 2>&1 &
BACKEND_PID=$!

echo "   ✅ 后端 API 已启动 (PID: $BACKEND_PID)"
echo "   📡 地址: http://localhost:5001"
echo ""

# 等待后端启动
echo "   等待后端服务准备..."
sleep 3

# 2. 启动前端应用
echo "🎨 启动前端应用（Vite）..."
cd ~/Desktop/ai小玩应儿/记账应用

# 检查依赖
if [ ! -d "node_modules" ]; then
    echo "   安装前端依赖..."
    npm install
fi

# 启动前端
npm run dev
