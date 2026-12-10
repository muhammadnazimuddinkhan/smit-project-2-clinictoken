# tasks.md: small steps in order

- [x] Task 1 (R1): createClinic initializes with limit and optional tokens tokens; first book returns token 1
  - Check: `createClinic({limit: 3}).book({name: "A", phone: "1"}).token === 1`

- [x] Task 2 (R2): same phone cannot have two waiting tokens; after call/cancel can book again
  - Check: `const c = clinic(1); refused(c.book(p(1))); equal(c.getTokens().length, 1)`

- [x] Task 3 (R3): daily limit enforces; cancelled tokens don't count, called do count
  - Check: `const c = clinic(3); refused(c.book(p(4))); equal(c.getTokens().length, 3)`

- [x] Task 4 (R4): only waiting token can be cancelled; cancelled number never used again
  - Check: `c.cancel(2)` succeeds; `c.book({name: "B", phone: "0300-2"})` gets new token, not 2

- [x] Task 5 (R5): callNext picks lowest waiting token and marks it called
  - Check: `c.cancel(1); const r = c.callNext(); equal(r.token, 2); equal(statusOf(c, 2), "called")`

- [x] Task 6 (R6): refused actions show clear message; nobody waiting gives clear message
  - Check: `refused(clinic(0).callNext())`; booking when full returns error message

- [x] Task 7 (R7): data persists after page refresh via localStorage
  - Check: book token, refresh page, `getTokens()` returns same tokens with same status

- [x] Task 8 (R7+persist): ui.js saves/loads tokens from localStorage; createClinic reads saved tokens
  - Check: after refresh, createClinic({tokens: saved}) restores previous state
  - [x] Implement R8: keep token numbers unique and sequential; never reuse cancelled or otherwise previously issued numbers.