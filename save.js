
import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const data = req.body;
    await kv.set('dados', data);
    return res.status(200).json({ ok: true });
  }

  if (req.method === 'GET') {
    const data = await kv.get('dados');
    return res.status(200).json(data || {});
  }
}
