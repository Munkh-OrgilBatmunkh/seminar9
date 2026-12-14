// Vercel serverless function. API түлхүүр зөвхөн энд (server талд) байна.
const ALLOWED = [5000, 10000, 20000] // зөвхөн зөвшөөрсөн дүн

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const { amount, name } = req.body || {}
  if (!ALLOWED.includes(Number(amount)))
    return res.status(400).json({ error: 'bad amount' })

  const r = await fetch(
    process.env.BOTXON_GATEWAY_URL + '/api/gateway/v1/invoices',
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + process.env.BOTXON_GATEWAY_KEY,
      },
      body: JSON.stringify({
        amount: Number(amount),
        description: 'Кофе хандив',
        orderRef: 'C' + Date.now(),
        customerName: String(name || '').slice(0, 100),
      }),
    },
  )
  if (!r.ok) return res.status(r.status).json({ error: 'gateway ' + r.status })
  res.json(await r.json())
}
