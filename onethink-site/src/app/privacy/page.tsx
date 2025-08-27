export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-semibold mb-8">隐私政策</h1>
        
        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="text-xl font-semibold mb-3">数据收集</h2>
            <p>我们收集您在使用 OneThink 时提供的信息，包括：</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>您输入的对话内容</li>
              <li>邮箱地址（用于登录）</li>
              <li>使用统计与反馈数据</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">数据使用</h2>
            <p>我们使用收集的数据用于：</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>提供和改进 AI 聚合问答服务</li>
              <li>优化答案质量与用户体验</li>
              <li>系统安全与合规监控</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">数据保留</h2>
            <p>对话内容默认保留 90 天，您可随时在设置中删除。审计日志保留 180 天。</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">数据安全</h2>
            <p>我们采用行业标准的安全措施保护您的数据，包括加密传输和存储。</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">您的权利</h2>
            <p>您有权访问、更正、删除您的个人数据，以及撤回同意。</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">联系我们</h2>
            <p>如有隐私相关问题，请联系：2412865785@qq.com</p>
          </section>
        </div>
      </div>
    </main>
  );
}
