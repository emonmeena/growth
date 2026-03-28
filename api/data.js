const { Redis } = require('@upstash/redis');

const redis = new Redis({
  url: process.env.KV_REST_API_URL,
  token: process.env.KV_REST_API_TOKEN,
});

const REDIS_KEY = 'streak_healthy_eating_v1';

module.exports = async function handler(req, res) {
  if (req.method === 'GET') {
    const data = await redis.get(REDIS_KEY);
    res.status(200).json(data || {});
    return;
  }

  if (req.method === 'POST') {
    await redis.set(REDIS_KEY, req.body);
    res.status(200).json({ ok: true });
    return;
  }

  res.status(405).end('Method not allowed');
};
