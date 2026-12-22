/** A page's address as Cloudflare serves it: no slash at the end (see html_handling in wrangler.jsonc). */
export const pagePath = (url: URL) => url.pathname.replace(/\/$/, "") || "/";
