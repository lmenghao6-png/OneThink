import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Orchestrator } from '../services/Orchestrator';

export const chatRouter = Router();

const orchestrator = new Orchestrator();

/**
 * POST /api/chat/send
 * SSE or JSON unified endpoint based on `stream` flag.
 *
 * @returns Server-Sent Events stream when stream=true; otherwise JSON payload.
 */
chatRouter.post('/send', async (req, res) => {
  const requestId = uuidv4();
  const { conversationId, message, mode = 'aggregate', model = 'auto', stream = true } = req.body || {};

  if (!message || typeof message !== 'string') {
    res.status(400).json({ code: 'BAD_REQUEST', message: 'message required' });
    return;
  }

  if (stream) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    const abort = new AbortController();
    req.on('close', () => abort.abort());

    try {
      await orchestrator.handleStream({ requestId, conversationId, message, mode, model, signal: abort.signal }, {
        onToken: (delta) => res.write(`event: token\ndata: ${JSON.stringify({ requestId, delta })}\n\n`),
        onCandidatesReady: (meta) => res.write(`event: candidatesReady\ndata: ${JSON.stringify({ requestId, meta })}\n\n`),
        onIntermediate: (payload) => res.write(`event: intermediate\ndata: ${JSON.stringify({ requestId, ...payload })}\n\n`),
        onError: (error) => res.write(`event: error\ndata: ${JSON.stringify({ requestId, error })}\n\n`),
        onDone: (finalPayload) => res.write(`event: done\ndata: ${JSON.stringify({ requestId, ...finalPayload })}\n\n`)
      });
    } catch (err: any) {
      res.write(`event: error\ndata: ${JSON.stringify({ requestId, error: { code: 'INTERNAL', message: err?.message || 'unknown' } })}\n\n`);
    } finally {
      res.end();
    }
    return;
  }

  try {
    const result = await orchestrator.handleOnce({ requestId, conversationId, message, mode, model });
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ code: 'INTERNAL', message: err?.message || 'unknown' });
  }
});


