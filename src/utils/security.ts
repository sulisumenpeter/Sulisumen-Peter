const CONTROL_CHARS_SINGLE_LINE_RE = /[\u0000-\u001F\u007F]+/g;
const CONTROL_CHARS_MULTI_LINE_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]+/g;

export const MAX_CONTACT_NAME_LENGTH = 100;
export const MAX_CONTACT_EMAIL_LENGTH = 254;
export const MAX_CONTACT_MESSAGE_LENGTH = 2000;

/**
 * Strips control characters (including CR/LF) and enforces a maximum length
 * so single-line inputs cannot break URL parameters or mail headers.
 */
export function sanitizeSingleLine(value: string, maxLength: number): string {
  return value.replace(CONTROL_CHARS_SINGLE_LINE_RE, ' ').trim().slice(0, maxLength);
}

/**
 * Normalizes line endings, removes non-printable control characters, and
 * enforces a maximum length for multi-line text inputs.
 */
export function sanitizeMultiLine(value: string, maxLength: number): string {
  return value
    .replace(/\r\n?/g, '\n')
    .replace(CONTROL_CHARS_MULTI_LINE_RE, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Allows only safe http(s), mailto, tel, or same-origin relative paths
 * (excluding protocol-relative "//" URLs) to prevent unsafe link schemes.
 */
export function safeExternalUrl(rawUrl?: string): string | undefined {
  if (!rawUrl) return undefined;
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const allowedProtocols = new Set(['https:', 'http:', 'mailto:', 'tel:']);
    if (!allowedProtocols.has(parsed.protocol)) {
      return undefined;
    }
    return parsed.href;
  } catch {
    return undefined;
  }
}

/**
 * Allows safe in-page "#section" anchors in addition to safeExternalUrl targets.
 */
export function safeAnchorHref(rawHref?: string): string | undefined {
  if (!rawHref) return undefined;
  const trimmed = rawHref.trim();
  if (/^#[A-Za-z][A-Za-z0-9_-]*$/.test(trimmed)) {
    return trimmed;
  }
  return safeExternalUrl(trimmed);
}
