import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
  end(): void;
}
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
}

interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

export default function handler(req: ApiRequest, res: ApiResponse): void {
  res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type,Authorization');
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  if (!botToken) {
    console.error('TELEGRAM_BOT_TOKEN is not configured.');
    res.status(500).json({ error: 'Telegram sign-in is not configured.' });
    return;
  }

  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    res.status(400).json({ error: 'Invalid Telegram sign-in payload.' });
    return;
  }

  const payload = req.body as Record<string, unknown>;
  if (
    typeof payload.hash !== 'string' ||
    !/^[a-f\d]{64}$/i.test(payload.hash) ||
    !Number.isSafeInteger(Number(payload.id)) ||
    Number(payload.id) <= 0 ||
    typeof payload.first_name !== 'string' ||
    !payload.first_name.trim() ||
    !Number.isSafeInteger(Number(payload.auth_date))
  ) {
    res.status(401).json({ error: 'Invalid Telegram sign-in payload.' });
    return;
  }

  const authDate = Number(payload.auth_date);
  const now = Math.floor(Date.now() / 1000);
  if (authDate > now + 30 || now - authDate > 86400) {
    res.status(401).json({ error: 'Telegram sign-in has expired.' });
    return;
  }

  const dataEntries = Object.entries(payload).filter(([key]) => key !== 'hash');
  if (dataEntries.some(([, value]) => typeof value !== 'string' && typeof value !== 'number')) {
    res.status(401).json({ error: 'Invalid Telegram sign-in payload.' });
    return;
  }

  const dataCheckString = dataEntries
    .sort(([firstKey], [secondKey]) => firstKey < secondKey ? -1 : firstKey > secondKey ? 1 : 0)
    .map(([key, value]) => `${key}=${value}`)
    .join('\n');
  const secretKey = createHash('sha256').update(botToken).digest();
  const expectedHash = createHmac('sha256', secretKey).update(dataCheckString).digest();
  const receivedHash = Buffer.from(payload.hash, 'hex');
  if (!timingSafeEqual(expectedHash, receivedHash)) {
    res.status(401).json({ error: 'Telegram sign-in could not be verified.' });
    return;
  }

  const user: TelegramUser = {
    id: Number(payload.id),
    first_name: payload.first_name.trim(),
    ...(typeof payload.last_name === 'string' ? { last_name: payload.last_name } : {}),
    ...(typeof payload.username === 'string' ? { username: payload.username } : {}),
    ...(typeof payload.photo_url === 'string' ? { photo_url: payload.photo_url } : {}),
  };

  res.status(200).json({ user });
}
