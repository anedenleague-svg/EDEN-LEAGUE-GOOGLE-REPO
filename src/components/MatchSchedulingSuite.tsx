import { useState } from "react";
import { useLeague, isWeekComplete } from "@/state/league";
import { FixtureBuilder } from "@/components/FixtureBuilder";

const PRESEASON_WEEKS = [-1, 0];
const REGULAR_WEEKS = Array.from({ length: 12 }, (_, i) => i + 1);
const FINAL_FOUR_WEEKS = [13, 14, 15, 16];

export function MatchSchedulingSuite() {
  const { state, addFixtures, scheduleFinalFour } = useLeague();

  const week12Done = isWeekComplete(state, 12);
  const [activeTab, setActiveTab] = useState<"preseason" | "regular" | "finalfour">("preseason");

  return (
    <div className="space-y-4">
      {/* Header Tabs */}
      <div className="flex flex-wrap items-center gap-2 rounded-xl border bg-card p-1.5">
        <button
          onClick={() => setActiveTab("preseason")}
          className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === "preseason"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          Pre-season (2 Weeks)
        </button>
        <button
          onClick={() => setActiveTab("regular")}
          className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === "regular"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          Regular Season (12 Weeks)
        </button>
        <button
          onClick={() => setActiveTab("finalfour")}
          className={`rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors ${
            activeTab === "finalfour"
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          Final Four (4 Weeks) {!week12Done && "🔒"}
        </button>
      </div>

      {activeTab === "preseason" && (
        <div className="space-y-4">
          <Banner
            title={`Pre-season Match Scheduling · Season ${state.season}`}
            body="Schedule exhibition matches for Pre-season Week 1 and Pre-season Week 2 (12 matches per week). Pre-season results allow teams to test lineups and sharpen match fitness without affecting regular season points or standings."
          />
          <FixtureBuilder
            weeks={PRESEASON_WEEKS}
            title="Pre-season Builder (Weeks 1 & 2 · 12 matches each)"
            commit={addFixtures}
            saveLabelOverride="SAVE PRE-SEASON SCHEDULE"
            phase="preseason"
          />
        </div>
      )}

      {activeTab === "regular" && (
        <div className="space-y-4">
          <Banner
            title={`Regular Season Match Scheduling · Season ${state.season}`}
            body="Schedule matches for the 12-week Regular Season (12 matches per week). Every team plays once per week. Use the AI generator or build manually, then save to commit to the season schedule."
          />
          <FixtureBuilder
            weeks={REGULAR_WEEKS}
            title="Regular Season Builder (Weeks 1–12 · 12 matches each)"
            commit={addFixtures}
            saveLabelOverride="SAVE REGULAR SEASON SCHEDULE"
            phase="regular"
          />
        </div>
      )}

      {activeTab === "finalfour" && (
        <div className="space-y-4">
          <Banner
            title={`Final Four Match Scheduling · Season ${state.season}`}
            body={
              week12Done
                ? "Week 12 is complete! The Final Four spans 4 full weeks (Weeks 13–16). Schedule all 48 fixtures (12 matches per week, every team plays once per week). Pick two clubs for each match, then save to commit."
                : "Note: Week 12 is not complete yet. You can draft Final Four fixtures in advance or wait until the table is finalized."
            }
          />
          <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
            <FixtureBuilder
              weeks={FINAL_FOUR_WEEKS}
              title="Final Four Builder (Weeks 13–16 · 12 matches each)"
              commit={scheduleFinalFour}
              saveLabelOverride="SAVE FINAL FOUR SCHEDULE"
              phase="finalfour"
            />
            <StandingsReference />
          </div>
        </div>
      )}
    </div>
  );
}

function StandingsReference() {
  const { standings } = useLeague();
  return (
    <div className="overflow-x-auto rounded-xl border bg-card">
      <div className="border-b px-4 py-2.5 text-sm font-bold uppercase tracking-wide">
        Standings Reference
      </div>
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="border-b bg-panel text-left font-bold uppercase text-muted-foreground">
            <th className="px-3 py-2">#</th>
            <th className="px-3 py-2">Team</th>
            <th className="px-3 py-2 text-center">PTS</th>
            <th className="px-3 py-2 text-center">GD</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((row) => (
            <tr key={row.team} className="border-b last:border-0 odd:bg-muted/40">
              <td className="px-3 py-1.5 text-center font-mono tabular-nums">{row.rank}</td>
              <td className="px-3 py-1.5 font-medium">{row.team}</td>
              <td className="px-3 py-1.5 text-center font-mono font-bold tabular-nums text-primary">
                {row.pts}
              </td>
              <td className="px-3 py-1.5 text-center tabular-nums">
                {row.gd > 0 ? `+${row.gd}` : row.gd}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Banner({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border bg-panel/50 p-4 text-sm">
      <p className="font-semibold">{title}</p>
      <p className="mt-1 text-muted-foreground">{body}</p>
    </div>
  );
}
