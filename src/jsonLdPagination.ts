import { JsonLdCollection, JsonLdCollectionView } from "@/jsonLdCollection"

type PageLink = "next" | "previous"

function getView(
  collection: JsonLdCollection<any>
): JsonLdCollectionView | undefined {
  const source = collection as unknown as Record<string, any> | undefined
  return source?.view ?? source?.["hydra:view"]
}

function getPageIri(
  collection: JsonLdCollection<any>,
  link: PageLink
): string | undefined {
  const view = getView(collection)
  return view?.[link] ?? view?.[`hydra:${link}`]
}

/**
 * Total number of items of a collection, whether it uses `totalItems` or
 * `hydra:totalItems`. `undefined` when the collection does not expose it.
 */
export function getTotalItems(
  collection: JsonLdCollection<any>
): number | undefined {
  const source = collection as unknown as Record<string, any> | undefined
  return source?.totalItems ?? source?.["hydra:totalItems"]
}

/**
 * IRI of the next page (`view.next`), or `undefined` on the last page or
 * when the collection is not paginated.
 */
export function getNextPageIri(
  collection: JsonLdCollection<any>
): string | undefined {
  return getPageIri(collection, "next")
}

/**
 * IRI of the previous page (`view.previous`), or `undefined` on the first page
 * or when the collection is not paginated.
 */
export function getPreviousPageIri(
  collection: JsonLdCollection<any>
): string | undefined {
  return getPageIri(collection, "previous")
}

export function hasNextPage(collection: JsonLdCollection<any>): boolean {
  return getNextPageIri(collection) !== undefined
}

export function hasPreviousPage(collection: JsonLdCollection<any>): boolean {
  return getPreviousPageIri(collection) !== undefined
}
