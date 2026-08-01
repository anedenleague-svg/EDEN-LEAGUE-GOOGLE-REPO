import { c as createServerRpc, p as providerCooldownRemaining, a as providerHasKey } from "./ai-provider-status.server-DmgYT9WH.mjs";
import { a as createServerFn } from "./server-BtcZ9tCW.mjs";

import "../_libs/seroval.mjs";
import "../_libs/react.mjs";

import "../_libs/h3-v2.mjs";
import "../_libs/unenv.mjs";




import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";




import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";

import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
const PROVIDERS = [{
  name: "lovable",
  label: "Lovable AI (Gemini 3 Flash)",
  model: "google/gemini-3-flash-preview"
}, {
  name: "gemini",
  label: "Google Gemini (2.5 Flash)",
  model: "gemini-2.5-flash"
}, {
  name: "openrouter",
  label: "OpenRouter (Gemini 2.5 Flash)",
  model: "google/gemini-2.5-flash"
}, {
  name: "groq",
  label: "Groq (Llama 3.3 70B)",
  model: "llama-3.3-70b-versatile"
}, {
  name: "mistral",
  label: "Mistral (Small Latest)",
  model: "mistral-small-latest"
}];
const getAiProviderStatus_createServerFn_handler = createServerRpc({
  id: "af3d242c2e923d2f250422118d02b3fd38f3df2b24f0fdc4191b113ef32e37c6",
  name: "getAiProviderStatus",
  filename: "src/lib/ai-status.functions.ts"
}, (opts) => getAiProviderStatus.__executeServer(opts));
const getAiProviderStatus = createServerFn({
  method: "GET"
}).handler(getAiProviderStatus_createServerFn_handler, async () => {
  const out = PROVIDERS.map((p) => {
    const cd = providerCooldownRemaining(p.name);
    return {
      name: p.name,
      label: p.label,
      model: p.model,
      hasKey: providerHasKey(p.name),
      cooldownMs: cd ? Math.max(0, cd.until - Date.now()) : 0,
      reason: cd?.reason ?? null,
      note: cd?.note
    };
  });
  return {
    providers: out
  };
});
export {
  getAiProviderStatus_createServerFn_handler
};
