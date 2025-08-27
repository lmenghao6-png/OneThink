#!/bin/bash

# 前端部署脚本

echo "🚀 开始部署 OneThink 前端..."

# 检查Node.js版本
echo "📋 检查环境..."
node --version
npm --version

# 安装依赖
echo "📦 安装依赖..."
npm install

# 构建项目
echo "🔨 构建项目..."
npm run build

# 检查构建结果
if [ $? -eq 0 ]; then
    echo "✅ 构建成功！"
    echo "📁 构建文件位于 .next 目录"
    echo ""
    echo "🎯 下一步："
    echo "1. 将代码推送到GitHub"
    echo "2. 在Vercel中导入项目"
    echo "3. 配置环境变量 NEXT_PUBLIC_API_URL"
    echo "4. 部署完成！"
else
    echo "❌ 构建失败！"
    exit 1
fi
