import { ENTITY_NAMES } from "./entity-contract.js";

const immutable = new Set(["id", "created_by_id", "created_by", "created_date", "updated_date"]);
const column = (key) => {
  if (!/^[a-z][a-z0-9_]*$/.test(key)) throw new TypeError("Invalid column: " + key);
  return key;
};
function payload(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new TypeError("Expected a record");
  for (const key of Object.keys(input)) {
    column(key);
    if (immutable.has(key)) throw new TypeError("Read-only field: " + key);
  }
  return input;
}
function recordId(id) {
  if (typeof id !== "string" || !id.trim()) throw new TypeError("Record ID required");
  return id;
}
function scalar(value) {
  if (value === null || typeof value === "string" || typeof value === "boolean" ||
      (typeof value === "number" && Number.isFinite(value))) return value;
  throw new TypeError("Unsupported filter value");
}
function applyFilters(builder, query) {
  for (const [key, value] of Object.entries(query)) {
    column(key);
    if (value && typeof value === "object") {
      const entries = Object.entries(value);
      if (entries.length !== 1) throw new TypeError("Unsupported filter for " + key);
      const [op, operand] = entries[0];
      const methods = { $gt: "gt", $gte: "gte", $lt: "lt", $lte: "lte", $ne: "neq" };
      if (op === "$in") {
        if (!Array.isArray(operand) || !operand.length) throw new TypeError("Expected nonempty $in");
        builder = builder.in(key, operand.map(scalar));
      } else if (op === "$ne" && operand === null) {
        builder = builder.not(key, "is", null);
      } else if (op === "$ne" && typeof operand === "boolean") {
        // IS NOT TRUE / FALSE includes unset values, matching optional flags.
        builder = builder.not(key, "is", operand);
      } else if (Object.hasOwn(methods, op)) {
        if (operand === null) throw new TypeError("Invalid null comparison");
        builder = builder[methods[op]](key, scalar(operand));
      } else throw new TypeError("Unsupported filter operator: " + op);
    } else {
      builder = value === null ? builder.is(key, null) : builder.eq(key, scalar(value));
    }
  }
  return builder;
}
async function result(builder) {
  const { data, error } = await builder;
  if (error) throw new Error(error.message || "Database operation failed", { cause: error });
  return data;
}

// Pass a Supabase client authenticated as the current user, never a service-role
// client. Database RLS is mandatory; this adapter is not an authorization layer.
// This provider is deliberately not selected by the live application yet.
export function createSupabaseEntities(client) {
  if (typeof client?.from !== "function") throw new TypeError("Supabase client required");
  return Object.freeze(Object.fromEntries(Object.entries(ENTITY_NAMES).map(([name, table]) => [name, {
    async filter(query = {}, options = {}) {
      for (const key of Object.keys(options)) {
        if (!["sort", "limit", "skip"].includes(key)) throw new TypeError("Unsupported query option: " + key);
      }
      const { sort = "-created_date", limit = 100, skip = 0 } = options;
      if (!Number.isInteger(limit) || limit < 1 || limit > 1000 ||
          !Number.isInteger(skip) || skip < 0) throw new RangeError("Invalid pagination");
      const descending = sort.startsWith("-");
      let q = applyFilters(client.from(table).select("*"), query);
      q = q.order(column(descending ? sort.slice(1) : sort), { ascending: !descending })
        .order("id", { ascending: true }).range(skip, skip + limit - 1);
      return (await result(q)) ?? [];
    },
    get: (id) => result(client.from(table).select("*").eq("id", recordId(id)).maybeSingle()),
    create: (record) => result(client.from(table).insert(payload(record)).select("*").single()),
    update: (id, patch) => result(client.from(table).update(payload(patch)).eq("id", recordId(id)).select("*").single()),
    delete: (id) => result(client.from(table).delete().eq("id", recordId(id)).select("id").single()),
    bulkCreate: (records) => {
      if (!Array.isArray(records)) throw new TypeError("Expected records");
      if (!records.length) return Promise.resolve([]);
      return result(client.from(table).insert(records.map(payload)).select("*"));
    },
  }]))); 
}
