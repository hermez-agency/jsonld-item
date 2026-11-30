import createUniqId from "@/createUniqId"
import isApiIri from "./isApiIri"
import { describe, expect, it, test } from "vitest"

const good = [
  "/api/name/1ef70d90-7bab-6976-928f-e1fa89cd64d9",
  "/api/name/1eefe610-2800-6852-884e-032dd891dde6",
]

const bad = ["a/b/C", "api/name/test"]

test("Test Create Id", () => {
  const id = createUniqId()
  expect(typeof id).toBe("string")
  expect(id).toBeTruthy()
})

describe("Test if is API URI", () => {
  it("Is Api URI", () => {
    good.forEach((e) => {
      expect(isApiIri(e)).toBeTruthy()
    })
  })

  it("Is not api Uri", () => {
    bad.forEach((e) => {
      expect(isApiIri(e)).toBeFalsy()
    })
  })
})

describe("isApiIri with a custom prefix", () => {
  it("accepts a different route prefix", () => {
    expect(isApiIri("/v2/articles/42", "/v2/")).toBeTruthy()
    expect(isApiIri("/api/articles/42", "/v2/")).toBeFalsy()
  })
})

describe("isApiIri security", () => {
  it("rejects protocol-relative IRIs", () => {
    expect(isApiIri("//evil.com/api/x")).toBeFalsy()
    expect(isApiIri("//evil.com/api/x", "/")).toBeFalsy()
    expect(isApiIri("//api/x", "/")).toBeFalsy()
  })

  it("rejects backslashes and control characters", () => {
    expect(isApiIri("/\\evil.com/api/x", "/")).toBeFalsy()
    expect(isApiIri("/api/x\\..\\admin")).toBeFalsy()
    expect(isApiIri("/\t/evil.com/api/x", "/")).toBeFalsy()
    expect(isApiIri("/api/x\n")).toBeFalsy()
    expect(isApiIri("/api/x\u0000")).toBeFalsy()
  })

  it("rejects dot segments", () => {
    expect(isApiIri("/api/../admin")).toBeFalsy()
    expect(isApiIri("/api/articles/..")).toBeFalsy()
    expect(isApiIri("/api/./articles/42")).toBeFalsy()
    expect(isApiIri("/api/%2e%2e/admin")).toBeFalsy()
    expect(isApiIri("/api/.%2E/admin")).toBeFalsy()
    expect(isApiIri("/api/%2e%2e%2fadmin")).toBeFalsy()
    expect(isApiIri("/api/..%5cadmin")).toBeFalsy()
  })

  it("keeps dots that are not whole segments", () => {
    expect(isApiIri("/api/files/report..pdf")).toBeTruthy()
    expect(isApiIri("/api/files/.env")).toBeTruthy()
    expect(isApiIri("/api/files/...")).toBeTruthy()
    expect(isApiIri("/api/articles?redirect=../admin")).toBeTruthy()
    expect(isApiIri("/api/articles#../admin")).toBeTruthy()
  })

  it("rejects schemes other than http and https", () => {
    expect(isApiIri("javascript:alert(1)//api/")).toBeFalsy()
    expect(isApiIri("javascript:/api/x", "javascript:/api/")).toBeFalsy()
    expect(isApiIri("JavaScript:/api/x", "JavaScript:")).toBeFalsy()
    expect(isApiIri("data:text/html,/api/", "data:")).toBeFalsy()
    expect(isApiIri("vbscript:/api/x", "vbscript:")).toBeFalsy()
  })

  it("still accepts an absolute http(s) prefix", () => {
    expect(
      isApiIri("https://example.com/api/x", "https://example.com/api/")
    ).toBeTruthy()
    expect(
      isApiIri("https://example.com/api/../admin", "https://example.com/api/")
    ).toBeFalsy()
  })

  it("treats a custom prefix literally", () => {
    expect(isApiIri("/api.v2/articles/42", "/api.v2/")).toBeTruthy()
    expect(isApiIri("/apixv2/articles/42", "/api.v2/")).toBeFalsy()
    expect(isApiIri("/(v1)+/articles", "/(v1)+/")).toBeTruthy()
    expect(isApiIri("/v1/articles", "/(v1)+/")).toBeFalsy()
    expect(isApiIri("/api/*/x", "/api/*/")).toBeTruthy()
    expect(isApiIri("/api/articles/x", "/api/*/")).toBeFalsy()
    expect(isApiIri("/$api^/x", "/$api^/")).toBeTruthy()
    expect(isApiIri("/api/x", "/$api^/")).toBeFalsy()
  })
})
