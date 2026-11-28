/**
 * Profile photo for a verified credential.
 *
 * The Admin verification page already resolves the photo from the organisation
 * database (email first, then exact full name) and publishes it. Reading it from
 * that public page keeps one matching rule and means this site needs no database
 * credentials. Any failure returns null so verification still renders.
 */

const DATA_IMAGE = /^data:image\/(?:png|jpe?g|webp|gif);base64,[A-Za-z0-9+/=]+$/;
const MAX_LENGTH = 1_500_000;

export function extractAvatar(html: string): string | null {
  for (const match of html.match(/<img\b[^>]*>/g) ?? []) {
    if (!/\balt="[^"]* profile"/.test(match)) continue;
    const src = match.match(/\bsrc="([^"]+)"/)?.[1]?.replace(/&amp;/g, "&");
    if (!src || src.length > MAX_LENGTH) return null;
    return DATA_IMAGE.test(src) || src.startsWith("https://") ? src : null;
  }
  return null;
}

export async function getPublicAvatar(adminBaseUrl: string, code: string): Promise<string | null> {
  try {
    const res = await fetch(`${adminBaseUrl}/verify/${encodeURIComponent(code)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(6000),
    });
    return res.ok ? extractAvatar(await res.text()) : null;
  } catch {
    return null;
  }
}
