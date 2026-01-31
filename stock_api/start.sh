#!/bin/bash

echo "🚀 启动股票数据 API 服务..."

# 检查 Python
if ! command -v python3 &> /dev/null; then
    echo "❌ 未找到 Python3，请先安装 Python"
    exit 1
fi

# 检查依赖
echo "📦 检查依赖..."
pip3 install -q flask flask-cors yfinance

# 启动服务
echo "✅ 启动服务..."
python3 stock_api.py
