#!/bin/bash

echo "========================================"
echo "  思想星海 - 本地服务器"
echo "========================================"
echo ""
echo "正在启动本地服务器..."
echo "请在浏览器中打开: http://localhost:8000"
echo ""
echo "按 Ctrl+C 停止服务器"
echo ""

# 尝试使用 Python 3
if command -v python3 &> /dev/null; then
    echo "使用 Python3 启动服务器..."
    python3 -m http.server 8000
    exit 0
fi

# 尝试使用 Python
if command -v python &> /dev/null; then
    echo "使用 Python 启动服务器..."
    python -m http.server 8000
    exit 0
fi

# 尝试使用 Node.js
if command -v npx &> /dev/null; then
    echo "使用 Node.js 启动服务器..."
    npx serve .
    exit 0
fi

echo "[错误] 未找到 Python 或 Node.js"
echo "请安装以下任一工具："
echo "  1. Python: https://python.org"
echo "  2. Node.js: https://nodejs.org"
exit 1
