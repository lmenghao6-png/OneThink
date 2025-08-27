"use client";
import { motion } from "framer-motion";
import { Bot, User, Clock, CheckCircle, AlertCircle, Copy, ThumbsUp, ThumbsDown, Edit3, Trash2, RotateCcw, MoreVertical } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface Candidate {
  id: string;
  content: string;
  provider: string;
  score: number;
}

interface MessageProps {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  status?: 'sending' | 'success' | 'error';
  candidates?: Candidate[];
  onShowCandidates?: () => void;
  showCandidates?: boolean;
  onEdit?: (messageId: string, newContent: string) => void;
  onDelete?: (messageId: string) => void;
  onRegenerate?: (messageId: string) => void;
  onStartEdit?: (messageId: string, content: string) => void;
  isLastMessage?: boolean;
}

export default function ChatMessage({
  id,
  type,
  content,
  timestamp,
  status = 'success',
  candidates = [],
  onShowCandidates,
  showCandidates = false,
  onEdit,
  onDelete,
  onRegenerate,
  onStartEdit,
  isLastMessage = false
}: MessageProps) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'positive' | 'negative' | null>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleFeedback = (type: 'positive' | 'negative') => {
    setFeedback(type);
    // 这里可以发送反馈到后端
    console.log(`Feedback for message ${id}: ${type}`);
  };

  const handleEdit = () => {
    if (onStartEdit) {
      onStartEdit(id, content);
    }
  };

  const handleDelete = () => {
    if (onDelete) {
      onDelete(id);
    }
  };

  const handleRegenerate = () => {
    if (onRegenerate) {
      onRegenerate(id);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      transition={{ 
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      className={`flex flex-col ${type === 'user' ? 'items-end' : 'items-start'}`}
    >
      {/* 聊天气泡 */}
      <div className={`max-w-3xl ${type === 'user' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-800'} rounded-3xl p-4`}>
        <div className="text-sm leading-relaxed">
          {content || (
            <div className="flex items-center space-x-2">
              <Clock className="w-4 h-4 animate-spin" />
              <span>正在思考中...</span>
            </div>
          )}
        </div>
        
        {type === 'ai' && status === 'success' && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {candidates.length > 0 && (
                  <button
                    onClick={onShowCandidates}
                    className="text-xs text-gray-500 hover:text-gray-700 flex items-center space-x-1 transition-colors"
                  >
                    <span>候选答案 ({candidates.length})</span>
                    <CheckCircle className="w-3 h-3" />
                  </button>
                )}
              </div>
              
              <div className="flex items-center space-x-1">
                <button
                  onClick={() => handleFeedback('positive')}
                  className={`p-1 rounded transition-colors ${feedback === 'positive' ? 'text-green-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <ThumbsUp className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleFeedback('negative')}
                  className={`p-1 rounded transition-colors ${feedback === 'negative' ? 'text-red-600' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  <ThumbsDown className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 操作按钮 - 在气泡下方 */}
      <div className={`mt-2 flex items-center space-x-2 ${type === 'user' ? 'justify-end' : 'justify-start'}`}>
        {/* 复制按钮 */}
        <button
          onClick={handleCopy}
          className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          title="复制内容"
        >
          {copied ? (
            <CheckCircle className="w-4 h-4 text-green-600" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>

        {/* 用户消息的操作按钮 */}
        {type === 'user' && (
          <>
            {onStartEdit && (
              <button
                onClick={handleEdit}
                className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="编辑消息"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            )}
            
            {onDelete && (
              <button
                onClick={handleDelete}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="删除消息"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </>
        )}

        {/* AI消息的操作按钮 */}
        {type === 'ai' && onRegenerate && isLastMessage && (
          <button
            onClick={handleRegenerate}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="重新生成"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </motion.div>
  );
}
