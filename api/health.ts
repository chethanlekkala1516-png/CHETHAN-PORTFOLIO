/**
 * GET /api/health — tiny liveness probe for the contact backend.
 * Returns 200 { ok: true, service, time } without touching any secrets.
 */

interface ApiRequest {
  method?: string;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (payload: unknown) => void;
}

export default function handler(req: ApiRequest, res: ApiResponse): void {
  if (req.method && req.method !== 'GET') {
    res.status(405).json({ error: 'method-not-allowed' });
    return;
  }

  res.status(200).json({
    ok: true,
    service: 'lckr-portfolio-contact',
    contact: '/api/contact',
    time: new Date().toISOString(),
  });
}
