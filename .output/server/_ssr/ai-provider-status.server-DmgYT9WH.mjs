import process from "node:process";
import { T as TSS_SERVER_FUNCTION } from "./server-BtcZ9tCW.mjs";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const cooldowns = {};
function markProviderDown(name, reason, ms, note) {
  cooldowns[name] = { until: Date.now() + ms, reason, note };
}
function providerCooldownRemaining(name) {
  const c = cooldowns[name];
  if (!c) return null;
  if (c.until <= Date.now()) {
    delete cooldowns[name];
    return null;
  }
  return c;
}
function providerHasKey(name) {
  if (name === "gemini") {
    return !!process.env.GEMINI_API_KEY || !!process.env.GEMINI_API_KEY_2 || !!process.env.GEMINI_API_KEY_3;
  }
  const envKey = {
    lovable: "LOVABLE_API_KEY",
    openrouter: "OPENROUTER_API_KEY",
    groq: "GROQ_API_KEY",
    mistral: "MISTRAL_API_KEY"
  }[name];
  return typeof process.env[envKey] === "string" && process.env[envKey].length > 0;
}
export {
  providerHasKey as a,
  createServerRpc as c,
  markProviderDown as m,
  providerCooldownRemaining as p
};
