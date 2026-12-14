# jsonld-item

## 0.2.0

### Minor Changes

- c5b4d17: `getItems` and `JsonLdCollection<T>` now accept both collection formats:
  `hydra:member` (API Platform 3) and `member` (API Platform 4).
- eadfb28: Add the pagination helpers `getTotalItems`, `getNextPageIri`,
  `getPreviousPageIri`, `hasNextPage` and `hasPreviousPage`, and the optional
  `view` / `hydra:view` field on `JsonLdCollection`.

### Patch Changes

- 4efe335: Fixed: `getIdFromIri` and `getLdTypeFromUri` now ignore trailing slashes, query
  strings and fragments, and give the same result for an absolute IRI as for its
  relative form.
- 87b7991: Security: `isApiIri` now rejects IRIs that start with the prefix but resolve
  elsewhere: protocol-relative IRIs (`//evil.com/api/x`), backslashes, control
  characters, `.` and `..` segments (`/api/../admin`, including their
  percent-encoded forms) and any scheme other than `http:` and `https:`
  (`javascript:`, `data:`…). The prefix is still compared literally.

## 0.1.1

### Patch Changes

- 3946dd7: Package metadata now points to Hermez: author, repository, bugs and homepage
  move to github.com/hermez-agency/jsonld-item.
