import { next } from '@vercel/functions';

// Single toggle: flip to false once Coach Jerrald activates/pays for the website.
const PREVIEW_EXPIRY_ENABLED = true;

// Preview window extended +6 days, ending January 4, 2027 at 8:21 AM PHT (UTC+08:00).
const PREVIEW_EXPIRES_AT_MS = Date.parse('2027-01-04T08:21:00+08:00');

const EXPIRED_HTML = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex, nofollow" />
    <title>Preview Expired — Strong Physique Fitness Pro</title>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body {
        min-height: 100vh;
        background: #070707;
        color: #F5EFE0;
        font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
      }
      .card {
        max-width: 440px;
        width: 100%;
        text-align: center;
        background: #15130F;
        border: 1px solid rgba(212, 168, 67, 0.35);
        border-radius: 16px;
        padding: 40px 32px;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        height: 48px;
        border-radius: 9999px;
        background: rgba(212, 168, 67, 0.15);
        border: 1px solid rgba(212, 168, 67, 0.45);
        color: #F2D27A;
        margin-bottom: 20px;
      }
      h1 {
        font-size: 22px;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: #F2D27A;
        line-height: 1.3;
      }
      p {
        margin-top: 14px;
        font-size: 15px;
        line-height: 1.6;
        color: #B5AA96;
      }
      .meta {
        margin-top: 24px;
        padding-top: 18px;
        border-top: 1px solid rgba(212, 168, 67, 0.18);
        font-size: 11px;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #8E8472;
      }
    </style>
  </head>
  <body>
    <main class="card">
      <div class="badge" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      </div>
      <h1>This Website Preview Has Expired</h1>
      <p>The private preview window for Strong Physique Fitness Pro has ended. This link is no longer available until activated.</p>
      <div class="meta">Expired January 4, 2027 &bull; 8:21 AM PHT</div>
    </main>
  </body>
</html>`;

export const config = {
  matcher: '/:path*',
};

export default function middleware() {
  if (!PREVIEW_EXPIRY_ENABLED || Date.now() < PREVIEW_EXPIRES_AT_MS) {
    return next();
  }

  return new Response(EXPIRED_HTML, {
    status: 410,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store, no-cache, must-revalidate',
      'x-robots-tag': 'noindex, nofollow',
    },
  });
}
