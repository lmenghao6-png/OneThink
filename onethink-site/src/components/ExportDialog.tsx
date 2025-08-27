"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, FileText, Share2, Copy, Check } from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  status?: 'sending' | 'success' | 'error';
}

interface Conversation {
  id: string;
  title: string;
  isCustomTitle: boolean;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  conversation: Conversation | null;
}

export default function ExportDialog({ isOpen, onClose, conversation }: ExportDialogProps) {
  const [exportFormat, setExportFormat] = useState<'markdown' | 'pdf'>('markdown');
  const [copied, setCopied] = useState(false);

  if (!conversation) return null;

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const generateMarkdown = () => {
    let markdown = `# ${conversation.title}\n\n`;
    markdown += `**对话时间**: ${formatDate(conversation.createdAt)}\n`;
    markdown += `**最后更新**: ${formatDate(conversation.updatedAt)}\n\n`;
    markdown += `---\n\n`;

    conversation.messages.forEach((message) => {
      const time = formatDate(message.timestamp);
      if (message.type === 'user') {
        markdown += `### 👤 用户 (${time})\n\n${message.content}\n\n`;
      } else {
        markdown += `### 🤖 OneThink (${time})\n\n${message.content}\n\n`;
      }
    });

    return markdown;
  };

  const generatePDF = () => {
    // 这里可以集成jsPDF或其他PDF生成库
    // 暂时返回Markdown格式，实际项目中需要实现PDF生成
    return generateMarkdown();
  };

  const handleExport = () => {
    const content = exportFormat === 'markdown' ? generateMarkdown() : generatePDF();
    
    if (exportFormat === 'markdown') {
      const blob = new Blob([content], { type: 'text/markdown' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${conversation.title}.md`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else {
      // PDF导出逻辑
      console.log('PDF export:', content);
      alert('PDF导出功能需要集成PDF生成库');
    }
  };

  const handleCopyLink = async () => {
    try {
      const shareData = {
        title: conversation.title,
        text: `查看我的OneThink对话: ${conversation.title}`,
        url: `${window.location.origin}/chat?conversation=${conversation.id}`
      };
      
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.error('Failed to share:', err);
    }
  };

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
            <div className="p-6">
              {/* 标题栏 */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-800">导出对话</h2>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* 对话信息 */}
              <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                <h3 className="font-medium text-gray-800 mb-2">{conversation.title}</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>消息数量: {conversation.messages.length}</div>
                  <div>创建时间: {formatDate(conversation.createdAt)}</div>
                  <div>最后更新: {formatDate(conversation.updatedAt)}</div>
                </div>
              </div>

              {/* 导出格式选择 */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  选择导出格式
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setExportFormat('markdown')}
                    className={`p-4 border-2 rounded-xl transition-colors ${
                      exportFormat === 'markdown'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <FileText className="w-6 h-6 mx-auto mb-2" />
                    <div className="text-sm font-medium">Markdown</div>
                    <div className="text-xs text-gray-500">适合文档编辑</div>
                  </button>
                  
                  <button
                    onClick={() => setExportFormat('pdf')}
                    className={`p-4 border-2 rounded-xl transition-colors ${
                      exportFormat === 'pdf'
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Download className="w-6 h-6 mx-auto mb-2" />
                    <div className="text-sm font-medium">PDF</div>
                    <div className="text-xs text-gray-500">适合打印分享</div>
                  </button>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex space-x-3">
                <button
                  onClick={handleCopyLink}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-green-600" />
                      <span className="text-green-600">已复制</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4" />
                      <span>分享链接</span>
                    </>
                  )}
                </button>
                
                <button
                  onClick={handleExport}
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>导出文件</span>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
