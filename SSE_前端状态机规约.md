## OneThink SSE 事件与前端状态机规约（MVP）

### 1. 事件通道
- **URL**: `/api/chat/send`
- **方法**: `POST`
- **Content-Type**: `application/json`
- **请求参数**:
  ```json
  {
    "conversationId": "string|null",
    "message": "string",
    "mode": "aggregate|single",
    "model": "auto|gpt-4o|claude-3.5|gemini-1.5",
    "stream": true
  }
  ```

### 2. SSE 事件类型
- **token**: 增量内容
  - data: `{ requestId, delta: string }`
- **candidatesReady**: 候选元信息可用
  - data: `{ requestId, meta: { id, provider, latencyMs, cost }[] }`
- **intermediate**: 中间状态或提示
  - data: 任意 JSON，保留扩展位
- **error**: 错误事件
  - data: `{ requestId, error: { code, message } }`
  - 错误码参考 PRD：`AUTH_REQUIRED|RATE_LIMITED|COST_LIMIT_EXCEEDED|PROVIDER_TIMEOUT|PROVIDER_RATE_LIMIT|CONTENT_BLOCKED|NO_CANDIDATE_AVAILABLE|INTERNAL`
- **done**: 完成
  - data: `{ requestId, conversationId, finalAnswer, candidatesMeta }`

### 3. 前端状态机（建议）
- **Idle** → **Submitting** → **Streaming** → **Completed/Error**
  - Submitting: 显示骨架屏与占位
  - Streaming: 逐 token 追加，出现 `candidatesReady` 时可展示“查看候选”入口（懒加载详情）
  - Completed: 展示最终答案与操作区（复制/重试/继续）
  - Error: 展示错误提示与重试按钮；当错误为限流/预算类，提示剩余额度或冷却时间

### 4. 重连与健壮性
- 客户端在以下情况触发重试：
  - 网络断开或 SSE 连接中断（< 5s）
  - 服务端返回 `PROVIDER_TIMEOUT` 或 `NO_CANDIDATE_AVAILABLE` 且存在历史缓存
- 重试策略：指数退避（500ms, 1s, 2s，最多 3 次）
- 幂等：使用同一 `requestId`（由服务端生成并在响应体或首个事件返回），避免重复落库

### 5. UI 细节
- 首次令牌时间（TTFT）到达前展示加载骨架；到达后替换为流式内容
- 候选抽屉默认折叠；字段：`响应时长`、`答案长度`、`复制`、`投票`
- 不展示 Provider/模型名与成本；仅用于内部排序/回退

### 6. 错误映射与文案（示例）
- `CONTENT_BLOCKED`: “内容可能不安全，已拦截。可修改后重试。”
- `RATE_LIMITED`: “请求过于频繁，请稍后再试。”
- `COST_LIMIT_EXCEEDED`: “已超出当次或日预算，请稍后再试。”
- `PROVIDER_TIMEOUT`: “响应超时，已为你尝试回退。可再次重试。”

### 7. 指标采集（前端）
- 事件：发送点击、TTFT、流式完成时长、SSE 中断次数、错误码分布
- 维度：登录态/匿名、网络类型、浏览器版本、会话长度


