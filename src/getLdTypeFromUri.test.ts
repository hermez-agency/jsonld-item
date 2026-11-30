import { getLdTypeFromUri } from "@/getLdTypeFromUri"
import { expect, test } from "vitest"

const good = [
  "/api/a/1ef70d90-7bab-6976-928f-e1fa89cd64d9",
  "/api/b/1eefe610-2800-6852-884e-032dd891dde6",
  "/front/c/a/1eefe610-2800-6852-884e-032dd891dde6",
]

// Test cases for `extractJsonLdType`
test("Extract JsonLdType", () => {
  expect(getLdTypeFromUri(good[0])).toBe("/api/a")
  expect(getLdTypeFromUri(good[1])).toBe("/api/b")
  expect(getLdTypeFromUri(good[2])).toBe("/front/c/a")
})

test.each([
  ["/api/articles/42/", "/api/articles"],
  ["/api/articles/42?x=1", "/api/articles"],
  ["/api/articles/42#frag", "/api/articles"],
  ["/api/articles/42/?x=1#frag", "/api/articles"],
  ["https://h/api/articles/42", "/api/articles"],
  ["https://h:8080/api/articles/42/?x=1#f", "/api/articles"],
])("getLdTypeFromUri(%s) -> %s", (input, expected) => {
  expect(getLdTypeFromUri(input)).toBe(expected)
})
