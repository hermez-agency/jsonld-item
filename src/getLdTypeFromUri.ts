import { JsonLdIri, JsonLdType } from "@/jsonLDItem"
import { getIriPath } from "@/getIriPath"

export function getLdTypeFromUri(uri: JsonLdIri): JsonLdType | undefined {
  // Split the path on "/" …
  const segments = getIriPath(uri).split("/")
  // … then drop the last segment (the id) and rebuild the URI
  return segments.slice(0, -1).join("/")
}
