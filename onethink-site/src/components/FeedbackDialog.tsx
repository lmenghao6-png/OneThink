"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, MessageSquare, Copy, CheckCircle, ExternalLink } from "lucide-react";

interface FeedbackDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function FeedbackDialog({ isOpen, onClose }: FeedbackDialogProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('2412865785@qq.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy email:', error);
    }
  };

  const handleOpenQQ = () => {
    window.open('https://qm.qq.com/cgi-bin/qm/qr?k=your_qq_key&jump_from=webapi&authKey=your_auth_key', '_blank');
  };

  const handleOpenWeChat = () => {
    // 显示微信二维码或微信号
    alert('请添加微信：16655047372');
  };

  const feedbackOptions = [
    {
      id: 'email',
      title: '邮件反馈',
      description: '发送邮件到我们的邮箱',
      icon: Mail,
      action: () => {
        const subject = encodeURIComponent('OneThink反馈');
        const body = encodeURIComponent('您好，我想对OneThink提出以下反馈：\n\n');
        window.open(`mailto:2412865785@qq.com?subject=${subject}&body=${body}`, '_blank');
      },
      primary: true
    },
    {
      id: 'qq',
      title: 'QQ联系',
      description: '通过QQ直接联系我们',
      icon: MessageSquare,
      action: handleOpenQQ
    },
    {
      id: 'wechat',
      title: '微信联系',
      description: '通过微信联系我们',
      icon: MessageSquare,
      action: handleOpenWeChat
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 遮罩层 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={onClose}
          />
          
          {/* 对话框 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-xl z-50"
          >
            {/* 头部 */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-800">反馈建议</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* 内容 */}
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-medium text-gray-800 mb-2">感谢您的反馈</h3>
                <p className="text-sm text-gray-600">
                  我们非常重视您的意见和建议，请选择您喜欢的联系方式
                </p>
              </div>

              {/* 联系方式选项 */}
              <div className="space-y-3 mb-6">
                {feedbackOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.id}
                      onClick={option.action}
                      className={`w-full p-4 border rounded-xl transition-all duration-200 flex items-center space-x-3 ${
                        option.primary
                          ? 'border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${option.primary ? 'text-blue-600' : 'text-gray-500'}`} />
                      <div className="text-left">
                        <div className="font-medium">{option.title}</div>
                        <div className="text-sm opacity-75">{option.description}</div>
                      </div>
                      <ExternalLink className="w-4 h-4 ml-auto opacity-60" />
                    </button>
                  );
                })}
              </div>

              {/* 邮箱复制 */}
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-700">邮箱地址</div>
                    <div className="text-sm text-gray-500">2412865785@qq.com</div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center space-x-2 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    {copied ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm text-green-600">已复制</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-gray-500" />
                        <span className="text-sm text-gray-600">复制</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 提示信息 */}
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="text-sm text-blue-800">
                  <div className="font-medium mb-1">💡 反馈建议</div>
                  <div className="text-xs opacity-80">
                    • 功能建议和问题报告<br/>
                    • 界面优化和用户体验<br/>
                    • 新功能需求<br/>
                    • 其他任何想法
                  </div>
                </div>
              </div>
            </div>

            {/* 底部 */}
            <div className="px-6 py-4 border-t border-gray-100">
              <button
                onClick={onClose}
                className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
              >
                关闭
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
