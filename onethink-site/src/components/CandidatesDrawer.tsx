"use client";
import { motion } from "framer-motion";
import { X, Star, Copy, CheckCircle } from "lucide-react";
import { useState } from "react";

interface Candidate {
  id: string;
  content: string;
  provider: string;
  score: number;
}

interface CandidatesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  candidates: Candidate[];
}

export default function CandidatesDrawer({ isOpen, onClose, candidates }: CandidatesDrawerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (content: string, id: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ x: 300 }}
      animate={{ x: 0 }}
      exit={{ x: 300 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed right-0 top-0 h-full w-80 bg-white border-l border-gray-100 shadow-xl z-50"
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-50">
        <h3 className="font-semibold text-lg">候选答案</h3>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-50 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-4 space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto">
        {candidates.map((candidate, index) => (
          <motion.div
            key={candidate.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 border border-gray-100 rounded-xl hover:border-gray-200 transition-colors"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900">{candidate.provider}</span>
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-xs text-gray-500">{candidate.score.toFixed(2)}</span>
                </div>
              </div>
              <button
                onClick={() => handleCopy(candidate.content, candidate.id)}
                className="p-1 hover:bg-gray-50 rounded transition-colors"
              >
                {copiedId === candidate.id ? (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                ) : (
                  <Copy className="w-4 h-4 text-gray-400" />
                )}
              </button>
            </div>

            <div className="text-sm text-gray-700 leading-relaxed">
              {candidate.content}
            </div>

            <div className="mt-3 pt-3 border-t border-gray-50">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>模型评分</span>
                <div className="flex items-center space-x-1">
                  <div className="w-16 bg-gray-100 rounded-full h-1.5">
                    <div
                      className="bg-blue-500 h-1.5 rounded-full"
                      style={{ width: `${candidate.score * 100}%` }}
                    />
                  </div>
                  <span>{Math.round(candidate.score * 100)}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {candidates.length === 0 && (
          <div className="text-center text-gray-500 py-8">
            <p>暂无候选答案</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
