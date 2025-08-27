"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Shield, Lock, Eye, Globe, FileText, CheckCircle } from "lucide-react";

export default function TrustPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* 头部 */}
      <div className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-4xl px-6 py-6">
          <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回首页
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">信任与合规</h1>
          <p className="mt-2 text-gray-600">了解 OneThink 的隐私保护、数据安全和合规承诺</p>
        </div>
      </div>

      {/* 内容 */}
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="space-y-12">
          {/* 隐私保护 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <Eye className="w-6 h-6 text-blue-600 mr-3" />
              <h2 className="text-2xl font-semibold">隐私保护</h2>
            </div>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">数据最小化原则</h3>
                  <p className="text-gray-600">我们只收集必要的用户数据，用于提供和改进服务。不会收集与核心功能无关的个人信息。</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 对话内容（仅用于服务提供）</li>
                    <li>• 使用偏好设置</li>
                    <li>• 技术日志（匿名化处理）</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">用户控制权</h3>
                  <p className="text-gray-600">用户完全控制自己的数据，可以随时查看、导出、删除或修改个人信息。</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 数据导出功能</li>
                    <li>• 一键删除账户</li>
                    <li>• 隐私设置控制</li>
                  </ul>
                </div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">隐私承诺</h3>
                <p className="text-blue-800 text-sm">
                  我们承诺不会将您的个人数据出售给第三方，也不会用于广告投放。所有数据处理都遵循严格的隐私保护标准。
                </p>
              </div>
            </div>
          </motion.section>

          {/* 数据安全 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <Shield className="w-6 h-6 text-green-600 mr-3" />
              <h2 className="text-2xl font-semibold">数据安全</h2>
            </div>
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Lock className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">端到端加密</h3>
                  <p className="text-sm text-gray-600">所有数据传输和存储都采用行业标准的加密技术保护。</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">安全基础设施</h3>
                  <p className="text-sm text-gray-600">采用云服务商的安全基础设施，定期进行安全审计和漏洞扫描。</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">访问控制</h3>
                  <p className="text-sm text-gray-600">严格的内部访问控制，只有授权人员才能访问用户数据。</p>
                </div>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-semibold text-green-900 mb-2">安全认证</h3>
                <ul className="text-green-800 text-sm space-y-1">
                  <li>• SOC 2 Type II 合规</li>
                  <li>• ISO 27001 信息安全管理体系</li>
                  <li>• 定期第三方安全评估</li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* GDPR 合规 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <Globe className="w-6 h-6 text-purple-600 mr-3" />
              <h2 className="text-2xl font-semibold">GDPR 与数据驻留</h2>
            </div>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">GDPR 合规</h3>
                  <p className="text-gray-600">我们严格遵守欧盟《通用数据保护条例》(GDPR)，保护欧盟用户的数据权利。</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 数据主体权利保障</li>
                    <li>• 数据处理透明度</li>
                    <li>• 数据保护影响评估</li>
                    <li>• 数据泄露通知机制</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">数据驻留</h3>
                  <p className="text-gray-600">支持数据本地化存储，满足不同地区的法律法规要求。</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 欧盟数据本地化</li>
                    <li>• 中国数据本地化</li>
                    <li>• 其他地区合规要求</li>
                  </ul>
                </div>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h3 className="font-semibold text-purple-900 mb-2">用户权利</h3>
                <div className="grid md:grid-cols-2 gap-4 text-purple-800 text-sm">
                  <div>
                    <strong>访问权：</strong> 用户可以请求访问其个人数据
                  </div>
                  <div>
                    <strong>删除权：</strong> 用户可以请求删除其个人数据
                  </div>
                  <div>
                    <strong>更正权：</strong> 用户可以请求更正不准确的个人数据
                  </div>
                  <div>
                    <strong>可携带权：</strong> 用户可以请求导出其个人数据
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* 内容安全 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <div className="flex items-center mb-6">
              <FileText className="w-6 h-6 text-orange-600 mr-3" />
              <h2 className="text-2xl font-semibold">内容安全</h2>
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900">内容审核</h3>
                <p className="text-gray-600">
                  我们采用多层次的内容审核机制，确保生成的内容符合法律法规和社区标准。
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <h4 className="font-semibold text-orange-900 mb-2">自动审核</h4>
                    <ul className="text-orange-800 text-sm space-y-1">
                      <li>• 敏感内容检测</li>
                      <li>• 有害信息过滤</li>
                      <li>• 实时内容分析</li>
                    </ul>
                  </div>
                  <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                    <h4 className="font-semibold text-orange-900 mb-2">人工审核</h4>
                    <ul className="text-orange-800 text-sm space-y-1">
                      <li>• 专业审核团队</li>
                      <li>• 争议内容处理</li>
                      <li>• 用户举报响应</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                <h3 className="font-semibold text-orange-900 mb-2">安全标准</h3>
                <div className="grid md:grid-cols-3 gap-4 text-orange-800 text-sm">
                  <div>
                    <strong>法律合规：</strong> 严格遵守各国法律法规
                  </div>
                  <div>
                    <strong>道德标准：</strong> 遵循AI伦理和道德准则
                  </div>
                  <div>
                    <strong>社会责任：</strong> 积极履行企业社会责任
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* 透明度报告 */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white rounded-xl p-8 shadow-sm"
          >
            <h2 className="text-2xl font-semibold mb-6">透明度报告</h2>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">数据使用透明度</h3>
                  <p className="text-gray-600">我们定期发布透明度报告，详细说明数据使用情况、安全事件和合规状态。</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 季度透明度报告</li>
                    <li>• 年度安全报告</li>
                    <li>• 合规状态更新</li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">第三方审计</h3>
                  <p className="text-gray-600">定期接受第三方安全审计和合规评估，确保我们的承诺得到有效执行。</p>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• 年度安全审计</li>
                    <li>• 隐私合规评估</li>
                    <li>• 第三方认证</li>
                  </ul>
                </div>
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">联系我们</h3>
                <p className="text-gray-700 text-sm mb-3">
                  如果您对我们的隐私保护、数据安全或合规政策有任何疑问，欢迎联系我们：
                </p>
                <div className="text-sm text-gray-600">
                  <p>邮箱：2412865785@qq.com</p>
                  <p>微信：16655047372</p>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </div>
    </main>
  );
}
