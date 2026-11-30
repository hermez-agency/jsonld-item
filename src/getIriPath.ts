/**
 * Reduces an IRI to its bare path: no fragment, no query string, no origin
 * (`https://h/api/articles/42/?x=1#f` becomes `/api/articles/42`) and no
 * trailing slash.
 */
export function getIriPath(iri: string): string {
  return iri
    .replace(/[?#].*$/s, "")
    .replace(/^[a-z][a-z\d+.-]*:\/\/[^/]*/i, "")
    .replace(/\/+$/, "")
}
