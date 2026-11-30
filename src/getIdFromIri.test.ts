import { describe, expect, it } from "vitest"
import { getIdFromIri } from "@/getIdFromIri"

describe("getIdFromIri (sans mocks)", () => {
  it("returns the string unchanged when it is not an API IRI", () => {
    const input = "not-an-api-iri"
    const result = getIdFromIri(input)
    expect(result).toBe(input)
  })

  it("returns the last segment after the slash for a regular API IRI", () => {
    const input = "https://api.example.com/resource/12345"
    const result = getIdFromIri(input)
    expect(result).toBe("12345")
  })

  it("fonctionne avec des IRIs relatives courantes (ex: /api/..)", () => {
    const input = "/api/workspaces/abcd-ef12-3456"
    const result = getIdFromIri(input)
    expect(result).toBe("abcd-ef12-3456")
  })

  it.each([
    ["/api/articles/42", "42"],
    ["/api/articles/42/", "42"],
    ["/api/articles/42//", "42"],
    ["/api/articles/42?x=1", "42"],
    ["/api/articles/42/?x=1", "42"],
    ["/api/articles/42#frag", "42"],
    ["/api/articles/42?x=1#frag", "42"],
    ["/api/articles/42?next=/a/b#/c/d", "42"],
    ["https://h/api/articles/42", "42"],
    ["https://h:8080/api/articles/42/?x=1#f", "42"],
    ["https://api.example.com/resource/12345/", "12345"],
    ["https://api.example.com/resource/12345?foo=bar", "12345"],
  ])("getIdFromIri(%s) -> %s", (input, expected) => {
    expect(getIdFromIri(input)).toBe(expected)
  })
})
