/** `scheme:` at the start of a string, as defined by RFC 3986. */
const SCHEME = /^([a-z][a-z0-9+.-]*):/i

/** Control characters, which browsers silently strip from URLs. */
// eslint-disable-next-line no-control-regex
const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/

/** Path separators, including the percent-encoded `/` and `\`. */
const SEPARATOR = /\/|%2f|%5c/i

/** `.` and `..` segments, including their percent-encoded forms. */
const DOT_SEGMENT = /^(?:\.|%2e){1,2}$/i

/**
 * Is this string an IRI served by the API?
 *
 * Distinguishes a relation pointing at the API (`/api/articles/42`) from any
 * other value: external URL, application path, data URI…
 *
 * Often used as a guard before a fetch or a navigation, so it also rejects
 * strings that start with the prefix but resolve elsewhere:
 * protocol-relative IRIs (`//evil.com/api/x`), backslashes, control
 * characters, `.` and `..` path segments (`/api/../admin`) and any scheme
 * other than `http:` or `https:` (`javascript:`, `data:`…).
 *
 * @param prefix Prefix of the API routes. Defaults to `/api/`, the
 *   API Platform convention. Compared literally, character for character.
 */
export default function isApiIri(uri: string | unknown, prefix = "/api/"): boolean {
  if (typeof uri !== "string") return false

  if (uri.startsWith("//")) return false
  if (uri.includes("\\")) return false
  if (CONTROL_CHARACTERS.test(uri)) return false

  const scheme = SCHEME.exec(uri)?.[1]?.toLowerCase()
  if (scheme !== undefined && scheme !== "http" && scheme !== "https") return false

  const path = uri.split(/[?#]/, 1)[0] as string
  if (path.split(SEPARATOR).some((segment) => DOT_SEGMENT.test(segment)))
    return false

  return uri.startsWith(prefix)
}
