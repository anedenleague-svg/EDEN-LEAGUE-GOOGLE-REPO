import { c as createServerRpc } from "./ai-provider-status.server-DmgYT9WH.mjs";
import { a as createServerFn } from "./server-BtcZ9tCW.mjs";
import { c as chatCompletion } from "./ai-fallback.server-Xe8j6E1H.mjs";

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
function extractJsonArray(content) {
  const start = content.indexOf("[");
  const end = content.lastIndexOf("]");
  if (start === -1 || end === -1 || end < start) return null;
  try {
    const parsed = JSON.parse(content.slice(start, end + 1));
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}
async function callGateway(system, user) {
  const {
    content
  } = await chatCompletion({
    messages: [{
      role: "system",
      content: system
    }, {
      role: "user",
      content: user
    }],
    temperature: 0.95,
    structured: true
  });
  return content;
}
const TRADE_RULES = `
Eden League is a fictional 24-team 9v9 soccer league. You are the league's trade market engine. Using ONLY the DATA block, propose a set of realistic, mutually-beneficial one-for-one player trades between clubs.

ABSOLUTE RULES:
- Use ONLY clubs and players that appear in the DATA. Never invent players, ratings, values, or clubs.
- Each proposal swaps exactly ONE player from club A for ONE player from club B, optionally with cash to bridge a value gap.
- Cash is in $M and must be affordable from the paying club's transfer budget. The richer-value side receives cash; if values are equal, cash is 0.
- A deal must make sense for BOTH clubs: address a positional need, upgrade a weak spot, cash in on a surplus, or get fair value. Avoid lopsided robberies.
- Never propose a deal that would leave a club unable to field a team or that pushes a club over the salary cap (salaries travel with the player).
- Draw on the FULL league picture: relative team strength, positional depth, ages, contract situations, and budgets.

OUTPUT FORMAT:
- Respond with ONLY a JSON array of proposal objects, no prose, no markdown:
[{"teamA":"<club>","teamB":"<club>","aSends":"<player on teamA>","bSends":"<player on teamB>","cashAReceives":<number>,"cashBReceives":<number>}]
- cashAReceives is $M teamB pays teamA; cashBReceives is $M teamA pays teamB. At most one is greater than 0.
`;
const TRADE_RULES_PICKS = `
Eden League is a fictional 24-team 9v9 soccer league in its OFFSEASON DRAFT. You are the league's trade market engine. Using ONLY the DATA block, propose a small set of the very best, most realistic trades between clubs. Quality over quantity — only surface genuinely smart, mutually-beneficial deals. If nothing good exists, return an empty array.

ABSOLUTE RULES:
- Use ONLY clubs, players, and draft picks that appear in the DATA. Never invent anything.
- Each proposal is between exactly TWO clubs. Each side may send a player and/or one or more draft picks, optionally with cash. A side may send only picks (then its player field is "").
- Draft picks are listed per club as labels like "S2 R1 (Socks)". Use those EXACT labels. A club can only trade picks it currently owns.
- Cash is in $M and must be affordable from the paying club's transfer budget.
- Deals must make sense for BOTH clubs (fill a need, acquire draft capital, cash in on surplus, get fair value). Avoid lopsided robberies and roster-breaking deals (never leave a club unable to field a team or over the salary cap).
- Draft picks are especially valuable to budget-strapped clubs (rookies sign cheap $2M/2yr deals).

OUTPUT FORMAT:
- Respond with ONLY a JSON array (possibly empty), no prose, no markdown:
[{"teamA":"<club>","teamB":"<club>","aSends":"<player on teamA or empty>","bSends":"<player on teamB or empty>","aPicks":["<pick label>"],"bPicks":["<pick label>"],"cashAReceives":<number>,"cashBReceives":<number>}]
- aPicks/bPicks may be empty arrays. cashAReceives is $M teamB pays teamA; cashBReceives is $M teamA pays teamB. At most one cash value is greater than 0.
`;
const generateAiTradeProposals_createServerFn_handler = createServerRpc({
  id: "ed123fee9f56f3b80eb47df88bdb4776ef48c07f1d3f3080168e3b63883e79b9",
  name: "generateAiTradeProposals",
  filename: "src/lib/trade-ai.functions.ts"
}, (opts) => generateAiTradeProposals.__executeServer(opts));
const generateAiTradeProposals = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || typeof data.brief !== "string" || data.brief.trim().length === 0) {
    throw new Error("Missing trade market brief");
  }
  return data;
}).handler(generateAiTradeProposals_createServerFn_handler, async ({
  data
}) => {
  const count = Math.min(Math.max(data.count ?? 12, 4), 25);
  const rules = data.allowPicks ? TRADE_RULES_PICKS : TRADE_RULES;
  const user = [`DATA (the only facts you may use):`, ``, data.brief, ``, `Propose up to ${count} of the best, most realistic trades right now. JSON array only.`].join("\n");
  const content = await callGateway(rules, user);
  const raw = extractJsonArray(content) ?? [];
  const asLabels = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.trim().length > 0) : [];
  const proposals = [];
  for (const r of raw) {
    const teamA = typeof r.teamA === "string" ? r.teamA : "";
    const teamB = typeof r.teamB === "string" ? r.teamB : "";
    const aSends = typeof r.aSends === "string" ? r.aSends : "";
    const bSends = typeof r.bSends === "string" ? r.bSends : "";
    const aPicks = asLabels(r.aPicks);
    const bPicks = asLabels(r.bPicks);
    if (!teamA || !teamB) continue;
    const hasAsset = aSends || bSends || aPicks.length || bPicks.length || Number(r.cashAReceives) > 0 || Number(r.cashBReceives) > 0;
    if (!hasAsset) continue;
    proposals.push({
      teamA,
      teamB,
      aSends,
      bSends,
      aPicks,
      bPicks,
      cashAReceives: Number(r.cashAReceives) || 0,
      cashBReceives: Number(r.cashBReceives) || 0
    });
  }
  return {
    proposals
  };
});
export {
  generateAiTradeProposals_createServerFn_handler
};
