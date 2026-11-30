import { describe, expect, it } from "vitest"
import { JsonLdCollection } from "@/jsonLdCollection"
import {
  getNextPageIri,
  getPreviousPageIri,
  getTotalItems,
  hasNextPage,
  hasPreviousPage,
} from "@/jsonLdPagination"

const paginated: JsonLdCollection = {
  "@id": "/api/articles",
  "@type": "Collection",
  member: [],
  totalItems: 42,
  view: {
    "@id": "/api/articles?page=2",
    first: "/api/articles?page=1",
    previous: "/api/articles?page=1",
    next: "/api/articles?page=3",
    last: "/api/articles?page=5",
  },
}

const hydraPaginated: JsonLdCollection = {
  "@id": "/api/articles",
  "@type": "hydra:Collection",
  "hydra:member": [],
  "hydra:totalItems": 42,
  "hydra:view": {
    "hydra:previous": "/api/articles?page=1",
    "hydra:next": "/api/articles?page=3",
  },
}

const plain: JsonLdCollection = {
  "@id": "/api/articles",
  "@type": "Collection",
  member: [],
}

describe("pagination helpers", () => {
  it("reads the total, prefixed or not", () => {
    expect(getTotalItems(paginated)).toBe(42)
    expect(getTotalItems(hydraPaginated)).toBe(42)
    expect(getTotalItems(plain)).toBeUndefined()
  })

  it("keeps a total of 0", () => {
    expect(getTotalItems({ ...plain, totalItems: 0 })).toBe(0)
  })

  it("reads next and previous pages of a paginated collection", () => {
    expect(getNextPageIri(paginated)).toBe("/api/articles?page=3")
    expect(getPreviousPageIri(paginated)).toBe("/api/articles?page=1")
    expect(getNextPageIri(hydraPaginated)).toBe("/api/articles?page=3")
    expect(getPreviousPageIri(hydraPaginated)).toBe("/api/articles?page=1")
    expect(hasNextPage(paginated)).toBe(true)
    expect(hasPreviousPage(paginated)).toBe(true)
  })

  it("returns undefined / false for a collection without view", () => {
    expect(getNextPageIri(plain)).toBeUndefined()
    expect(getPreviousPageIri(plain)).toBeUndefined()
    expect(hasNextPage(plain)).toBe(false)
    expect(hasPreviousPage(plain)).toBe(false)
  })

  it("returns false on the last page", () => {
    const last: JsonLdCollection = {
      ...plain,
      view: { previous: "/api/articles?page=4" },
    }
    expect(hasNextPage(last)).toBe(false)
    expect(hasPreviousPage(last)).toBe(true)
  })
})
