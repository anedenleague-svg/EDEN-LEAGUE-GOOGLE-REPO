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
  const start = content.indexOf("{");
  const end = content.lastIndexOf("}");
  if (start === -1 || end === -1 || end < start) return null;
  try {
    return JSON.parse(content.slice(start, end + 1));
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
    temperature: 0.85,
    structured: true
  });
  return content;
}
const RATINGS_RULES = `
You generate the individual soccer attribute spread for a fictional Eden League draft prospect.

You are given the prospect's NAME, POSITION, and target OVERALL rating (a 1-10 scale, one decimal).
Produce the 15 individual attributes, each on the SAME 1-10 scale (one decimal allowed):
FIN (finishing), SHO (shooting), PAS (passing), VIS (vision), DRI (dribbling), PAC (pace/speed),
STA (stamina), DEF (defending), TAC (tackling), POS_attr (positioning), COM (composure),
WR (work rate), AGG (aggression), STR (strength), AER (aerial/heading).

RULES:
- The attributes should AVERAGE OUT roughly to the target overall, so a higher overall means generally higher numbers. Keep all values within 1.0–10.0.
- THEME the spread to the NAME and POSITION. The name is a strong flavor hint:
  • "Boulder" / "Tank" / "Wall" → boost STR, TAC, AER, DEF; cut PAC, DRI.
  • "Einstein" / "Professor" → boost COM, VIS, POS_attr, PAS; cut STR, PAC.
  • "Noodle" / "Twig" → cut STR, AER, AGG; maybe boost DRI, PAC.
  • "Rocket" / "Flash" / "Bolt" → boost PAC, STA; .
  • "Sniper" / "Gunner" → boost FIN, SHO.
  Use sensible judgement for any name; if the name has no obvious theme, give a balanced spread for the position.
- Also respect the POSITION (e.g. a GK leans on COM/POS/AER; a striker on FIN/SHO/PAC; a CB on DEF/TAC/STR/AER).
- Make the standout themed traits clearly higher than the weak ones, but keep the overall average near the target.

OUTPUT FORMAT:
- Respond with ONE JSON object with exactly these keys: FIN, SHO, PAS, VIS, DRI, PAC, STA, DEF, TAC, POS_attr, COM, WR, AGG, STR, AER. Numbers only. No markdown, no extra text.
`;
const DESCRIPTION_RATINGS_RULES = `
You generate the individual soccer attribute spread for a fictional Eden League draft prospect.

You are given the prospect's NAME, POSITION, target OVERALL rating, and a custom player DESCRIPTION.
Produce the 15 individual attributes, each on the SAME 1-10 scale (one decimal allowed):
FIN, SHO, PAS, VIS, DRI, PAC, STA, DEF, TAC, POS_attr, COM, WR, AGG, STR, AER.

RULES:
- The attributes should AVERAGE OUT roughly to the target overall rating. Keep values within 1.0–10.0.
- STRICTLY analyze and adhere to the custom player DESCRIPTION. It should drive the player's core strengths and obvious weaknesses.
  • If the description says "strong", "physical", "beast", "brawny", boost STR, AGG, AER.
  • If it says "fast", "speedy", "sprint", "has pace", boost PAC.
  • If it says "poor defending", "can't tackle", "terrible def", heavily cut DEF, TAC.
  • If it says "playmaker", "midfield maestro", "great passing", boost PAS, VIS.
  • Translate mental/technical descriptors (e.g., "smart", "lazy", "aggressive") into COM, WR, AGG, etc.
- Also align with the POSITION.
- The weaknesses and strengths mentioned in the description should be clearly pronounced in the attribute numbers, while keeping the overall average around the target.

OUTPUT FORMAT:
- Respond with ONE JSON object with exactly these keys: FIN, SHO, PAS, VIS, DRI, PAC, STA, DEF, TAC, POS_attr, COM, WR, AGG, STR, AER. Numbers only. No markdown, no extra text.
`;
const generateProspectRatings_createServerFn_handler = createServerRpc({
  id: "a0ca24eef7c82a1db6d04cc47568564d2f632d334be96a592c06473655bcc944",
  name: "generateProspectRatings",
  filename: "src/lib/draft-ai.functions.ts"
}, (opts) => generateProspectRatings.__executeServer(opts));
const generateProspectRatings = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || typeof data.name !== "string" || data.name.trim().length === 0) throw new Error("Missing name");
  if (typeof data.position !== "string" || data.position.trim().length === 0) throw new Error("Missing position");
  if (typeof data.overall !== "number" || !Number.isFinite(data.overall)) throw new Error("Missing overall");
  return data;
}).handler(generateProspectRatings_createServerFn_handler, async ({
  data
}) => {
  const user = [`PROSPECT NAME: ${data.name}`, `POSITION: ${data.position}`, `TARGET OVERALL: ${data.overall.toFixed(1)} (on the 1-10 scale)`, data.description ? `PLAYER DESCRIPTION: ${data.description}` : "", ``, `Generate the themed attribute spread. JSON object only.`].filter(Boolean).join("\n");
  const rules = data.description ? DESCRIPTION_RATINGS_RULES : RATINGS_RULES;
  const content = await callGateway(rules, user);
  const parsed = extractJson(content) ?? {};
  const keys = ["FIN", "SHO", "PAS", "VIS", "DRI", "PAC", "STA", "DEF", "TAC", "POS_attr", "COM", "WR", "AGG", "STR", "AER"];
  const clamp = (n) => {
    const v = Number(n);
    if (!Number.isFinite(v)) return data.overall;
    return Math.max(1, Math.min(10, Math.round(v * 10) / 10));
  };
  const attributes = {};
  for (const k of keys) attributes[k] = clamp(parsed[k]);
  return {
    attributes
  };
});
const PICK_RULES = `
You are a club's scouting director making a draft selection in the fictional Eden League.

Using ONLY the DATA block (the available prospects and your club's current roster/needs), choose the SINGLE best prospect to draft for your club. Balance:
- raw quality (overall rating), and
- positional need (fill weak/thin spots on your roster rather than stacking a strong position).

OUTPUT FORMAT:
- Respond with ONE JSON object: {"pick": "<exact prospect name from the list>"}
- The name MUST be copied exactly from the available prospects. No markdown, no extra text.
`;
const aiDraftPick_createServerFn_handler = createServerRpc({
  id: "57c7b65b663f216901254b5649e3538d02b197f70f458ec2afc476cbeceb2021",
  name: "aiDraftPick",
  filename: "src/lib/draft-ai.functions.ts"
}, (opts) => aiDraftPick.__executeServer(opts));
const aiDraftPick = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || typeof data.brief !== "string" || data.brief.trim().length === 0) throw new Error("Missing brief");
  if (!Array.isArray(data.prospectNames) || data.prospectNames.length === 0) throw new Error("No prospects");
  return data;
}).handler(aiDraftPick_createServerFn_handler, async ({
  data
}) => {
  const user = [`YOUR CLUB: ${data.team}`, ``, `DATA (the only facts you may use):`, data.brief, ``, `AVAILABLE PROSPECTS (choose exactly one by name): ${data.prospectNames.join(", ")}`, ``, `Make your selection. JSON only.`].join("\n");
  const content = await callGateway(PICK_RULES, user);
  const parsed = extractJson(content);
  const pick = parsed?.pick?.trim();
  if (pick && data.prospectNames.includes(pick)) return {
    pick
  };
  return {
    pick: data.prospectNames[0]
  };
});
export {
  aiDraftPick_createServerFn_handler,
  generateProspectRatings_createServerFn_handler
};
