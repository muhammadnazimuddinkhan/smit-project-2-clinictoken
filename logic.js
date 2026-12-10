// Clinic token logic - Task 1: R1 only

function createClinic({ limit = 20, tokens = [] } = {}) {
  let nextToken = 1;
  const tokenMap = new Map();

  // Restore token state from saved tokens
  for (const t of tokens) {
    tokenMap.set(t.token, {
      token: t.token,
      name: t.name,
      phone: t.phone,
      status: t.status,
    });
    if (t.status !== "cancelled" && t.status !== "called") {
      nextToken = Math.max(nextToken, t.token + 1);
    }
  }

  return {
    book({ name, phone }) {
      // R1: need name and phone
      if (!name || !phone) {
        return { ok: false, error: "Name and phone required" };
      }

      // R2: one phone cannot have two waiting tokens
      for (const [, t] of tokenMap) {
        if (t.phone === phone && t.status === "waiting") {
          return { ok: false, error: "Phone already has a waiting token" };
        }
      }

      // R3: daily limit - only counting waiting + called, not cancelled
      let activeCount = 0;
      for (const [, t] of tokenMap) {
        if (t.status === "waiting" || t.status === "called") {
          activeCount++;
        }
      }
      if (activeCount >= limit) {
        return { ok: false, error: "Daily limit reached" };
      }

      const token = nextToken++;
      tokenMap.set(token, {
        token,
        name,
        phone,
        status: "waiting",
      });
      return { ok: true, token };
    },

    cancel(token) {
      const t = tokenMap.get(token);
      if (!t) return { ok: false, error: "Token not found" };
      if (t.status !== "waiting") {
        return { ok: false, error: "Only waiting tokens can be cancelled" };
      }
      t.status = "cancelled";
      return { ok: true };
    },

    callNext() {
      // R5: pick lowest waiting token
      const waiting = [];
      for (const [tok, t] of tokenMap) {
        if (t.status === "waiting") {
          waiting.push([tok, t]);
        }
      }
      if (waiting.length === 0) {
        return { ok: false, error: "Nobody waiting" };
      }
      // sort by token number, pick lowest
      waiting.sort((a, b) => a[0] - b[0]);
      const [tok, t] = waiting[0];
      t.status = "called";
      return { ok: true, token: tok };
    },

    getTokens() {
      return Array.from(tokenMap.values());
    },
  };
}

module.exports = { createClinic };