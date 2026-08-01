import { c as createClient } from "../_libs/supabase__supabase-js.mjs";
import { c as createMiddleware } from "./server-BtcZ9tCW.mjs";
class MockSupabaseQuery {
  table;
  filters = {};
  neqFilters = {};
  isDelete = false;
  isUpsert = false;
  isInsert = false;
  insertData = null;
  constructor(table) {
    this.table = table;
  }
  select(fields) {
    return this;
  }
  order(col, options) {
    return this;
  }
  limit(n) {
    return this;
  }
  neq(field, val) {
    this.neqFilters[field] = val;
    return this;
  }
  eq(field, val) {
    this.filters[field] = val;
    return this;
  }
  upsert(obj) {
    this.isUpsert = true;
    this.insertData = obj;
    return this;
  }
  insert(arr) {
    this.isInsert = true;
    this.insertData = arr;
    return this;
  }
  delete() {
    this.isDelete = true;
    return this;
  }
  maybeSingle() {
    return this.executeSingle();
  }
  executeSingle() {
    return this.execute().then((res) => {
      const data = res.data;
      return {
        data: data ? Array.isArray(data) ? data[0] : data : null,
        error: null
      };
    });
  }
  execute() {
    const localStorageGet = (key) => {
      try {
        return typeof window !== "undefined" ? localStorage.getItem(key) : null;
      } catch {
        return null;
      }
    };
    const localStorageSet = (key, val) => {
      try {
        if (typeof window !== "undefined") localStorage.setItem(key, val);
      } catch {
      }
    };
    if (this.table === "manager_messages") {
      let items = [];
      try {
        const stored = localStorageGet("mock-supabase-messages");
        items = stored ? JSON.parse(stored) : [];
      } catch {
      }
      if (this.isDelete) {
        items = items.filter((x) => {
          let matchesEq = true;
          for (const [k, v] of Object.entries(this.filters)) {
            if (x[k] !== v) matchesEq = false;
          }
          let matchesNeq = true;
          for (const [k, v] of Object.entries(this.neqFilters)) {
            if (x[k] === v) matchesNeq = false;
          }
          const shouldDelete = (Object.keys(this.filters).length > 0 ? matchesEq : true) && (Object.keys(this.neqFilters).length > 0 ? matchesNeq : true);
          return !shouldDelete;
        });
        localStorageSet("mock-supabase-messages", JSON.stringify(items));
        return Promise.resolve({ data: null, error: null });
      }
      if (this.isInsert) {
        const arr = Array.isArray(this.insertData) ? this.insertData : [this.insertData];
        const inserted = arr.map((item) => ({
          id: Math.random().toString(36).substring(7),
          created_at: (/* @__PURE__ */ new Date()).toISOString(),
          ...item
        }));
        items.push(...inserted);
        localStorageSet("mock-supabase-messages", JSON.stringify(items));
        return Promise.resolve({ data: inserted, error: null });
      }
      let filtered = items;
      for (const [k, v] of Object.entries(this.filters)) {
        filtered = filtered.filter((x) => x[k] === v);
      }
      for (const [k, v] of Object.entries(this.neqFilters)) {
        filtered = filtered.filter((x) => x[k] !== v);
      }
      return Promise.resolve({ data: filtered, error: null });
    }
    if (this.table === "league_state") {
      if (this.isUpsert) {
        try {
          localStorageSet("mock-supabase-league-state", JSON.stringify(this.insertData));
        } catch {
        }
        return Promise.resolve({ data: this.insertData, error: null });
      }
      let stateData = null;
      try {
        const stored = localStorageGet("mock-supabase-league-state");
        stateData = stored ? JSON.parse(stored) : null;
      } catch {
      }
      return Promise.resolve({ data: stateData, error: null });
    }
    return Promise.resolve({ data: null, error: null });
  }
  then(onfulfilled, onrejected) {
    return this.execute().then(onfulfilled, onrejected);
  }
}
function createSupabaseClient() {
  const SUPABASE_URL = "https://fpfxbjwmjkhyhxxxfxcx.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_ekKx3EfagJYv7GwMdQUA-w_R2MnJEtF";
  const realClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
      storage: typeof window !== "undefined" ? localStorage : void 0,
      persistSession: true,
      autoRefreshToken: true
    }
  });
  return {
    ...realClient,
    auth: realClient.auth,
    channel: realClient.channel,
    removeChannel: realClient.removeChannel,
    from: (table) => {
      const realQuery = realClient.from(table);
      const mockQuery = new MockSupabaseQuery(table);
      function wrap(realVal) {
        if (!realVal || typeof realVal !== "object") {
          return realVal;
        }
        return new Proxy(realVal, {
          get(target, prop, receiver) {
            if (prop === "then") {
              return (onfulfilled, onrejected) => {
                return target.then(
                  (res) => {
                    if (res && res.error) {
                      console.warn(
                        `[Supabase] Real query error on ${table}. Falling back to localStorage.`,
                        res.error.message
                      );
                      return mockQuery.execute().then(onfulfilled, onrejected);
                    }
                    if (table === "manager_messages" && res && Array.isArray(res.data) && res.data.length === 0) {
                      return mockQuery.execute().then((mockRes) => {
                        if (mockRes.data && mockRes.data.length > 0) {
                          return onfulfilled ? onfulfilled(mockRes) : mockRes;
                        }
                        return onfulfilled ? onfulfilled(res) : res;
                      });
                    }
                    return onfulfilled ? onfulfilled(res) : res;
                  },
                  (err) => {
                    console.warn(
                      `[Supabase] Real query exception on ${table}. Falling back to localStorage.`,
                      err
                    );
                    return mockQuery.execute().then(onfulfilled, onrejected);
                  }
                );
              };
            }
            if (prop === "maybeSingle") {
              return () => {
                return target.maybeSingle().then(
                  (res) => {
                    if (res && res.error) {
                      console.warn(
                        `[Supabase] Real query error on ${table} (maybeSingle). Falling back.`,
                        res.error.message
                      );
                      return mockQuery.executeSingle();
                    }
                    return res;
                  },
                  (err) => {
                    console.warn(
                      `[Supabase] Real query exception on ${table} (maybeSingle). Falling back.`,
                      err
                    );
                    return mockQuery.executeSingle();
                  }
                );
              };
            }
            const value = Reflect.get(target, prop, receiver);
            if (typeof value === "function") {
              return (...args) => {
                if (typeof mockQuery[prop] === "function") {
                  mockQuery[prop](...args);
                }
                const result = value.apply(target, args);
                return wrap(result);
              };
            }
            return value;
          }
        });
      }
      return wrap(realQuery);
    }
  };
}
let _supabase;
const supabase = new Proxy({}, {
  get(_, prop, receiver) {
    if (!_supabase) _supabase = createSupabaseClient();
    return Reflect.get(_supabase, prop, receiver);
  }
});
const AI_PROVIDER_STORAGE_KEY = "eden_ai_provider";
const attachAiProvider = createMiddleware({ type: "function" }).client(async ({ next }) => {
  let name = "";
  try {
    if (typeof window !== "undefined") {
      name = (window.localStorage.getItem(AI_PROVIDER_STORAGE_KEY) ?? "").trim();
    }
  } catch {
  }
  return next({
    headers: name && name !== "auto" ? { "X-AI-Provider": name } : {}
  });
});
export {
  AI_PROVIDER_STORAGE_KEY as A,
  attachAiProvider as a,
  supabase as s
};
