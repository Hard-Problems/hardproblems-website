import { logError } from '../../../lib/posthog-server';

// Proxies the Beehiiv RSS feed to /newsletter, which renders the most
// recent issues from it.
//
// The point of the try/catch and the `ok` check: this route used to
// return whatever came back with a bare 200, so a 403 or an error page
// from Beehiiv was handed to the client as if it were the feed. The
// client then failed to parse it, and — having no error path of its
// own — left the page showing loading skeletons forever, with nothing
// logged anywhere. A real status code here is what lets the page say
// something useful instead.
const FEED_URL = 'https://rss.beehiiv.com/feeds/wQIRuYfjAg.xml';

function unavailable() {
  return new Response('Newsletter feed unavailable.', {
    status: 502,
    headers: { 'content-type': 'text/plain; charset=utf-8' }
  });
}

export async function GET() {
  let upstream: Response;
  try {
    upstream = await fetch(FEED_URL);
  } catch (err) {
    logError('[newsletters] feed fetch failed', err);
    return unavailable();
  }

  if (!upstream.ok) {
    // Beehiiv sits behind Cloudflare; a server-side fetch is exactly the
    // kind of client that gets challenged, so a 403 here is plausible
    // even while the feed loads fine in a browser.
    logError(
      '[newsletters] feed returned an error',
      new Error(`HTTP ${upstream.status}`),
      { status: upstream.status }
    );
    return unavailable();
  }

  return new Response(await upstream.text(), {
    headers: { 'content-type': 'application/xml; charset=utf-8' }
  });
}
