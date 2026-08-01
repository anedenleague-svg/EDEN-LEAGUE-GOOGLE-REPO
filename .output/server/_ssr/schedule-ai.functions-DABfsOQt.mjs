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
function extractJson(content) {
  const tryParse = (s) => {
    try {
      return JSON.parse(s);
    } catch {
      return null;
    }
  };
  const objStart = content.indexOf("{");
  const arrStart = content.indexOf("[");
  const whole = tryParse(content.trim());
  if (whole) return whole;
  if (arrStart !== -1) {
    const end = content.lastIndexOf("]");
    if (end > arrStart) {
      const r = tryParse(content.slice(arrStart, end + 1));
      if (r) return r;
    }
  }
  if (objStart !== -1) {
    const end = content.lastIndexOf("}");
    if (end > objStart) {
      const r = tryParse(content.slice(objStart, end + 1));
      if (r) return r;
    }
  }
  return null;
}
async function callGateway(system, user, temperature) {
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
    temperature,
    structured: true,
    timeoutMs: 45e3
  });
  return content;
}
const GEN_SYSTEM = `You are the Eden League's fixture computer. You build a valid, balanced soccer schedule and output it as strict JSON.

HARD CONSTRAINTS (never violate):
- Every listed week must contain EXACTLY the required number of matches.
- In each week, every club plays EXACTLY ONCE (no club appears twice in the same week, no club sits out).
- Home and away in a match must be two different clubs.
- Honour every SPECIAL REQUEST: if a requested matchup has a week, place it in that week; if it has no week, place it in any week. Never drop a special request.
- Avoid scheduling the same pairing twice across the whole set of weeks unless a special request forces it.

OUTPUT FORMAT (critical):
- Output ONLY a JSON array, nothing else. Each element: {"week": <number>, "home": "<club>", "away": "<club>"}.
- Use club names EXACTLY as given. No markdown, no prose, no trailing commentary.`;
const FIX_SYSTEM = `You are the Eden League's fixture fixer. You receive ONE week of a schedule that currently has a conflict (a club playing twice, a club missing, or the wrong number of matches). You repair it with the MINIMUM possible changes.

HARD CONSTRAINTS:
- The fixed week must contain EXACTLY the required number of matches, with every club playing EXACTLY ONCE.
- Change as FEW games as possible. If swapping a single pairing resolves the conflict, change only that one. Preserve every already-valid game untouched.
- Home/away must be two different clubs.

OUTPUT FORMAT (critical):
- Output ONLY a JSON array of the corrected week's matches: [{"home": "<club>", "away": "<club>"}, ...]. No prose, no markdown.`;
const generateSchedule_createServerFn_handler = createServerRpc({
  id: "702a372961bef6d72bf3edb56b60d635bd2b9fdace1764fe5e55d1347ac996e1",
  name: "generateSchedule",
  filename: "src/lib/schedule-ai.functions.ts"
}, (opts) => generateSchedule.__executeServer(opts));
const generateSchedule = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || !Array.isArray(data.teams) || data.teams.length === 0) throw new Error("Missing teams");
  if (!Array.isArray(data.weeks) || data.weeks.length === 0) throw new Error("Missing weeks");
  return data;
}).handler(generateSchedule_createServerFn_handler, async ({
  data
}) => {
  const reqLines = data.specialRequests.length ? data.specialRequests.map((r) => `  - ${r.home} vs ${r.away}${r.week ? ` (must be in Week ${r.week})` : " (any week)"}`).join("\n") : "  - (none)";
  const goal = data.phase === "finalfour" ? `This is the FINAL FOUR (Weeks ${data.weeks.join(", ")}). Make the matchups as DRAMATIC and high-stakes as possible using the standings/form data: pit the best against the best and the worst against the worst. Do NOT worry about fairness or equal difficulty — reward the table.` : `This is the REGULAR SEASON (Weeks ${data.weeks.join(", ")}). Build an exciting but as-fair-as-possible schedule using the squad-strength and last-season data: spread tough and easy opponents so no club gets a wildly harder run than the rest. Perfect equality is impossible — just keep it reasonably balanced and entertaining.`;
  const user = [`CLUBS (${data.teams.length}): ${data.teams.join(", ")}`, `WEEKS: ${data.weeks.join(", ")} · MATCHES PER WEEK: ${data.perWeek}`, ``, goal, ``, `SPECIAL REQUESTS (must all be honoured):`, reqLines, ``, `DATA:`, data.brief, ``, `Return the full schedule as a JSON array now.`].join("\n");
  const content = await callGateway(GEN_SYSTEM, user, 0.7);
  const parsed = extractJson(content);
  const list = Array.isArray(parsed) ? parsed : parsed?.fixtures;
  if (!Array.isArray(list)) throw new Error("AI returned an unreadable schedule");
  const teamSet = new Set(data.teams);
  const fixtures = list.filter((f) => f && typeof f.week === "number" && teamSet.has(f.home) && teamSet.has(f.away) && f.home !== f.away).map((f) => ({
    week: f.week,
    home: f.home,
    away: f.away
  }));
  if (fixtures.length === 0) throw new Error("AI returned no valid fixtures");
  return {
    fixtures
  };
});
const fixScheduleWeek_createServerFn_handler = createServerRpc({
  id: "f2acd319ac5a365561824baf2f66bef2f48d0e6ff97bab8e5aa32bd1a712bad2",
  name: "fixScheduleWeek",
  filename: "src/lib/schedule-ai.functions.ts"
}, (opts) => fixScheduleWeek.__executeServer(opts));
const fixScheduleWeek = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || !Array.isArray(data.teams) || data.teams.length === 0) throw new Error("Missing teams");
  if (!Array.isArray(data.current)) throw new Error("Missing current week");
  return data;
}).handler(fixScheduleWeek_createServerFn_handler, async ({
  data
}) => {
  const cur = data.current.length ? data.current.map((m) => `  - ${m.home} vs ${m.away}`).join("\n") : "  - (empty)";
  const user = [`WEEK ${data.week} needs EXACTLY ${data.perWeek} matches, with each of these ${data.teams.length} clubs playing once:`, `  ${data.teams.join(", ")}`, ``, `CURRENT (conflicted) WEEK ${data.week}:`, cur, ``, `Repair it with the fewest possible changes and return ONLY the corrected JSON array.`].join("\n");
  const content = await callGateway(FIX_SYSTEM, user, 0.2);
  const parsed = extractJson(content);
  const list = Array.isArray(parsed) ? parsed : parsed?.fixtures;
  if (!Array.isArray(list)) throw new Error("AI returned an unreadable week");
  const teamSet = new Set(data.teams);
  const fixtures = list.filter((m) => m && teamSet.has(m.home) && teamSet.has(m.away) && m.home !== m.away).map((m) => ({
    home: m.home,
    away: m.away
  }));
  if (fixtures.length === 0) throw new Error("AI returned no valid matches");
  return {
    fixtures
  };
});
export {
  fixScheduleWeek_createServerFn_handler,
  generateSchedule_createServerFn_handler
};
