#!/bin/bash

# 同时启动前后端的开发服务器

echo "🚗 汽车经销商口播软件 - 开发模式启动"
echo "======================================="

# 启动后端
echo "📡 启动后端服务 (端口 8000)..."
cd backend
source venv/bin/activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!
cd ..

# 等待后端启动
sleep 3

# 启动前端
echo "🎨 启动前端服务 (端口 3000)..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo ""
echo "✅ 服务已启动！"
echo "📱 前端地址：http://localhost:3000"
echo "🔧 后端API：http://localhost:8000"
echo ""
echo "按 Ctrl+C 停止所有服务"

# 捕获退出信号并清理进程
trap "echo ''; echo '🛑 正在停止服务...'; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit 0" INT TERM

# 等待进程
wait
