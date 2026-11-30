---
"jsonld-item": patch
---

Fixed: `getIdFromIri` and `getLdTypeFromUri` now ignore trailing slashes, query
strings and fragments, and give the same result for an absolute IRI as for its
relative form.
