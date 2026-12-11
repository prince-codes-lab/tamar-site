/**
 * Only same-site paths like "/about". Rejects "//evil.com", "/\evil.com" (browsers treat both as
 * another site) and full URLs, so preview links can never send someone elsewhere.
 */
export const safePath = (p: string | null | undefined): string =>
  p && /^\/(?![/\\])[^\s\\]*$/.test(p) ? p : '/'
