"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="min-h-screen">
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mx-auto max-w-6xl px-6 pt-24 pb-16"
      >
        <div className="text-center">
          <motion.div 
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.9, 1, 0.9]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="mx-auto mb-6 flex items-center justify-center"
          >
            <img src="/logo-onethink.svg" alt="OneThink" width={120} height={120} />
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">OneThink · AI 聚合问答</h1>
          <p className="mt-5 text-lg text-gray-600">聚合多模型 · 投票/加权选优 · 更稳定、更可靠</p>
          <p className="mt-3 text-base text-gray-500">Think once, answer best.</p>
          <div className="mt-8 flex items-center justify-center gap-4">
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-md bg-black text-white" 
              href="/chat"
            >
              开始对话
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 rounded-md border" 
              href="#pricing"
            >
              查看定价
            </motion.a>
          </div>
        </div>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="stats" 
        className="mx-auto max-w-6xl px-6 py-12"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <div className="text-3xl font-semibold">12.8万+</div>
            <div className="mt-1 text-gray-600 text-sm">已服务问答</div>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <div className="text-3xl font-semibold">99%</div>
            <div className="mt-1 text-gray-600 text-sm">有效答案率</div>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <div className="text-3xl font-semibold">2s</div>
            <div className="mt-1 text-gray-600 text-sm">P95 首次响应</div>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <div className="text-3xl font-semibold">70%+</div>
            <div className="mt-1 text-gray-600 text-sm">满意度（投票）</div>
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="features" 
        className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-3 gap-8"
      >
        <motion.div 
          whileHover={{ y: -5, scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <h3 className="text-xl font-semibold">答案更靠谱</h3>
          <p className="mt-2 text-gray-600">同一个问题，多路思考，选出更合适的那一个再给你。</p>
        </motion.div>
        <motion.div 
          whileHover={{ y: -5, scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <h3 className="text-xl font-semibold">速度与质量兼顾</h3>
          <p className="mt-2 text-gray-600">优先返回可用结果，同时持续优化最终答案。</p>
        </motion.div>
        <motion.div 
          whileHover={{ y: -5, scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <h3 className="text-xl font-semibold">省心又省钱</h3>
          <p className="mt-2 text-gray-600">常见问题会记住，重复问题更快更便宜。</p>
        </motion.div>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="how" 
        className="bg-gray-50/60"
      >
        <div className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-2 gap-10">
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <h3 className="text-2xl font-semibold">它是怎么做到的？</h3>
            <p className="mt-4 text-gray-700">就像请来几位不同风格的专家，各自给出答案，我们帮你挑出更合适的一版，再快速呈现给你。</p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <ol className="list-decimal pl-6 space-y-2 text-gray-700">
              <li>同时思考，多角度给出答案</li>
              <li>去掉无用和重复的内容</li>
              <li>挑更清楚、更有用的那一个</li>
              <li>第一时间看到结果，需要时再补充完善</li>
            </ol>
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="pricing" 
        className="mx-auto max-w-6xl px-6 py-16"
      >
        <h3 className="text-2xl font-semibold text-center">定价与计划</h3>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <h4 className="text-lg font-semibold">免费体验</h4>
            <p className="text-gray-600 mt-2">适合初试体验</p>
            <ul className="mt-4 text-sm text-gray-700 space-y-2 list-disc pl-5">
              <li>每日 5 次问答</li>
              <li>基础优选</li>
              <li>标准响应速度</li>
            </ul>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white shadow-md ring-2 ring-black/10 relative"
          >
            <span className="absolute -top-3 right-4 text-xs px-2 py-1 rounded-full bg-black text-white">最受欢迎</span>
            <h4 className="text-lg font-semibold">标准版</h4>
            <p className="text-gray-600 mt-2">日常高频使用</p>
            <ul className="mt-4 text-sm text-gray-700 space-y-2 list-disc pl-5">
              <li>每日 100 次问答</li>
              <li>增强优选与更高成功率</li>
              <li>优先响应</li>
              <li>基础邮件支持</li>
            </ul>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <h4 className="text-lg font-semibold">团队版</h4>
            <p className="text-gray-600 mt-2">协作与治理</p>
            <ul className="mt-4 text-sm text-gray-700 space-y-2 list-disc pl-5">
              <li>团队配额与成员管理</li>
              <li>管理员看板与成本监控</li>
              <li>更高并发与服务保障</li>
              <li>企业支持（SLA）</li>
            </ul>
          </motion.div>
        </div>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="story" 
        className="mx-auto max-w-4xl px-6 py-16"
      >
        <h3 className="text-2xl font-semibold text-center">为什么做 OneThink？</h3>
        <div className="mt-6 space-y-4 text-gray-700">
          <p>我们常常遇到这样的场景：同一个问题，不同AI给到的答案各有千秋，有时甚至相互矛盾。要么来回对比很费时间，要么错过更好的思路。</p>
          <p>OneThink 想做的是：把这些"比对与选择"的工作交给系统，用户只需要一次提问，就能更快拿到更合适的答案。</p>
          <p>我们相信：好的答案不一定华丽，但应该清楚、可靠、可执行。这就是 OneThink 的初心。</p>
        </div>
      </motion.section>

      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="scenarios" 
        className="mx-auto max-w-6xl px-6 py-16"
      >
        <h3 className="text-2xl font-semibold text-center">典型场景</h3>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <h4 className="font-semibold">写作润色</h4>
            <p className="mt-2 text-gray-600">同题多版式，快速挑出更清晰、语气更合适的一版。</p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <h4 className="font-semibold">代码助手</h4>
            <p className="mt-2 text-gray-600">多种实现思路，优先给出更可靠、可运行的方案。</p>
          </motion.div>
          <motion.div 
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="rounded-lg p-6 bg-white/80 shadow-sm"
          >
            <h4 className="font-semibold">日常问答</h4>
            <p className="mt-2 text-gray-600">遇到含糊回答？我们自动帮你换个更懂你的表达。</p>
          </motion.div>
        </div>
      </motion.section>

      <footer className="border-t border-black/10">
        <div className="mx-auto max-w-5xl px-6 py-6 grid md:grid-cols-4 gap-4 text-sm text-gray-600">
          <div>
            <div className="font-semibold mb-2">OneThink</div>
            <p>一次提问，更好答案。</p>
          </div>
          <div>
            <div className="font-semibold mb-2">资源</div>
            <ul className="space-y-1 text-xs">
              <li><a href="/guide" className="hover:underline">使用指南 / FAQ</a></li>
              <li><a href="/roadmap" className="hover:underline">路线图与更新</a></li>
              <li><a href="#pricing" className="hover:underline">价格与计划</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">合规</div>
            <ul className="space-y-1 text-xs">
              <li><a href="/trust" className="hover:underline">隐私与数据保留</a></li>
              <li><a href="/trust" className="hover:underline">GDPR 与数据驻留</a></li>
              <li><a href="/trust" className="hover:underline">内容安全说明</a></li>
              <li><a href="#" className="hover:underline">状态页（即将上线）</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-2">联系与支持</div>
            <ul className="space-y-1 text-xs">
              <li>邮箱：<a href="mailto:2412865785@qq.com" className="hover:underline">2412865785@qq.com</a></li>
              <li>Discord / 飞书群（即将开放）</li>
              <li>工单中心（付费用户优先）</li>
              <li>SLA：团队版可提供</li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-5xl px-6 pb-4 text-xs text-gray-500 flex items-center justify-between">
          <span>© {new Date().getFullYear()} OneThink</span>
          <div className="space-x-4">
            <a href="/privacy" className="hover:underline">隐私政策</a>
            <a href="/terms" className="hover:underline">服务条款</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
