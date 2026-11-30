import { JsonLdIri } from "@/jsonLDItem"
import { getIriPath } from "@/getIriPath"

export function getIdFromIri(id: JsonLdIri | string): string {
  const parts = getIriPath(id).split("/")
  return parts[parts.length - 1] as string
}
