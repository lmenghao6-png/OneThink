export default function TermsPage() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="text-3xl font-semibold mb-8">服务条款</h1>
        
        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="text-xl font-semibold mb-3">服务说明</h2>
            <p>OneThink 提供 AI 聚合问答服务，通过聚合多家大模型并选优返回，为用户提供更稳定与更高质量的回答。</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">使用规则</h2>
            <p>使用我们的服务时，您同意：</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>不提交违法、有害或不当内容</li>
              <li>遵守合理的使用频率限制</li>
              <li>不尝试绕过安全措施</li>
              <li>尊重知识产权</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">服务限制</h2>
            <p>我们保留以下权利：</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>限制或暂停违规账户</li>
              <li>调整服务功能与定价</li>
              <li>维护系统安全与稳定</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">免责声明</h2>
            <p>我们尽力提供准确、有用的答案，但不保证：</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>答案的绝对准确性</li>
              <li>服务的永久可用性</li>
              <li>特定用途的适用性</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">知识产权</h2>
            <p>OneThink 及其相关技术、品牌、内容的知识产权归我们所有。用户生成的内容权利归属用户。</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">争议解决</h2>
            <p>本条款受中华人民共和国法律管辖，争议优先通过友好协商解决。</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">联系我们</h2>
            <p>如有服务条款相关问题，请联系：2412865785@qq.com</p>
          </section>
        </div>
      </div>
    </main>
  );
}
