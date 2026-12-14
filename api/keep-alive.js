// Free Supabase projects are paused after about a week without activity, and
// a project left paused too long can no longer be restored. Vercel Cron calls
// this endpoint once a day (see vercel.json) to make one small read, which
// counts as activity, so the guestbook database stays awake even when the
// site gets no visitors.
export default async function handler(req, res) {
  // When CRON_SECRET is set in Vercel, its cron sends it as a bearer token.
  // Requiring it keeps strangers from calling this endpoint in a loop.
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ ok: false });
  }

  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return res.status(500).json({ ok: false, error: "Supabase env vars missing" });
  }

  try {
    const response = await fetch(`${url}/rest/v1/comments?select=id&limit=1`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    if (!response.ok) {
      const body = await response.text();
      return res.status(502).json({ ok: false, status: response.status, body });
    }
    return res.status(200).json({ ok: true, at: new Date().toISOString() });
  } catch (error) {
    return res.status(502).json({ ok: false, error: String(error) });
  }
}
