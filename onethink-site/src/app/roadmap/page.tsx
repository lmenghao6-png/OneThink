"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle, Clock, Star, Zap } from "lucide-react";

export default function RoadmapPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-4xl px-6 py-6">
          <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回首页
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">路线图与更新</h1>
          <p className="mt-2 text-gray-600">了解 OneThink 的发展计划和最新更新</p>
        </div>
      </div>

      {/* 内容 */}
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="space-y-12">
          {/* 最新更新 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <Zap className="w-6 h-6 text-yellow-600 mr-3" />
              <h2 className="text-2xl font-semibold">最新更新</h2>
            </div>
            <div className="space-y-6">
              <div className="border-l-4 border-green-200 pl-4">
                <div className="flex items-center mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span className="text-sm text-green-600 font-medium">v1.2.0 - 2024年8月</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">消息编辑功能上线</h3>
                <p className="text-gray-600 mb-3">支持编辑已发送的消息，系统会自动重新生成AI回复，提升用户体验。</p>
                <div className="bg-gray-50 rounded p-3 text-sm">
                  <strong>新增功能：</strong> 消息编辑、对话导出、个性化设置、反馈系统
                </div>
              </div>
              
              <div className="border-l-4 border-green-200 pl-4">
                <div className="flex items-center mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span className="text-sm text-green-600 font-medium">v1.1.0 - 2024年7月</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">多模型聚合优化</h3>
                <p className="text-gray-600 mb-3">优化了多模型调用的性能和稳定性，提升了候选答案的质量。</p>
                <div className="bg-gray-50 rounded p-3 text-sm">
                  <strong>优化内容：</strong> 响应速度提升30%、错误处理机制完善、UI界面优化
                </div>
              </div>
              
              <div className="border-l-4 border-green-200 pl-4">
                <div className="flex items-center mb-2">
                  <CheckCircle className="w-4 h-4 text-green-600 mr-2" />
                  <span className="text-sm text-green-600 font-medium">v1.0.0 - 2024年6月</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">正式版本发布</h3>
                <p className="text-gray-600 mb-3">OneThink 正式版本发布，支持多模型聚合、智能投票、候选答案展示等核心功能。</p>
                <div className="bg-gray-50 rounded p-3 text-sm">
                  <strong>核心功能：</strong> 多模型聚合、智能投票、候选答案、对话历史
                </div>
              </div>
            </div>
          </motion.section>

          {/* 近期计划 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <Calendar className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-semibold">近期计划</h2>
            </div>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-200 pl-4">
                <div className="flex items-center mb-2">
                  <Clock className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-sm text-blue-600 font-medium">2024年9月</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">团队协作功能</h3>
                <p className="text-gray-600 mb-3">支持多人协作、权限管理、团队对话共享等功能。</p>
                <div className="bg-blue-50 rounded p-3 text-sm">
                  <strong>计划功能：</strong> 团队空间、成员管理、权限控制、协作对话
                </div>
              </div>
              
              <div className="border-l-4 border-blue-200 pl-4">
                <div className="flex items-center mb-2">
                  <Clock className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-sm text-blue-600 font-medium">2024年10月</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">API 开放平台</h3>
                <p className="text-gray-600 mb-3">开放 API 接口，支持第三方应用集成和自定义开发。</p>
                <div className="bg-blue-50 rounded p-3 text-sm">
                  <strong>计划功能：</strong> RESTful API、SDK 支持、Webhook、自定义模型
                </div>
              </div>
              
              <div className="border-l-4 border-blue-200 pl-4">
                <div className="flex items-center mb-2">
                  <Clock className="w-4 h-4 text-blue-600 mr-2" />
                  <span className="text-sm text-blue-600 font-medium">2024年11月</span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">移动端应用</h3>
                <p className="text-gray-600 mb-3">推出 iOS 和 Android 移动应用，随时随地使用 OneThink。</p>
                <div className="bg-blue-50 rounded p-3 text-sm">
                  <strong>计划功能：</strong> 原生移动应用、离线模式、推送通知、语音输入
                </div>
              </div>
            </div>
          </motion.section>

          {/* 长期愿景 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <Star className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-2xl font-semibold">长期愿景</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">智能工作流</h3>
                <p className="text-gray-600">构建可定制的AI工作流，支持复杂的多步骤任务自动化。</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 可视化工作流编辑器</li>
                  <li>• 条件分支和循环</li>
                  <li>• 第三方服务集成</li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">知识库管理</h3>
                <p className="text-gray-600">支持企业知识库建设，提供智能文档问答和知识检索。</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 文档上传和解析</li>
                  <li>• 智能知识检索</li>
                  <li>• 知识图谱构建</li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">多模态支持</h3>
                <p className="text-gray-600">支持图片、音频、视频等多种输入格式的AI处理。</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 图像识别和分析</li>
                  <li>• 语音转文字</li>
                  <li>• 视频内容理解</li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">行业解决方案</h3>
                <p className="text-gray-600">针对不同行业提供专业化的AI解决方案和模板。</p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 金融风控模型</li>
                  <li>• 医疗诊断助手</li>
                  <li>• 教育辅导系统</li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* 反馈渠道 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <h2 className="text-2xl font-semibold mb-6">反馈与建议</h2>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
              <p className="text-gray-700 mb-4">
                我们非常重视用户的反馈和建议。如果您有功能需求、改进建议或遇到问题，欢迎通过以下方式联系我们：
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900">反馈渠道</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 邮箱：2412865785@qq.com</li>
                    <li>• 微信：16655047372</li>
                    <li>• 应用内反馈功能</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h3 className="font-semibold text-gray-900">参与方式</h3>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 功能需求投票</li>
                    <li>• 内测用户招募</li>
                    <li>• 用户调研问卷</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </main>
  );
}
