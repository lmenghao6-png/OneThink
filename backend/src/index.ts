import express from 'express';
import cors from 'cors';
import { chatRouter } from './routes/chat';

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/chat', chatRouter);

const port = Number(process.env.PORT || 3001);
app.listen(port, () => {
  console.log(`[onethink] backend listening on :${port}`);
});


