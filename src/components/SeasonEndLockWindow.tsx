import { useState, useRef } from "react";
import { Trophy, Download, Upload, CheckCircle2, Lock, ArrowRight, FileJson, AlertCircle } from "lucide-react";
import { useLeague } from "@/state/league";
import { downloadLeagueExport } from "@/lib/league-export";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function SeasonEndLockWindow() {
  const { state, standings, leaderboards, importLeagueExport } = useLeague();
  const [exporting, setExporting] = useState(false);
  const [importing, setImporting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const champion = state.playoffs?.champion ?? "Unknown Champion";

  const handleExport = async () => {
    try {
      setExporting(true);
      await downloadLeagueExport(state, standings, leaderboards);
      toast.success("League data export downloaded successfully!");
    } catch (err: any) {
      toast.error(`Export failed: ${err.message || err}`);
    } finally {
      setExporting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === "application/json" || file.name.endsWith(".json")) {
        setSelectedFile(file);
      } else {
        toast.error("Please select a valid .json file.");
      }
    }
  };

  const handleImportSubmit = async () => {
    if (!selectedFile) return;
    try {
      setImporting(true);
      const text = await selectedFile.text();
      const parsed = JSON.parse(text);
      const res = importLeagueExport(parsed);
      if (res.ok) {
        toast.success("New season league data imported successfully! All suites unlocked.");
        setSelectedFile(null);
      } else {
        toast.error(`Import error: ${res.error}`);
      }
    } catch (err: any) {
      toast.error(`Invalid JSON file: ${err.message || err}`);
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-4">
      {/* Champion Banner */}
      <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-background p-8 text-center shadow-lg">
        <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-amber-500/10 blur-2xl pointer-events-none" />
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/20 text-amber-500 ring-4 ring-amber-500/10">
          <Trophy className="h-8 w-8" />
        </div>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Season {state.season} Completed
        </div>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          {champion} Crowned Champions!
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-muted-foreground">
          The Eden League Final for Season {state.season} has concluded. All league suites are now locked for the offseason.
        </p>
      </div>

      {/* Offseason Lock Overview */}
      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-3 border-b pb-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-foreground">
              Offseason Workflow &amp; Suite Lock
            </h2>
            <p className="text-xs text-muted-foreground">
              Offseason activities take place in the dedicated Offseason App.
            </p>
          </div>
        </div>

        {/* 3 Step Process Cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border bg-panel/40 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-primary">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px]">1</span>
              <span>Export League Data</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Download the Season {state.season} export .json file containing full roster, stats, and historical records.
            </p>
          </div>

          <div className="rounded-xl border bg-panel/40 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-primary">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px]">2</span>
              <span>Process Offseason</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Upload the .json file into the Offseason App to complete drafts, free agency, contract renewals, and schedule Season {state.season + 1}.
            </p>
          </div>

          <div className="rounded-xl border bg-panel/40 p-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase text-primary">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px]">3</span>
              <span>Import &amp; Unlock</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Import the updated .json file back here to load Season {state.season + 1} data and automatically unlock all suites.
            </p>
          </div>
        </div>
      </div>

      {/* Action Panels Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Export Card */}
        <div className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-sm">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
              <Download className="h-4 w-4 text-primary" />
              <span>1. Export League Data</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Generate and download the complete Season {state.season} JSON snapshot file for use in the Offseason App.
            </p>

            <div className="mt-4 rounded-xl border bg-panel/50 p-3.5 space-y-2 text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>League Season:</span>
                <span className="font-semibold text-foreground">Season {state.season}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Champion:</span>
                <span className="font-semibold text-foreground">{champion}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Format:</span>
                <span className="font-mono font-semibold text-foreground">JSON (.json)</span>
              </div>
            </div>
          </div>

          <Button
            size="lg"
            onClick={handleExport}
            disabled={exporting}
            className="mt-6 w-full font-bold shadow-sm"
          >
            <Download className="mr-2 h-4 w-4" />
            {exporting ? "Exporting Data..." : "EXPORT LEAGUE DATA (.JSON)"}
          </Button>
        </div>

        {/* Import Card */}
        <div className="flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-sm">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-foreground">
              <Upload className="h-4 w-4 text-primary" />
              <span>2. Import Offseason Data</span>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              Upload the .json file produced by the Offseason App to start Season {state.season + 1}.
            </p>

            {/* Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 text-center transition-colors ${
                dragActive
                  ? "border-primary bg-primary/5"
                  : selectedFile
                    ? "border-primary/50 bg-primary/5"
                    : "border-border bg-panel/20 hover:border-primary/50 hover:bg-panel/40"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileChange}
                className="hidden"
              />

              {selectedFile ? (
                <div className="space-y-1">
                  <FileJson className="mx-auto h-8 w-8 text-primary" />
                  <p className="text-xs font-bold text-foreground">{selectedFile.name}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {(selectedFile.size / 1024).toFixed(1)} KB · Click to change file
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                  <p className="text-xs font-semibold text-foreground">
                    Click to browse or drop .json file here
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Supports files exported from the Offseason App
                  </p>
                </div>
              )}
            </div>
          </div>

          <Button
            size="lg"
            variant="default"
            disabled={!selectedFile || importing}
            onClick={handleImportSubmit}
            className="mt-6 w-full font-bold shadow-sm"
          >
            <Upload className="mr-2 h-4 w-4" />
            {importing ? "Importing & Unlocking..." : "IMPORT LEAGUE DATA & UNLOCK"}
          </Button>
        </div>
      </div>
    </div>
  );
}
