"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Bell, Shield, Save, MessageSquare, Database, Trash2, Download } from "lucide-react";

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsDialog({ isOpen, onClose }: SettingsDialogProps) {
  const [activeTab, setActiveTab] = useState<'chat' | 'privacy' | 'notifications' | 'data'>('chat');
  const [settings, setSettings] = useState({

    

    

    
    // 对话设置
    maxHistoryLength: 100,
    clearHistoryOnStart: false,
    showTypingIndicator: true,
    
    // 隐私设置
    privacyMode: false,
    dataCollection: true,
    analyticsEnabled: true,
    shareUsageData: false,
    
    // 通知设置
    notifications: true,
    soundEnabled: false,
    desktopNotifications: false,
    emailNotifications: false,
    

    
    // 数据管理
    exportFormat: 'markdown' as 'markdown' | 'json' | 'txt',
    autoExport: false,
    backupFrequency: 'weekly' as 'daily' | 'weekly' | 'monthly' | 'never'
  });

  // 加载设置
  useEffect(() => {
    const savedSettings = localStorage.getItem('onethink-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(prev => ({ ...prev, ...parsed }));
      } catch (error) {
        console.error('Failed to parse settings:', error);
      }
    }
    
    // 请求通知权限
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);



  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    localStorage.setItem('onethink-settings', JSON.stringify(settings));
    
    // 应用设置到全局
    if (typeof window !== 'undefined') {

      
      // 应用通知设置
      if (settings.notifications && 'Notification' in window) {
        if (Notification.permission === 'default') {
          Notification.requestPermission();
        }
      }
      
      // 应用声音设置
      if (settings.soundEnabled) {
        // 预加载提示音
        const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYIG2m98OScTgwOUarm7blmGgU7k9n1unEiBC13yO/eizEIHWq+8+OWT');
        audio.load();
      }
      
      // 应用隐私模式
      if (settings.privacyMode) {
        document.documentElement.classList.add('privacy-mode-active');
      } else {
        document.documentElement.classList.remove('privacy-mode-active');
      }
      
      // 应用数据收集设置
      if (settings.dataCollection) {
        document.documentElement.classList.add('analytics-enabled');
      } else {
        document.documentElement.classList.remove('analytics-enabled');
      }
      
      // 应用桌面通知设置
      if (settings.desktopNotifications && 'Notification' in window) {
        if (Notification.permission === 'default') {
          Notification.requestPermission();
        }
      }
    }
    
    // 显示保存成功提示
    if (settings.notifications) {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('设置已保存', {
          body: '您的设置已成功保存并应用',
          icon: '/logo-onethink.svg'
        });
      }
    }
    
    onClose();
  };

  const handleReset = () => {
    if (confirm('确定要重置所有设置吗？此操作不可撤销。')) {
      localStorage.removeItem('onethink-settings');
      
      // 显示重置成功提示
      if (settings.notifications) {
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('设置已重置', {
            body: '所有设置已重置为默认值',
            icon: '/logo-onethink.svg'
          });
        }
      }
      
      window.location.reload();
    }
  };

  const handleClearData = () => {
    if (confirm('确定要清理所有数据吗？此操作将删除所有对话历史和设置，不可撤销。')) {
      localStorage.clear();
      sessionStorage.clear();
      
      // 显示清理成功提示
      if (settings.notifications) {
        if ('Notification' in window && Notification.permission === 'granted') {
          new Notification('数据已清理', {
            body: '所有本地数据已清理完成',
            icon: '/logo-onethink.svg'
          });
        }
      }
      
      window.location.reload();
    }
  };

  const getDataStats = () => {
    let localStorageSize = 0;
    let sessionStorageSize = 0;
    let settingsCount = 0;
    
    try {
      // 计算localStorage大小
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key) {
          localStorageSize += key.length + localStorage.getItem(key)!.length;
        }
      }
      
      // 计算sessionStorage大小
      for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        if (key) {
          sessionStorageSize += key.length + sessionStorage.getItem(key)!.length;
        }
      }
      
      // 计算设置项数量
      const settingsData = localStorage.getItem('onethink-settings');
      if (settingsData) {
        try {
          const parsed = JSON.parse(settingsData);
          settingsCount = Object.keys(parsed).length;
        } catch (e) {
          settingsCount = 0;
        }
      }
    } catch (e) {
      console.error('Error calculating data stats:', e);
    }
    
    return {
      localStorageSize,
      sessionStorageSize,
      settingsCount,
      totalSize: localStorageSize + sessionStorageSize
    };
  };

  const handleExportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `onethink-settings-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    // 显示导出成功提示
    if (settings.notifications) {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('设置已导出', {
          body: '设置文件已成功导出到您的下载文件夹',
          icon: '/logo-onethink.svg'
        });
      }
    }
  };

  const handleImportSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedSettings = JSON.parse(e.target?.result as string);
          setSettings(prev => ({ ...prev, ...importedSettings }));
          
          // 显示导入成功提示
          if (settings.notifications) {
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('设置已导入', {
                body: '设置文件已成功导入，请点击保存应用更改',
                icon: '/logo-onethink.svg'
              });
            }
          }
        } catch (error) {
          alert('导入设置失败，文件格式不正确');
        }
      };
      reader.readAsText(file);
    }
  };

  const tabs = [
    { id: 'chat', label: '对话', icon: MessageSquare },
    { id: 'privacy', label: '隐私', icon: Shield },
    { id: 'notifications', label: '通知', icon: Bell },
    { id: 'data', label: '数据', icon: Database }
  ] as const;



  const renderToggle = (key: string, value: boolean, label: string, description: string) => (
    <div className="flex items-center justify-between">
      <div>
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <button
        onClick={() => handleSettingChange(key, !value)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          value ? 'bg-blue-500' : 'bg-gray-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            value ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50"
            onClick={onClose}
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl bg-white rounded-2xl shadow-xl z-50 max-h-[85vh] overflow-hidden"
          >
            <div className="flex h-full">
              {/* 侧边栏 */}
              <div className="w-72 bg-gray-50 p-4 overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">设置</h2>
                  <button
                    onClick={onClose}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500" />
                  </button>
                </div>
                
                <nav className="space-y-2">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                          activeTab === tab.id
                            ? 'bg-blue-500 text-white'
                            : 'text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* 主内容区 */}
              <div className="flex-1 p-6 overflow-y-auto">






                {activeTab === 'chat' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-800">对话设置</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">最大历史记录长度</label>
                        <select
                          value={settings.maxHistoryLength}
                          onChange={(e) => handleSettingChange('maxHistoryLength', parseInt(e.target.value))}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value={50}>50 条消息</option>
                          <option value={100}>100 条消息</option>
                          <option value={200}>200 条消息</option>
                          <option value={500}>500 条消息</option>
                          <option value={-1}>无限制</option>
                        </select>
                      </div>

                      {renderToggle('clearHistoryOnStart', settings.clearHistoryOnStart, '启动时清空历史', '每次启动应用时清空对话历史')}
                      {renderToggle('showTypingIndicator', settings.showTypingIndicator, '显示输入指示器', 'AI回复时显示"正在思考中..."')}
                    </div>
                  </div>
                )}

                {activeTab === 'privacy' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-800">隐私设置</h3>
                    
                    <div className="space-y-4">
                      {renderToggle('privacyMode', settings.privacyMode, '隐私模式', '不保存对话历史到云端，仅本地存储')}
                      {renderToggle('dataCollection', settings.dataCollection, '数据收集', '允许收集使用数据以改进服务')}
                      {renderToggle('analyticsEnabled', settings.analyticsEnabled, '分析统计', '启用匿名使用统计和分析')}
                      {renderToggle('shareUsageData', settings.shareUsageData, '分享使用数据', '与第三方分享匿名使用数据')}
                    </div>
                  </div>
                )}

                {activeTab === 'notifications' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-800">通知设置</h3>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <label className="text-sm font-medium text-gray-700">推送通知</label>
                          <p className="text-sm text-gray-500">接收重要消息和更新通知</p>
                          {settings.notifications && 'Notification' in window && (
                            <p className="text-xs text-blue-600 mt-1">
                              {Notification.permission === 'granted' ? '✅ 已授权' : 
                               Notification.permission === 'denied' ? '❌ 已拒绝' : '⏳ 等待授权'}
                            </p>
                          )}
                        </div>
                        <button
                          onClick={() => handleSettingChange('notifications', !settings.notifications)}
                          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                            settings.notifications ? 'bg-blue-500' : 'bg-gray-300'
                          }`}
                        >
                          <span
                            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                              settings.notifications ? 'translate-x-6' : 'translate-x-1'
                            }`}
                          />
                        </button>
                      </div>
                      {renderToggle('soundEnabled', settings.soundEnabled, '声音提醒', '收到消息时播放提示音')}
                      {renderToggle('desktopNotifications', settings.desktopNotifications, '桌面通知', '在桌面显示系统通知')}
                      {renderToggle('emailNotifications', settings.emailNotifications, '邮件通知', '接收邮件通知')}
                    </div>
                  </div>
                )}



                {activeTab === 'data' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-800">数据管理</h3>
                    
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">导出格式</label>
                        <select
                          value={settings.exportFormat}
                          onChange={(e) => handleSettingChange('exportFormat', e.target.value)}
                          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="markdown">Markdown</option>
                          <option value="json">JSON</option>
                          <option value="txt">纯文本</option>
                        </select>
                      </div>

                      {renderToggle('autoExport', settings.autoExport, '自动导出', '定期自动导出对话数据')}

                      {settings.autoExport && (
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">备份频率</label>
                          <select
                            value={settings.backupFrequency}
                            onChange={(e) => handleSettingChange('backupFrequency', e.target.value)}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="daily">每天</option>
                            <option value="weekly">每周</option>
                            <option value="monthly">每月</option>
                            <option value="never">从不</option>
                          </select>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={handleExportSettings}
                          className="flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          <span>导出设置</span>
                        </button>
                        
                        <label className="flex items-center justify-center space-x-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                          <input
                            type="file"
                            accept=".json"
                            onChange={handleImportSettings}
                            className="hidden"
                          />
                          <Download className="w-4 h-4" />
                          <span>导入设置</span>
                        </label>
                      </div>

                      <div className="pt-4 border-t border-gray-200 space-y-3">
                        {/* 数据统计 */}
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <h4 className="text-sm font-medium text-gray-700 mb-3">数据统计</h4>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-500">本地存储:</span>
                              <span className="ml-2 font-medium">{(getDataStats().localStorageSize / 1024).toFixed(1)} KB</span>
                            </div>
                            <div>
                              <span className="text-gray-500">会话存储:</span>
                              <span className="ml-2 font-medium">{(getDataStats().sessionStorageSize / 1024).toFixed(1)} KB</span>
                            </div>
                            <div>
                              <span className="text-gray-500">设置项:</span>
                              <span className="ml-2 font-medium">{getDataStats().settingsCount}</span>
                            </div>
                            <div>
                              <span className="text-gray-500">总存储:</span>
                              <span className="ml-2 font-medium">{(getDataStats().totalSize / 1024).toFixed(1)} KB</span>
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={handleReset}
                          className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>重置所有设置</span>
                        </button>

                        <button
                          onClick={handleClearData}
                          className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                          <span>清理所有数据</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* 保存按钮 */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <div className="flex space-x-4">
                    <button
                      onClick={onClose}
                      className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleSave}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      <span>保存设置</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
