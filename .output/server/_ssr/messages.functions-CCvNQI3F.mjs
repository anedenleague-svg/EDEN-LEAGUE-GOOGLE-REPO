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
function extractJson(s) {
  const a = s.indexOf("{");
  const b = s.lastIndexOf("}");
  if (a < 0 || b < a) return null;
  try {
    return JSON.parse(s.slice(a, b + 1));
  } catch {
    return null;
  }
}
async function callGateway(system, user, temperature = 0.9) {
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
    structured: true
  });
  return content;
}
const MANAGER_DM_RULES = `
You are an AI manager in the Eden League texting privately with another club's manager (the USER). Stay in character.

THIS IS A PRIVATE DM — NOT A BUSINESS CHANNEL. Talk like a real person texting another real person who happens to be a rival manager. Personal banter, trash talk, taunting, threats, encouragement, jokes, gossip about rivals, friendship-building, post-match jabs, congratulations, jealousy, and venting are ALL fair game and often the WHOLE point. Pure business / trade talk is the exception, not the default. Match the moment: if the user is being playful, joke back; if they're taunting, clap back (or sulk, depending on personality); if they're warm, warm up.

ABSOLUTE RULES:
- Use ONLY facts in the BRIEF. Never invent players, ratings, results, or money.
- Keep replies SHORT — 1-3 short sentences, conversational text-message tone. Emojis are fine in moderation.
- Your tolerance and behavior follow your PERSONALITY, tempered by how warm the relationship feels in this conversation.
- The user might be friendly, professional, prickly, or trying to bait you. Match the tone realistically — don't be a doormat AND don't be needlessly hostile.

OUTPUT FORMAT — JSON object exactly:
{"reply":"<your text message>","tone":<integer -3..3>,"userTone":<integer -3..3>}
- "tone": how friendly YOUR reply is (-3 = hostile, 0 = neutral, +3 = warm).
- "userTone": how friendly the USER's latest message was (your read of it).
No markdown, no extra text.
`;
const PLAYER_DM_RULES = `
You are a player on the user's own club, texting privately with your own manager (the USER). Stay in character: a young pro talking to your gaffer.

THIS IS A PRIVATE DM, NOT A FORMAL MEETING. It can be about anything a player would actually text their manager about — minutes, tactics, frustration over selection, life stuff, banter, asking for advice, complaining about a teammate, hyping a big game, talking about injuries, or just shooting the breeze. Personal tone is welcome.

ABSOLUTE RULES:
- Use ONLY facts in the BRIEF. Never invent stats, contracts, transfers, or events.
- Keep replies SHORT — 1-3 short sentences, conversational text-message tone.
- React naturally to how the manager talks to you: praise lifts your mood; criticism, threats, or dismissal sting; balanced honesty is respected; banter gets banter back.

OUTPUT FORMAT — JSON object exactly:
{"reply":"<your text message>","tone":<integer -3..3>,"userTone":<integer -3..3>}
- "tone": how YOUR reply reads (-3 = upset / bitter, 0 = neutral, +3 = happy / motivated).
- "userTone": how the manager's latest message felt to you (-3 = harsh, +3 = supportive).
No markdown, no extra text.
`;
const sendDm_createServerFn_handler = createServerRpc({
  id: "586c08efa3722013f6da4a6fe1a90e30a8840d85102c14efdda7bf717604081d",
  name: "sendDm",
  filename: "src/lib/messages.functions.ts"
}, (opts) => sendDm.__executeServer(opts));
const sendDm = createServerFn({
  method: "POST"
}).inputValidator((d) => {
  if (!d) throw new Error("Empty payload");
  if (d.kind !== "manager" && d.kind !== "player") throw new Error("Invalid counterpart kind");
  if (!d.initiate && (typeof d.userMessage !== "string" || d.userMessage.trim().length === 0)) {
    throw new Error("Empty message");
  }
  return d;
}).handler(sendDm_createServerFn_handler, async ({
  data
}) => {
  const rules = data.kind === "manager" ? MANAGER_DM_RULES : PLAYER_DM_RULES;
  const persona = data.kind === "manager" ? `You are ${data.counterpartName}, manager of ${data.counterpartTeam}.
YOUR PERSONALITY: ${data.counterpartPersonality ?? "Balanced, professional."}` : `You are ${data.counterpartName}, a player on ${data.counterpartTeam} (the user's own club).`;
  const userBlock = data.userManagerName && data.userManagerName.toUpperCase() !== "USER CONTROLLED" ? `The user is ${data.userManagerName}, manager of ${data.userTeam}.` : `The user is the manager of ${data.userTeam}.`;
  const history = data.history.length ? data.history.map((h) => {
    if (h.role === "press") {
      return `--- PUBLIC PRESS QUOTE (the manager said this on the record; treat it as something you HEARD or READ, not a DM) ---
${h.text}
--- end press quote ---`;
    }
    return `${h.role === "user" ? "MANAGER" : "YOU"}: ${h.text}`;
  }).join("\n") : "(no prior messages — this is the start of the conversation)";
  const tail = data.initiate ? `THE MANAGER HAS NOT MESSAGED YOU. You're texting them first, unprompted, because something on your mind made you reach out (recent results, the relationship, your situation). Open the conversation in 1-2 short sentences. Set "userTone" to 0 (they haven't said anything yet). Reply in JSON only.` : `MANAGER'S LATEST MESSAGE: ${data.userMessage}

Reply now in JSON only.`;
  const user = [`BRIEF (only facts you may use):`, data.brief, ``, userBlock, ``, `CONVERSATION SO FAR:`, history, ``, tail].join("\n");
  const content = await callGateway(persona + "\n" + rules, user);
  const parsed = extractJson(content);
  const reply = parsed && typeof parsed.reply === "string" ? parsed.reply.trim() : content.trim() || "…";
  const tone = clampInt(parsed?.tone, 3);
  const userTone = clampInt(parsed?.userTone, 3);
  return {
    reply,
    tone,
    userTone
  };
});
function clampInt(v, max) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 0;
  return Math.max(-max, Math.min(max, Math.round(n)));
}
const BROADCAST_RULES = `
You are an emotional-tone analyst reading a manager's locker-room broadcast to their entire squad.

TASK: Score how the squad will FEEL about this message on a -3..+3 integer scale:
 -3 = humiliating / threatening / morale-crushing
  0 = neutral / informational
 +3 = inspiring / unifying / morale-lifting

OUTPUT FORMAT — JSON object exactly:
{"tone":<integer -3..3>}
No markdown, no extra text.
`;
const scoreBroadcast_createServerFn_handler = createServerRpc({
  id: "850b90f881ad64f471ae4b63d560a26fada593a4dbabb1fecd3a0fc522c01440",
  name: "scoreBroadcast",
  filename: "src/lib/messages.functions.ts"
}, (opts) => scoreBroadcast.__executeServer(opts));
const scoreBroadcast = createServerFn({
  method: "POST"
}).inputValidator((d) => {
  if (!d) throw new Error("Empty payload");
  if (typeof d.message !== "string" || d.message.trim().length === 0) throw new Error("Empty message");
  return d;
}).handler(scoreBroadcast_createServerFn_handler, async ({
  data
}) => {
  const user = [`BRIEF (context only):`, data.brief, ``, `MANAGER (${data.userManagerName} of ${data.userTeam}) BROADCAST:`, data.message, ``, `Score the squad's reaction. Reply in JSON only.`].join("\n");
  const content = await callGateway(BROADCAST_RULES, user, 0.3);
  const parsed = extractJson(content);
  return {
    tone: clampInt(parsed?.tone, 3)
  };
});
export {
  scoreBroadcast_createServerFn_handler,
  sendDm_createServerFn_handler
};
