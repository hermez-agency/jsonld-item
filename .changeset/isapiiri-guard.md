---
"jsonld-item": patch
---

Security: `isApiIri` now rejects IRIs that start with the prefix but resolve
elsewhere: protocol-relative IRIs (`//evil.com/api/x`), backslashes, control
characters, `.` and `..` segments (`/api/../admin`, including their
percent-encoded forms) and any scheme other than `http:` and `https:`
(`javascript:`, `data:`…). The prefix is still compared literally.
