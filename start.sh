#!/bin/bash

# 汽车经销商口播软件启动脚本

echo "🚗 汽车经销商口播软件 - 启动脚本"
echo "===================================="

# 检查Python环境
if ! command -v python3 &> /dev/null; then
    echo "❌ 未找到 Python3，请先安装 Python3"
    exit 1
fi

# 检查Node环境
if ! command -v node &> /dev/null; then
    echo "❌ 未找到 Node.js，请先安装 Node.js"
    exit 1
fi

echo "✅ 环境检查通过"
echo ""

# 安装后端依赖
echo "📦 安装后端依赖..."
cd backend
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt
cd ..

echo ""

# 安装前端依赖
echo "📦 安装前端依赖..."
cd frontend
npm install
cd ..

echo ""
echo "✅ 依赖安装完成"
echo ""
echo "🚀 启动方式："
echo "1. 启动后端（在 backend 目录）："
echo "   source venv/bin/activate"
echo "   python main.py"
echo ""
echo "2. 启动前端（在 frontend 目录）："
echo "   npm run dev"
echo ""
echo "或者运行 ./start-dev.sh 同时启动前后端"
