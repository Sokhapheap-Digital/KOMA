import 'dotenv/config';
import express from 'express';
import telegramAuthHandler from '../api/telegram-auth';

const app = express();

// Global CORS middleware (adjust origin in production)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }
  next();
});

app.use(express.json());

// Route for Telegram login – matches the URL used by the frontend
app.post('/api/v1/auth/telegram', telegramAuthHandler);

// Simple health check
app.get('/', (_, res) => res.send('API is running'));

const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => console.log(`🚀 Server listening on http://localhost:${PORT}`));
