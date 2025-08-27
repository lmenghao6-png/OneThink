"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, Settings, User, LogOut, MessageSquare, Plus, Menu, X, Trash2, Edit3, Check, X as XIcon, Download } from "lucide-react";
import ChatMessage from "@/components/ChatMessage";
import CandidatesDrawer from "@/components/CandidatesDrawer";
import ExportDialog from "@/components/ExportDialog";
import SettingsDialog from "@/components/SettingsDialog";
import FeedbackDialog from "@/components/FeedbackDialog";
import ErrorBoundary from "@/components/ErrorBoundary";

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  status?: 'sending' | 'success' | 'error';
  candidates?: Array<{
    id: string;
    content: string;
    provider: string;
    score: number;
  }>;
}

interface Conversation {
  id: string;
  title: string;
  isCustomTitle: boolean;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showCandidates, setShowCandidates] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showExportDialog, setShowExportDialog] = useState(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState(false);
  const [showFeedbackDialog, setShowFeedbackDialog] = useState(false);
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: '1',
      title: '如何提高写作效率？',
      isCustomTitle: false,
      messages: [],
      createdAt: new Date(Date.now() - 86400000), // 1天前
      updatedAt: new Date(Date.now() - 3600000) // 1小时前
    },
    {
      id: '2',
      title: 'Python代码优化建议',
      isCustomTitle: false,
      messages: [],
      createdAt: new Date(Date.now() - 172800000), // 2天前
      updatedAt: new Date(Date.now() - 7200000) // 2小时前
    }
  ]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // 点击外部关闭用户菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.user-menu-container')) {
        setShowUserMenu(false);
      }
    };

    if (showUserMenu) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showUserMenu]);

  // 生成AI标题
  const generateAITitle = (messages: Message[]): string => {
    const userMessages = messages.filter(msg => msg.type === 'user');
    if (userMessages.length === 0) return '新对话';
    
    const firstUserMessage = userMessages[0].content;
    if (firstUserMessage.length <= 20) {
      return firstUserMessage;
    }
    
    // 简单的标题生成逻辑
    const keywords = firstUserMessage.split(' ').slice(0, 3).join(' ');
    return keywords.length > 0 ? keywords + '...' : '新对话';
  };

  // 创建新对话
  const createNewConversation = () => {
    const newConversation: Conversation = {
      id: Date.now().toString(),
      title: '新对话',
      isCustomTitle: false,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
    setMessages([]);
  };

  // 删除对话
  const deleteConversation = (conversationId: string) => {
    setConversations(prev => prev.filter(conv => conv.id !== conversationId));
    if (currentConversationId === conversationId) {
      setCurrentConversationId(null);
      setMessages([]);
    }
  };

  // 开始编辑标题
  const startEditingTitle = (conversation: Conversation) => {
    setEditingTitleId(conversation.id);
    setEditingTitle(conversation.title);
  };

  // 保存标题
  const saveTitle = (conversationId: string) => {
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId 
        ? { ...conv, title: editingTitle, isCustomTitle: true, updatedAt: new Date() }
        : conv
    ));
    setEditingTitleId(null);
    setEditingTitle('');
  };

  // 取消编辑标题
  const cancelEditingTitle = () => {
    setEditingTitleId(null);
    setEditingTitle('');
  };

  // 加载对话
  const loadConversation = (conversation: Conversation) => {
    setCurrentConversationId(conversation.id);
    setMessages(conversation.messages);
  };

  // 开始编辑消息
  const handleStartEditMessage = (messageId: string, content: string) => {
    setEditingMessageId(messageId);
    setInputValue(content);
  };

  // 编辑消息
  const handleEditMessage = async (messageId: string, newContent: string) => {
    // 清除编辑状态
    setEditingMessageId(null);
    setInputValue('');
    
    // 找到被编辑消息的索引
    const messageIndex = messages.findIndex(msg => msg.id === messageId);
    if (messageIndex === -1) return;
    
    // 删除该消息之后的所有AI回复，并更新被编辑的消息内容
    const updatedMessages = messages.slice(0, messageIndex + 1).map(msg => 
      msg.id === messageId 
        ? { ...msg, content: newContent }
        : msg
    );
    setMessages(updatedMessages);
    
    // 更新对话记录
    if (currentConversationId) {
      setConversations(prev => prev.map(conv => 
        conv.id === currentConversationId 
          ? { 
              ...conv, 
              messages: updatedMessages,
              updatedAt: new Date()
            }
          : conv
      ));
    }
    
    // 重新生成AI回复
    await generateAIResponse(newContent);
  };

  // 删除消息
  const handleDeleteMessage = (messageId: string) => {
    // 找到被删除消息的索引
    const messageIndex = messages.findIndex(msg => msg.id === messageId);
    if (messageIndex === -1) return;
    
    const deletedMessage = messages[messageIndex];
    
    // 如果是用户消息，删除该消息及其后续的AI回复
    if (deletedMessage.type === 'user') {
      // 找到下一个用户消息的索引，或者到消息列表末尾
      let nextUserMessageIndex = -1;
      for (let i = messageIndex + 1; i < messages.length; i++) {
        if (messages[i].type === 'user') {
          nextUserMessageIndex = i;
          break;
        }
      }
      
      // 保留到当前用户消息之前的所有消息，以及下一个用户消息开始的所有消息
      const updatedMessages = [
        ...messages.slice(0, messageIndex),
        ...(nextUserMessageIndex !== -1 ? messages.slice(nextUserMessageIndex) : [])
      ];
      
      setMessages(updatedMessages);
      
      // 更新对话记录
      if (currentConversationId) {
        setConversations(prev => prev.map(conv => 
          conv.id === currentConversationId 
            ? { 
                ...conv, 
                messages: updatedMessages,
                updatedAt: new Date()
              }
            : conv
        ));
      }
    } else {
      // 如果是AI消息，只删除该消息
      const updatedMessages = messages.filter(msg => msg.id !== messageId);
      setMessages(updatedMessages);
      
      // 更新对话记录
      if (currentConversationId) {
        setConversations(prev => prev.map(conv => 
          conv.id === currentConversationId 
            ? { 
                ...conv, 
                messages: updatedMessages,
                updatedAt: new Date()
              }
            : conv
        ));
      }
    }
  };

  // 生成AI回复
  const generateAIResponse = async (userContent: string) => {
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: 'ai',
      content: '',
      timestamp: new Date(),
      status: 'sending',
      candidates: []
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsLoading(true);

    // 模拟AI响应
    setTimeout(() => {
      const responses = [
        {
          content: `这是对"${userContent}"的回复。基于多个AI模型的综合分析，我建议从以下几个方面来考虑：\n\n1. 明确目标和需求\n2. 制定详细的计划\n3. 分步骤执行\n4. 持续优化和改进\n\n这种方法可以帮助你更有效地达成目标。`,
          candidates: [
            { 
              id: '1', 
              content: `这是对"${userContent}"的回复。基于多个AI模型的综合分析，我建议从以下几个方面来考虑：\n\n1. 明确目标和需求\n2. 制定详细的计划\n3. 分步骤执行\n4. 持续优化和改进\n\n这种方法可以帮助你更有效地达成目标。`, 
              provider: 'GPT-4', 
              score: 0.95 
            },
            { 
              id: '2', 
              content: `根据我的分析，"${userContent}"这个问题可以从以下几个维度来思考：\n\n• 目标设定：确保目标具体可衡量\n• 策略规划：制定清晰的执行路径\n• 资源调配：合理分配时间和精力\n• 效果评估：建立反馈机制\n\n这样的框架能够帮助你更好地解决问题。`, 
              provider: 'Claude', 
              score: 0.92 
            },
            { 
              id: '3', 
              content: `从我的角度来看，"${userContent}"这个问题需要：\n\n- 深入理解问题本质\n- 设计系统性的解决方案\n- 实施并监控进展\n- 根据反馈调整策略\n\n这种系统化的方法通常能带来更好的结果。`, 
              provider: 'Gemini', 
              score: 0.88 
            }
          ]
        }
      ];
      
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setMessages(prev => prev.map(msg => 
        msg.id === aiMessage.id 
          ? {
              ...msg,
              content: randomResponse.content,
              status: 'success' as const,
              candidates: randomResponse.candidates
            }
          : msg
      ));
      setIsLoading(false);

      // 更新对话记录
      setMessages(prevMessages => {
        if (currentConversationId) {
          setConversations(prev => prev.map(conv => 
            conv.id === currentConversationId 
              ? { 
                  ...conv, 
                  messages: prevMessages,
                  updatedAt: new Date()
                }
              : conv
          ));
        }
        return prevMessages;
      });
    }, 2000);
  };

  // 重新生成消息
  const handleRegenerateMessage = (messageId: string) => {
    // 找到要重新生成的消息
    const messageIndex = messages.findIndex(msg => msg.id === messageId);
    if (messageIndex === -1) return;

    // 删除该消息及其后续的AI消息
    const messagesToKeep = messages.slice(0, messageIndex);
    setMessages(messagesToKeep);
    
    // 更新对话记录
    if (currentConversationId) {
      setConversations(prev => prev.map(conv => 
        conv.id === currentConversationId 
          ? { 
              ...conv, 
              messages: messagesToKeep,
              updatedAt: new Date()
            }
          : conv
      ));
    }

    // 重新发送最后一条用户消息
    const lastUserMessage = messagesToKeep.filter(msg => msg.type === 'user').pop();
    if (lastUserMessage) {
      generateAIResponse(lastUserMessage.content);
    }
  };

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    // 如果是编辑模式，更新消息内容
    if (editingMessageId) {
      handleEditMessage(editingMessageId, inputValue.trim());
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
      status: 'success'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // 如果是新对话，创建对话记录
    if (!currentConversationId) {
      const newConversation: Conversation = {
        id: Date.now().toString(),
        title: generateAITitle([userMessage]),
        isCustomTitle: false,
        messages: [userMessage],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setConversations(prev => [newConversation, ...prev]);
      setCurrentConversationId(newConversation.id);
    } else {
      // 更新现有对话
      setConversations(prev => prev.map(conv => 
        conv.id === currentConversationId 
          ? { 
              ...conv, 
              messages: [...conv.messages, userMessage], 
              updatedAt: new Date(),
              title: conv.isCustomTitle ? conv.title : generateAITitle([...conv.messages, userMessage])
            }
          : conv
      ));
    }

    // 生成AI回复
    await generateAIResponse(userMessage.content);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
    if (e.key === 'Escape' && editingMessageId) {
      e.preventDefault();
      handleCancelEdit();
    }
  };

  // 取消编辑
  const handleCancelEdit = () => {
    setEditingMessageId(null);
    setInputValue('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);
    
    // 自动调整高度
    const textarea = e.target;
    textarea.style.height = 'auto';
    textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
  };

  // 格式化时间
  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    return `${days}天前`;
  };

  return (
    <ErrorBoundary>
      <style jsx global>{`
        header {
          display: none !important;
        }
        textarea::-webkit-scrollbar {
          display: none;
        }
        textarea {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <div className="flex h-screen bg-gray-50">
        {/* 左侧边栏 */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 256, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="bg-white border-r border-gray-100 flex flex-col overflow-hidden"
            >
              <div className="p-4 border-b border-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <img src="/logo-onethink.svg" alt="OneThink" width={24} height={24} />
                    <span className="font-semibold">OneThink</span>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 p-4">
                <button 
                  onClick={createNewConversation}
                  className="w-full mb-6 px-4 py-3 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>新建对话</span>
                </button>
                
                <div className="space-y-3">
                  <div className="text-sm text-gray-500 mb-3 font-medium">最近对话</div>
                  {conversations.map((conversation) => (
                    <div 
                      key={conversation.id}
                      className={`group relative p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors border border-transparent hover:border-gray-100 ${
                        currentConversationId === conversation.id ? 'bg-gray-50 border-gray-200' : ''
                      }`}
                      onClick={() => loadConversation(conversation)}
                    >
                      {editingTitleId === conversation.id ? (
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            value={editingTitle}
                            onChange={(e) => setEditingTitle(e.target.value)}
                            className="flex-1 text-sm bg-white border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            autoFocus
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                saveTitle(conversation.id);
                              }
                            }}
                          />
                          <button
                            onClick={() => saveTitle(conversation.id)}
                            className="p-1 hover:bg-green-100 rounded transition-colors"
                          >
                            <Check className="w-3 h-3 text-green-600" />
                          </button>
                          <button
                            onClick={cancelEditingTitle}
                            className="p-1 hover:bg-red-100 rounded transition-colors"
                          >
                            <XIcon className="w-3 h-3 text-red-600" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="text-sm font-medium text-gray-800 mb-1">
                            {conversation.title}
                          </div>
                          <div className="text-xs text-gray-500">
                            {formatTime(conversation.updatedAt)}
                          </div>
                          
                          {/* 操作按钮 */}
                          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                startEditingTitle(conversation);
                              }}
                              className="p-1 hover:bg-blue-100 rounded transition-colors"
                              title="编辑标题"
                            >
                              <Edit3 className="w-3 h-3 text-blue-600" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteConversation(conversation.id);
                              }}
                              className="p-1 hover:bg-red-100 rounded transition-colors"
                              title="删除对话"
                            >
                              <Trash2 className="w-3 h-3 text-red-600" />
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 主聊天区域 */}
        <div className="flex-1 flex flex-col">
          {/* 顶部标题栏 */}
          <div className="bg-white border-b border-gray-50 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {!sidebarOpen && (
                  <button
                    onClick={() => setSidebarOpen(true)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Menu className="w-5 h-5 text-gray-600" />
                  </button>
                )}
                <h1 className="text-lg font-semibold">AI 聚合问答</h1>
                <div className="flex items-center space-x-2 text-sm text-gray-500 bg-gray-50 px-3 py-1.5 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  <span>多模型优选</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {/* 导出按钮 */}
                {currentConversationId && messages.length > 0 && (
                  <button
                    onClick={() => setShowExportDialog(true)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-600"
                    title="导出对话"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                )}
                
                {/* 用户头像菜单 */}
                <div className="relative user-menu-container">
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white hover:shadow-lg transition-all duration-200 hover:scale-105"
                  >
                    <User className="w-4 h-4" />
                  </button>
                  
                  {/* 用户菜单下拉 */}
                  <AnimatePresence>
                    {showUserMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                        className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-[60]"
                      >
                        <div className="px-4 py-2 border-b border-gray-50">
                          <div className="text-sm font-medium">用户</div>
                          <div className="text-xs text-gray-500">user@example.com</div>
                        </div>
                        
                        <div className="py-1">
                          <button 
                            onClick={() => {
                              setShowSettingsDialog(true);
                              setShowUserMenu(false);
                            }}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center space-x-2 transition-colors"
                          >
                            <Settings className="w-4 h-4" />
                            <span>设置</span>
                          </button>
                          <button 
                            onClick={() => {
                              setShowFeedbackDialog(true);
                              setShowUserMenu(false);
                            }}
                            className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center space-x-2 transition-colors"
                          >
                            <MessageSquare className="w-4 h-4" />
                            <span>反馈</span>
                          </button>
                        </div>
                        
                        <div className="border-t border-gray-50 pt-1">
                          <button className="w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center space-x-2 text-red-600 transition-colors">
                            <LogOut className="w-4 h-4" />
                            <span>退出登录</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* 消息列表 */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {messages.length === 0 ? (
              // 问候语居中显示
              <div className="flex items-center justify-center h-full">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center max-w-2xl"
                >
                  <div className="mb-6">
                    <img src="/logo-onethink.svg" alt="OneThink" width={80} height={80} className="mx-auto mb-4" />
                  </div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-4">你好！我是 OneThink</h2>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    一个聚合多模型AI助手。我会同时思考你的问题，然后给你最合适的答案。
                  </p>
                  <p className="text-lg text-gray-600 leading-relaxed mt-2">
                    有什么我可以帮助你的吗？
                  </p>
                </motion.div>
              </div>
            ) : (
              <AnimatePresence>
                {messages.map((message, index) => (
                      <ChatMessage
                        key={message.id}
                        id={message.id}
                        type={message.type}
                        content={message.content}
                        timestamp={message.timestamp}
                        status={message.status}
                        candidates={message.candidates}
                        onShowCandidates={() => setShowCandidates(!showCandidates)}
                        showCandidates={showCandidates}
                        onEdit={handleEditMessage}
                        onDelete={handleDeleteMessage}
                        onRegenerate={handleRegenerateMessage}
                        onStartEdit={handleStartEditMessage}
                        isLastMessage={index === messages.length - 1}
                      />
                ))}
              </AnimatePresence>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* 输入区域 */}
          <div className="bg-white border-t border-gray-50 p-6">
            <div className="max-w-4xl mx-auto">
              {/* 编辑模式提示 */}
              {editingMessageId && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center space-x-2">
                    <Edit3 className="w-4 h-4 text-blue-600" />
                    <span className="text-sm text-blue-800">正在编辑消息</span>
                  </div>
                  <button
                    onClick={handleCancelEdit}
                    className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
                  >
                    取消编辑
                  </button>
                </motion.div>
              )}

              <div className="relative">
                <textarea
                  value={inputValue}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  placeholder={editingMessageId ? "编辑你的消息... (Enter 保存，Esc 取消)" : "输入你的问题... (Shift + Enter 换行)"}
                  className={`w-full p-4 pr-16 border rounded-2xl resize-none focus:outline-none focus:ring-2 focus:border-transparent transition-all duration-200 ${
                    editingMessageId 
                      ? 'border-blue-300 focus:ring-blue-500 bg-blue-50' 
                      : 'border-gray-200 focus:ring-blue-500 bg-gray-50 hover:bg-white'
                  }`}
                  rows={1}
                  style={{ minHeight: '56px', maxHeight: '120px' }}
                />
                
                {/* 嵌入的发送按钮 */}
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleSend}
                    disabled={isLoading || !inputValue.trim()}
                    className={`w-10 h-10 flex items-center justify-center transition-colors ${
                      editingMessageId
                        ? 'text-blue-600 hover:text-blue-700 disabled:text-blue-300'
                        : 'text-gray-400 hover:text-gray-600 disabled:text-gray-300'
                    } disabled:cursor-not-allowed`}
                  >
                    {isLoading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-5 h-5 border border-gray-400 border-t-transparent rounded-full"
                      />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                  </motion.button>
                </div>
              </div>
              
              <div className="mt-3 text-xs text-gray-400 text-center">
                {editingMessageId ? "按 Enter 保存修改，或点击取消编辑" : "AI也会犯错，请仔细思考答案"}
              </div>
            </div>
          </div>
        </div>

        {/* 遮罩层 - 只在显示候选答案时显示 */}
        {showCandidates && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-25 z-40"
            onClick={() => {
              setShowCandidates(false);
            }}
          />
        )}
        
        {/* 候选答案抽屉 */}
        <CandidatesDrawer
          isOpen={showCandidates}
          onClose={() => setShowCandidates(false)}
          candidates={messages
            .filter(msg => msg.type === 'ai' && msg.candidates)
            .flatMap(msg => msg.candidates || [])}
        />
        
        {/* 导出对话框 */}
        <ExportDialog
          isOpen={showExportDialog}
          onClose={() => setShowExportDialog(false)}
          conversation={currentConversationId ? conversations.find(conv => conv.id === currentConversationId) || null : null}
        />
        
        {/* 设置对话框 */}
        <SettingsDialog
          isOpen={showSettingsDialog}
          onClose={() => setShowSettingsDialog(false)}
        />
        
        {/* 反馈对话框 */}
        <FeedbackDialog
          isOpen={showFeedbackDialog}
          onClose={() => setShowFeedbackDialog(false)}
        />
      </div>
    </ErrorBoundary>
  );
}
