// Isolated real-estate proposal; keep the short portfolio URL in the browser.
const PROPOSAL = 'https://smt-property-experience.praylume-staging-ng.workers.dev/?v=7';

export async function onRequestGet() {
  try {
    const upstream = await fetch(PROPOSAL, { redirect: 'error' });
    if (!upstream.ok) throw new Error('Proposal unavailable');
    const headers = new Headers({
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'public, max-age=30',
      'X-Robots-Tag': 'noindex, nofollow',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'X-Frame-Options': 'DENY',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      'Content-Security-Policy': "default-src 'none'; base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'none'; img-src https://images.unsplash.com data:; style-src 'unsafe-inline'; script-src 'unsafe-inline' https://cdn.jsdelivr.net; connect-src 'none'; upgrade-insecure-requests"
    });
    return new Response(upstream.body, { status: 200, headers });
  } catch {
    return new Response('The proposal is temporarily unavailable. Please contact SMT Create.', {status: 503, headers: {'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}});
  }
}
