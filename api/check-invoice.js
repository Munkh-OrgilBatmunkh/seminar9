// Төлбөрийн эцсийн үнэн: Botxon-оос шууд шалгана.
export default async function handler(req, res) {
  const id = String(req.query.id || '')
  if (!/^[\w-]+$/.test(id)) return res.status(400).json({ error: 'bad id' })
  const r = await fetch(
    process.env.BOTXON_GATEWAY_URL + '/api/gateway/v1/invoices/' + id,
    {
      headers: { Authorization: 'Bearer ' + process.env.BOTXON_GATEWAY_KEY },
    },
  )
  if (!r.ok) return res.status(r.status).json({ error: 'gateway ' + r.status })
  const d = await r.json()
  res.json({ status: d.status, amount: d.amount })
}
