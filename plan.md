# plan.md: HOW we will build it

## Files
- **index.html**: page structure with token display, booking form, and controls
- **ui.js**: DOM events, button handling, showing tokens and error messages; saves/loads data from localStorage
- **logic.js**: rules only - `createClinic({limit, tokens})` returns `{book, cancel, callNext, getTokens}`; must not touch page or localStorage

## Data
- Tokens saved in localStorage under key "clinicTokens"
- Each token: `{token, name, phone, status}` where status is "waiting"|"called"|"cancelled"
- Daily limit configures from `createClinic({limit: 20})`; tokens array persists between runs
- Booked tokens increment token number; cancelled tokens removed from counting

## Functions (which rule)
- `createClinic({limit, tokens})` - initializes clinic with optional saved tokens; limit optional (default 20)
- `book({name, phone})` - returns `{ok: true, token: N}` or `{ok: false, error: "..."}`; enforces R1, R2, R3
- `cancel(token)` - returns `{ok: true}` or `{ok: false, error: "..."}`; enforces R4 (only waiting can cancel)
- `callNext()` - returns `{ok: true, token: N}` or `{ok: false, error: "..."}`; enforces R5 (lowest waiting → called)
- `getTokens()` - returns list of all tokens with their current status; enforces R7 persistence

## How we will test
- Run `tests.js` with 8 given tests (T1-T8) verifying R1-R6
- Add manual edge case tests: R2 duplicate phone, R3 limit, R4 cancel restrictions, R6 refusal messages
- Verify localStorage persistence: refresh page, data remains
- Test R7: data survives refresh, new day resets per client-brief "not included"