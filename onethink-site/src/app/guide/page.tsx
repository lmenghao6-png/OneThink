"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, BookOpen, MessageSquare, Settings, Download, Share2 } from "lucide-react";

export default function GuidePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-4xl px-6 py-6">
          <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回首页
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">使用指南</h1>
          <p className="mt-2 text-gray-600">了解如何更好地使用 OneThink</p>
        </div>
      </div>

      {/* 内容 */}
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="space-y-12">
          {/* 快速开始 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <BookOpen className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-semibold">快速开始</h2>
            </div>
            <div className="space-y-4 text-gray-700">
              <p>OneThink 是一个聚合多模型AI助手，能够同时调用多个AI模型，为您提供更准确、更可靠的答案。</p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">使用步骤：</h3>
                <ol className="list-decimal list-inside space-y-2 text-blue-800">
                  <li>点击首页的"开始对话"按钮进入聊天界面</li>
                  <li>在输入框中输入您的问题</li>
                  <li>系统会同时调用多个AI模型为您解答</li>
                  <li>查看候选答案，选择最适合的回复</li>
                </ol>
              </div>
            </div>
          </motion.section>

          {/* 核心功能 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <MessageSquare className="w-6 h-6 text-green-600 mr-3" />
              <h2 className="text-2xl font-semibold">核心功能</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">多模型聚合</h3>
                <p className="text-gray-600">同时调用 OpenAI、Claude、Gemini 等多个AI模型，为您提供多样化的答案选择。</p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">智能投票</h3>
                <p className="text-gray-600">通过加权评分和投票机制，自动选择最优质的答案。</p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">候选答案</h3>
                <p className="text-gray-600">展示所有候选答案，让您可以根据需要选择最适合的回复。</p>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-gray-900">对话历史</h3>
                <p className="text-gray-600">自动保存对话历史，支持编辑、删除和重新生成功能。</p>
              </div>
            </div>
          </motion.section>

          {/* 高级功能 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <Settings className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-2xl font-semibold">高级功能</h2>
            </div>
            <div className="space-y-6">
              <div className="border-l-4 border-purple-200 pl-4">
                <h3 className="font-semibold text-gray-900 mb-2">消息编辑</h3>
                <p className="text-gray-600 mb-3">支持编辑已发送的消息，系统会自动重新生成AI回复。</p>
                <div className="bg-gray-50 rounded p-3 text-sm">
                  <strong>操作步骤：</strong> 点击消息下方的"编辑"按钮 → 在输入框中修改内容 → 按Enter保存
                </div>
              </div>
              
              <div className="border-l-4 border-purple-200 pl-4">
                <h3 className="font-semibold text-gray-900 mb-2">对话导出</h3>
                <p className="text-gray-600 mb-3">支持将对话导出为Markdown格式，方便保存和分享。</p>
                <div className="bg-gray-50 rounded p-3 text-sm">
                  <strong>操作步骤：</strong> 点击右上角的下载按钮 → 选择导出格式 → 下载文件
                </div>
              </div>
              
              <div className="border-l-4 border-purple-200 pl-4">
                <h3 className="font-semibold text-gray-900 mb-2">个性化设置</h3>
                <p className="text-gray-600 mb-3">自定义界面主题、通知设置、隐私偏好等。</p>
                <div className="bg-gray-50 rounded p-3 text-sm">
                  <strong>操作步骤：</strong> 点击右上角用户头像 → 选择"设置" → 调整各项参数
                </div>
              </div>
            </div>
          </motion.section>

          {/* 常见问题 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <h2 className="text-2xl font-semibold mb-6">常见问题</h2>
            <div className="space-y-4">
              <div className="border-b border-gray-200 pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">Q: OneThink 支持哪些AI模型？</h3>
                <p className="text-gray-600">目前支持 OpenAI GPT-4、Claude、Gemini 等主流AI模型，我们会持续添加更多模型。</p>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">Q: 如何获得更好的答案？</h3>
                <p className="text-gray-600">建议：1) 问题描述要具体明确 2) 提供必要的上下文信息 3) 查看候选答案选择最适合的</p>
              </div>
              <div className="border-b border-gray-200 pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">Q: 对话数据会保存多久？</h3>
                <p className="text-gray-600">对话数据保存在您的浏览器本地，除非您主动删除，否则会一直保存。</p>
              </div>
              <div className="pb-4">
                <h3 className="font-semibold text-gray-900 mb-2">Q: 是否支持团队协作？</h3>
                <p className="text-gray-600">团队版功能正在开发中，将支持多人协作、权限管理等功能。</p>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </main>
  );
}
