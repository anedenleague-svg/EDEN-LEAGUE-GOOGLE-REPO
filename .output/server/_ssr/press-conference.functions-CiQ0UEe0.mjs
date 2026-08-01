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
async function callGateway(system, user, temperature = 0.9, structured = true) {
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
    structured
  });
  return content;
}
const QUESTIONS_RULES = `
You are the Eden League press corps preparing a short press conference. Generate sharp, specific reporter questions a manager would actually face — grounded ONLY in the DATA block (standings, recent results, key players, injuries, contracts, rivals). Vary the angle: form, tactics, a specific player, a rival, a fixture, dressing-room mood.

TONE BALANCE (CRITICAL): Mix POSITIVE and NEGATIVE angles evenly. Roughly half the questions should highlight successes, strengths, opportunities, or praise (wins, good form, rising stars, title chances, strong performances). The other half may address challenges, setbacks, or pressure points. Do NOT default to hostile or bearish framing — the press corps includes supporters and neutrals, not just critics.

MANAGER NAME ACCURACY (CRITICAL): Always use the CURRENT MANAGER name from the "CURRENT REALITY" section of the brief. Previous manager names in press archive quotes are PAST HISTORY — never use them as if they are the current manager. If the brief shows a manager named "Alex" but archive quotes refer to "Jordan", you MUST use "Alex" as the current speaker.

ABSOLUTE RULES:
- Never invent stats, players, clubs, scores, or league events not present in the DATA.
- Each question is one or two sentences, ending with a question mark.
- Address the manager naturally using their CURRENT name from the CURRENT REALITY section.
- For PRE-MATCH context, mix excitement about the matchup with tactical questions.
- For POST-MATCH context, balance praise for what went well with analysis of challenges.
- For GENERAL context, range across the season, mixing bullish and bearish topics.

OUTPUT FORMAT:
- Respond with ONLY a JSON array of strings, no prose, no markdown.
- Each string is one question. Produce the requested number of questions.
`;
const generatePressQuestions_createServerFn_handler = createServerRpc({
  id: "82f5621c8246aeb9c9cdaa41d7ad877ad917296c4210f32225d18a1762a8fb6f",
  name: "generatePressQuestions",
  filename: "src/lib/press-conference.functions.ts"
}, (opts) => generatePressQuestions.__executeServer(opts));
const generatePressQuestions = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || typeof data.brief !== "string" || data.brief.trim().length === 0) {
    throw new Error("Missing press brief");
  }
  return data;
}).handler(generatePressQuestions_createServerFn_handler, async ({
  data
}) => {
  const count = Math.min(Math.max(data.count ?? 4, 3), 5);
  const user = [`DATA (the only facts you may use):`, ``, data.brief, ``, `CONTEXT: ${data.context} press conference for ${data.team} (manager: ${data.managerName}).`, `Generate exactly ${count} reporter questions. JSON array only.`].join("\n");
  const content = await callGateway(QUESTIONS_RULES, user, 0.95);
  const arr = extractJsonArray(content) ?? [];
  const cleaned = arr.filter((q) => typeof q === "string" && q.trim().length > 0).map((q) => q.trim()).slice(0, count);
  if (cleaned.length === 0) {
    throw new Error("AI returned no usable questions");
  }
  return {
    questions: cleaned
  };
});
const NEXT_QUESTION_RULES = `
You are a single reporter at the Eden League press lectern. Ask ONE sharp, specific question for the manager, grounded ONLY in the DATA block (standings, recent results, key players, injuries, contracts, rivals, and the RECENT PRESS QUOTES archive included in the brief).

TONE BALANCE (CRITICAL): Mix POSITIVE and NEGATIVE angles across the conference. Some questions should highlight successes, strengths, praise-worthy moments, or exciting opportunities. Others may address challenges. Do NOT default to hostile framing — this conference includes supporters and fair-minded journalists, not just critics.

MANAGER NAME ACCURACY (CRITICAL): Always use the CURRENT MANAGER name from the "CURRENT REALITY" section of the brief. Previous manager names in press archive quotes are PAST HISTORY — never use them as if they are the current manager.

ABSOLUTE RULES:
- Never invent stats, players, clubs, scores, or league events not present in the DATA.
- Do NOT repeat or paraphrase any question already asked in this conference (see PRIOR EXCHANGES below). Do NOT re-ask topics the manager has already answered on-record in the RECENT PRESS QUOTES archive within the brief — if a player's contract, an injury, a tactical change, or a feud has been discussed recently, MOVE ON unless brand-new information warrants a follow-up.
- If the manager's previous answer in this conference contained a quotable claim, contradiction, taunt, or dodge, FOLLOW UP on it directly — quote or reference their exact words.
- Vary the angle across the conference: form, tactics, a specific player, a rival, the next fixture, dressing-room mood.
- One or two sentences, ending with a question mark. Address the manager naturally using their CURRENT name.
- For PRE-MATCH context, mix excitement and tactical questions. For POST-MATCH, balance praise and analysis. For GENERAL, range across the season.

OUTPUT FORMAT:
- Respond with ONLY a JSON object: {"question": "<the question>"}. No prose, no markdown.
`;
const generateNextPressQuestion_createServerFn_handler = createServerRpc({
  id: "03eb4310a9589de1999afd74908ec8f2d300833789cbb23b1c5e14b939bdec48",
  name: "generateNextPressQuestion",
  filename: "src/lib/press-conference.functions.ts"
}, (opts) => generateNextPressQuestion.__executeServer(opts));
const generateNextPressQuestion = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || typeof data.brief !== "string" || data.brief.trim().length === 0) {
    throw new Error("Missing press brief");
  }
  return data;
}).handler(generateNextPressQuestion_createServerFn_handler, async ({
  data
}) => {
  const prior = data.priorExchanges.length === 0 ? "(none — this is the opening question)" : data.priorExchanges.map((e, i) => `Q${i + 1}: ${e.question}
A${i + 1}: ${e.answer}`).join("\n");
  const focusBlock = data.focus && data.focus.trim().length > 0 ? `
MANAGER-REQUESTED ANGLE (the press has been tipped to lean into this — work it into the question naturally when it fits, but never invent facts):
${data.focus.trim()}
` : "";
  const user = [`DATA (the only facts you may use):`, ``, data.brief, ``, `CONTEXT: ${data.context} press conference for ${data.team} (manager: ${data.managerName}).`, `THIS IS QUESTION ${data.questionNumber} OF ${data.totalQuestions}.`, focusBlock, `PRIOR EXCHANGES IN THIS CONFERENCE (do not repeat any topic already addressed):`, prior, ``, `Ask the next question. JSON object only.`].join("\n");
  const content = await callGateway(NEXT_QUESTION_RULES, user, 0.95);
  const parsed = extractJson(content);
  const q = typeof parsed?.question === "string" ? parsed.question.trim() : "";
  if (!q) throw new Error("AI returned no usable question");
  return {
    question: q
  };
});
const SCORE_RULES = `
You are an analyst rating the on-record press-conference response of a club manager. Read their answer carefully and decide what real-world EFFECT it would have on team morale, individual player morale, and the manager's RELATIONSHIP with other clubs' managers — purely from the words said.

ABSOLUTE RULES:
- ONLY reference teams, managers, and players present in the VALID lists provided. If the manager spoke about no one specific, return an empty targets array.
- BE DECISIVE. Bland/generic answers get ±0 to ±2. Pointed, memorable, in-character answers should MOVE things — do not default everything to ±1. Use the full range.
- A manager talking about THEIR OWN team / player carries more weight than talking about a rival's.
- Praise → positive deltas. Criticism / blame / dismissal → negative deltas. Neutral analysis → no target.
- Insulting another manager personally → strongly negative relationDelta with that manager's team. Public praise → strongly positive.
- Self-talk or generic banter has NO targets.
- "respectDelta" is -15..+15 and reflects how the press and public judge THIS answer. USE THE FULL RANGE — do not cluster around ±1:
    * 0 = forgettable filler,
    * ±1..±2 = mildly on/off-key,
    * ±3..±5 = clearly sharp OR clearly weak (most in-character answers land here or higher),
    * ±6..±9 = standout — visionary leadership speech / damning gaffe / brutal put-down / genuine class,
    * ±10..±15 = CAREER-DEFINING — reserved for the extremes: shameless self-promotion, throwing your own stars under the bus, viciously insulting a rival manager by name, blaming refs for a loss, refusing to answer, profanity, an inspiring rally cry, principled stand, or genuinely brilliant wit. Do NOT cap at ±3 or ±5 when the answer truly earns more; if it's the kind of quote that would lead a sports news cycle, score it ±10 or higher.
- If the answer is genuinely hateful/insulting/reckless, the AI should go NEGATIVE 10+. If it's genuinely inspiring/masterful, POSITIVE 10+. Err toward volatility over safety.
- "harshness" is 0..1 — 0 = sugary, 0.5 = balanced, 1 = scathing.

OUTPUT FORMAT — JSON object exactly:
{
  "targets": [
    {"kind":"team","name":"<valid team>","moraleDelta":<int -20..20>},
    {"kind":"player","team":"<valid team>","name":"<valid player on that team>","moraleDelta":<int -30..30>},
    {"kind":"manager","team":"<valid team>","relationDelta":<int -20..20>}
  ],
  "respectDelta": <number -15..15>,
  "harshness": <number 0..1>,
  "summary": "<one short clause, max 80 chars>"
}
No prose outside the JSON.
`;
const scorePressAnswer_createServerFn_handler = createServerRpc({
  id: "1204827de5248fb4bd463eb6aa3a851c0cab7534e0c7830f82c54a67501099a2",
  name: "scorePressAnswer",
  filename: "src/lib/press-conference.functions.ts"
}, (opts) => scorePressAnswer.__executeServer(opts));
const scorePressAnswer = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || typeof data.answer !== "string" || data.answer.trim().length === 0) {
    throw new Error("Empty answer");
  }
  return data;
}).handler(scorePressAnswer_createServerFn_handler, async ({
  data
}) => {
  const teams = data.validTeams.join(", ");
  const managers = data.validManagers.map((m) => `${m.name} (${m.team})`).join(", ");
  const players = data.validPlayers.slice(0, 160).map((p) => `${p.name} [${p.team}]`).join(", ");
  const user = [`DATA (the only facts you may use):`, ``, data.brief, ``, `VALID TEAMS: ${teams}`, `VALID MANAGERS: ${managers}`, `VALID PLAYERS: ${players}`, ``, `CONTEXT: ${data.context} press conference for ${data.team} (manager: ${data.managerName}).`, `REPORTER QUESTION: ${data.question}`, `MANAGER'S ANSWER: ${data.answer}`, ``, `Score the answer. JSON object only.`].join("\n");
  const content = await callGateway(SCORE_RULES, user, 0.6);
  const parsed = extractJson(content);
  if (!parsed) return {
    targets: [],
    respectDelta: 0,
    harshness: 0.5,
    summary: ""
  };
  const validTeams = new Set(data.validTeams);
  const validMgrTeams = new Set(data.validManagers.map((m) => m.team));
  const validPlayerKey = new Set(data.validPlayers.map((p) => `${p.team}::${p.name}`));
  const targets = [];
  for (const raw of Array.isArray(parsed.targets) ? parsed.targets : []) {
    const r = raw;
    const kind = r.kind;
    if (kind === "team") {
      const name = typeof r.name === "string" ? r.name : "";
      if (!validTeams.has(name)) continue;
      targets.push({
        kind,
        name,
        moraleDelta: clampDelta(Number(r.moraleDelta), 20)
      });
    } else if (kind === "player") {
      const team = typeof r.team === "string" ? r.team : "";
      const name = typeof r.name === "string" ? r.name : "";
      if (!validPlayerKey.has(`${team}::${name}`)) continue;
      targets.push({
        kind,
        team,
        name,
        moraleDelta: clampDelta(Number(r.moraleDelta), 30)
      });
    } else if (kind === "manager") {
      const team = typeof r.team === "string" ? r.team : "";
      if (!validMgrTeams.has(team)) continue;
      targets.push({
        kind,
        team,
        relationDelta: clampDelta(Number(r.relationDelta), 20)
      });
    }
  }
  return {
    targets,
    respectDelta: clampDelta(Number(parsed.respectDelta), 15),
    harshness: clamp01(Number(parsed.harshness)),
    summary: typeof parsed.summary === "string" ? parsed.summary.slice(0, 120) : ""
  };
});
function clampDelta(n, max) {
  if (!Number.isFinite(n)) return 0;
  return Math.max(-max, Math.min(max, Math.round(n)));
}
function clamp01(n) {
  if (!Number.isFinite(n)) return 0.5;
  return Math.max(0, Math.min(1, n));
}
const RECAP_RULES = `
Write a tight, sports-section-style write-up of a press conference. Lead with the most newsworthy line. Use ONLY the data in the brief and the answers the manager actually gave. 100-220 words. Plain prose, no markdown headings or bullet lists. No invented quotes — paraphrase or quote the manager verbatim.
`;
const writePressRecap_createServerFn_handler = createServerRpc({
  id: "38e35aed98677ecd31a2bf948ea6ebe32aadfe4e20e9710a7dac18f3dee74f0c",
  name: "writePressRecap",
  filename: "src/lib/press-conference.functions.ts"
}, (opts) => writePressRecap.__executeServer(opts));
const writePressRecap = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || !Array.isArray(data.exchanges) || data.exchanges.length === 0) {
    throw new Error("No exchanges to recap");
  }
  return data;
}).handler(writePressRecap_createServerFn_handler, async ({
  data
}) => {
  const user = [`BRIEF:`, data.brief, ``, `CONTEXT: ${data.context} press conference, ${data.team}, manager ${data.managerName}.`, `EXCHANGES:`, ...data.exchanges.map((e, i) => `Q${i + 1}: ${e.question}
A${i + 1}: ${e.answer}`)].join("\n");
  const content = await callGateway(RECAP_RULES, user, 0.8, false);
  return {
    article: content
  };
});
const AI_PRESS_RULES = `
You are simulating a full weekly press conference for an AI-controlled Eden League manager. You will play BOTH the reporter (asking questions) and the manager (answering in character).

TONE BALANCE (CRITICAL): Mix POSITIVE and NEGATIVE questions evenly across the conference. Some questions should highlight successes, strengths, praise-worthy moments, or exciting opportunities. Others may address challenges. The press corps is not hostile — they include supporters and fair-minded journalists.

MANAGER NAME ACCURACY (CRITICAL): Always use the CURRENT MANAGER name from the "CURRENT REALITY" section of the brief. Previous manager names in press archive quotes are PAST HISTORY.

ABSOLUTE RULES:
- Use ONLY facts present in the DATA / BRIEF block, the VALID lists, and prior on-record press quotes shown in the brief.
- Generate 1 to 3 Q&A pairs total. Keep it lean (this is a routine weekly press, not a championship event). Default to 2 unless there is a clearly newsworthy storyline that justifies a third question.
- The manager's voice MUST match their stated personality. Combative personalities push back, jab, or rant; warm personalities praise; quiet personalities stay terse. They are a real person — they can taunt rivals, defend their players, complain about the schedule, or take a shot at another club's manager if it fits their character and recent events.
- Each answer is 1-3 sentences, conversational, plausible from a real manager.
- Score the WHOLE conference's effect via the targets array — same shape as a user press conference. Reserve big magnitudes for genuinely pointed answers.

OUTPUT FORMAT — JSON object exactly:
{
  "exchanges": [ {"question":"...","answer":"..."}, ... ],
  "targets": [
    {"kind":"team","name":"<valid team>","moraleDelta":<int -20..20>},
    {"kind":"player","team":"<valid team>","name":"<valid player on that team>","moraleDelta":<int -30..30>},
    {"kind":"manager","team":"<valid team>","relationDelta":<int -20..20>}
  ],
  "respectDelta": <number -15..15>,
  "harshness": <number 0..1>,
  "summary": "<one short clause, max 80 chars>"
}
No prose outside the JSON.
`;
const runAiPressConference_createServerFn_handler = createServerRpc({
  id: "b3591ac9493b0560f068eac9b9ba3fa5818de567dafd7a5f3150bcab25bb281b",
  name: "runAiPressConference",
  filename: "src/lib/press-conference.functions.ts"
}, (opts) => runAiPressConference.__executeServer(opts));
const runAiPressConference = createServerFn({
  method: "POST"
}).inputValidator((data) => {
  if (!data || typeof data.brief !== "string" || data.brief.trim().length === 0) {
    throw new Error("Missing press brief");
  }
  return data;
}).handler(runAiPressConference_createServerFn_handler, async ({
  data
}) => {
  const teams = data.validTeams.join(", ");
  const managers = data.validManagers.map((m) => `${m.name} (${m.team})`).join(", ");
  const players = data.validPlayers.slice(0, 160).map((p) => `${p.name} [${p.team}]`).join(", ");
  const user = [`DATA (the only facts you may use):`, ``, data.brief, ``, `VALID TEAMS: ${teams}`, `VALID MANAGERS: ${managers}`, `VALID PLAYERS: ${players}`, ``, `THIS IS THE WEEKLY PRESS CONFERENCE FOR ${data.team}.`, `MANAGER: ${data.managerName}.`, `MANAGER PERSONALITY: ${data.managerPersonality ?? "Balanced, professional."}`, ``, `Generate 1-3 Q&A pairs plus the effects payload. JSON object only.`].join("\n");
  const content = await callGateway(AI_PRESS_RULES, user, 0.9);
  const parsed = extractJson(content);
  if (!parsed) return {
    exchanges: [],
    targets: [],
    respectDelta: 0,
    harshness: 0.5,
    summary: ""
  };
  const rawEx = Array.isArray(parsed.exchanges) ? parsed.exchanges : [];
  const exchanges = rawEx.map((r) => {
    const rr = r;
    const q = typeof rr.question === "string" ? rr.question.trim() : "";
    const a = typeof rr.answer === "string" ? rr.answer.trim() : "";
    return q && a ? {
      question: q,
      answer: a
    } : null;
  }).filter((x) => !!x).slice(0, 3);
  const validTeams = new Set(data.validTeams);
  const validMgrTeams = new Set(data.validManagers.map((m) => m.team));
  const validPlayerKey = new Set(data.validPlayers.map((p) => `${p.team}::${p.name}`));
  const targets = [];
  for (const raw of Array.isArray(parsed.targets) ? parsed.targets : []) {
    const r = raw;
    const kind = r.kind;
    if (kind === "team") {
      const name = typeof r.name === "string" ? r.name : "";
      if (!validTeams.has(name)) continue;
      targets.push({
        kind,
        name,
        moraleDelta: clampDelta(Number(r.moraleDelta), 20)
      });
    } else if (kind === "player") {
      const team = typeof r.team === "string" ? r.team : "";
      const name = typeof r.name === "string" ? r.name : "";
      if (!validPlayerKey.has(`${team}::${name}`)) continue;
      targets.push({
        kind,
        team,
        name,
        moraleDelta: clampDelta(Number(r.moraleDelta), 30)
      });
    } else if (kind === "manager") {
      const team = typeof r.team === "string" ? r.team : "";
      if (!validMgrTeams.has(team)) continue;
      targets.push({
        kind,
        team,
        relationDelta: clampDelta(Number(r.relationDelta), 20)
      });
    }
  }
  return {
    exchanges,
    targets,
    respectDelta: clampDelta(Number(parsed.respectDelta), 15),
    harshness: clamp01(Number(parsed.harshness)),
    summary: typeof parsed.summary === "string" ? parsed.summary.slice(0, 120) : ""
  };
});
export {
  generateNextPressQuestion_createServerFn_handler,
  generatePressQuestions_createServerFn_handler,
  runAiPressConference_createServerFn_handler,
  scorePressAnswer_createServerFn_handler,
  writePressRecap_createServerFn_handler
};
