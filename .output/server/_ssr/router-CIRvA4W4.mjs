import process from "node:process";
import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, c as jsxDevRuntimeExports } from "../_libs/react.mjs";
import { T as Toaster$1 } from "../_libs/sonner.mjs";
import { c as createTanStackInvokeToolHandler, a as createTanStackOAuthProtectedResourceMetadataHandler, b as createTanStackListToolsHandler, d as createTanStackMcpHandler, e as defineTool, f as defineMcp } from "../_libs/lovable.dev__mcp-js.mjs";
import { c as createClient } from "../_libs/supabase__supabase-js.mjs";
import { x as stringType, y as numberType } from "../_libs/zod.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/unenv.mjs";




import "../_libs/seroval-plugins.mjs";

import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
import "../_libs/jose.mjs";
import "../_libs/modelcontextprotocol__sdk.mjs";
import "../_libs/zod-to-json-schema.mjs";
import "../_libs/ajv.mjs";
import "../_libs/fast-deep-equal.mjs";
import "../_libs/json-schema-traverse.mjs";
import "../_libs/fast-uri.mjs";
import "../_libs/ajv-formats.mjs";
import "../_libs/supabase__postgrest-js.mjs";
import "../_libs/supabase__realtime-js.mjs";
import "../_libs/supabase__phoenix.mjs";
import "../_libs/supabase__storage-js.mjs";
import "../_libs/iceberg-js.mjs";
import "../_libs/supabase__auth-js.mjs";
import "../_libs/tslib.mjs";
import "../_libs/supabase__functions-js.mjs";
const appCss = "/assets/styles-_8vW1V9D.css";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
const target = typeof window !== "undefined" ? new EventTarget() : null;
function reportAiOutcome(errMessage) {
  if (!target) return;
  const m = typeof errMessage === "string" ? errMessage : errMessage?.message ?? "";
  if (m.includes("CREDITS")) {
    target.dispatchEvent(new CustomEvent("ai-status", { detail: { kind: "credits" } }));
  } else if (m.includes("RATE_LIMIT")) {
    target.dispatchEvent(
      new CustomEvent("ai-status", { detail: { kind: "rate_limit" } })
    );
  }
}
function reportFallback(provider) {
  if (!target) return;
  target.dispatchEvent(
    new CustomEvent("ai-status", { detail: { kind: "fallback", provider } })
  );
}
function subscribeAiStatus(cb) {
  if (!target) return () => {
  };
  const handler = (e) => cb(e.detail);
  target.addEventListener("ai-status", handler);
  return () => target.removeEventListener("ai-status", handler);
}
let installed = false;
function installAiFallbackWatcher() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  try {
    const orig = window.fetch.bind(window);
    try {
      window.fetch = async (...args) => {
        const res = await orig(...args);
        try {
          const provider = res.headers.get("X-AI-Provider") ?? res.headers.get("x-ai-provider");
          if (provider) reportFallback(provider);
        } catch {
        }
        return res;
      };
    } catch {
      Object.defineProperty(window, "fetch", {
        value: async (...args) => {
          const res = await orig(...args);
          try {
            const provider = res.headers.get("X-AI-Provider") ?? res.headers.get("x-ai-provider");
            if (provider) reportFallback(provider);
          } catch {
          }
          return res;
        },
        configurable: true,
        writable: true
      });
    }
  } catch (err) {
    console.warn("Could not intercept window.fetch:", err);
  }
}
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    },
    void 0,
    false,
    {
      fileName: "/app/applet/src/components/ui/sonner.tsx",
      lineNumber: 7,
      columnNumber: 5
    },
    void 0
  );
};
function NotFoundComponent() {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "text-7xl font-bold text-foreground", children: "404" }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 21,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 22,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 23,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-6", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      },
      void 0,
      false,
      {
        fileName: "/app/applet/src/routes/__root.tsx",
        lineNumber: 27,
        columnNumber: 11
      },
      this
    ) }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 26,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 20,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 19,
    columnNumber: 5
  }, this);
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 49,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 52,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/routes/__root.tsx",
          lineNumber: 56,
          columnNumber: 11
        },
        this
      ),
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        },
        void 0,
        false,
        {
          fileName: "/app/applet/src/routes/__root.tsx",
          lineNumber: 65,
          columnNumber: 11
        },
        this
      )
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 55,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 48,
    columnNumber: 7
  }, this) }, void 0, false, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 47,
    columnNumber: 5
  }, this);
}
const Route$6 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Eden League Simulation App v3" },
      { name: "description", content: "Simulation App for all Eden League purposes" },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Eden League Simulation App v3" },
      { property: "og:description", content: "Simulation App for all Eden League purposes" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Eden League Simulation App v3" },
      { name: "twitter:description", content: "Simulation App for all Eden League purposes" },
      {
        property: "og:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/32c2d9e5-d50e-404f-a5e6-b0534d306653/id-preview-b3424b23--8efa3440-e1d7-4b04-aae9-bd1f1c8126c0.lovable.app-1781741397585.png"
      },
      {
        name: "twitter:image",
        content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/32c2d9e5-d50e-404f-a5e6-b0534d306653/id-preview-b3424b23--8efa3440-e1d7-4b04-aae9-bd1f1c8126c0.lovable.app-1781741397585.png"
      }
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
      },
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("html", { lang: "en", suppressHydrationWarning: true, children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("head", { children: /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(HeadContent, {}, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 126,
      columnNumber: 9
    }, this) }, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 125,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV("body", { suppressHydrationWarning: true, children: [
      children,
      /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Scripts, {}, void 0, false, {
        fileName: "/app/applet/src/routes/__root.tsx",
        lineNumber: 130,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 128,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 124,
    columnNumber: 5
  }, this);
}
function RootComponent() {
  const { queryClient } = Route$6.useRouteContext();
  reactExports.useEffect(() => {
    installAiFallbackWatcher();
  }, []);
  return /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Outlet, {}, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 146,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDevRuntimeExports.jsxDEV(Toaster, {}, void 0, false, {
      fileName: "/app/applet/src/routes/__root.tsx",
      lineNumber: 147,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "/app/applet/src/routes/__root.tsx",
    lineNumber: 144,
    columnNumber: 5
  }, this);
}
const BASE_URL = "";
const Route$5 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [{ path: "/", changefreq: "weekly", priority: "1.0" }];
        const urls = entries.map(
          (e) => [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`
          ].filter(Boolean).join("\n")
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`
        ].join("\n");
        return new Response(xml, {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" }
        });
      }
    }
  }
});
const ROW_ID$3 = "main";
function client() {
  return createClient(process.env.SUPABASE_URL, process.env.SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
}
const getStandings = defineTool({
  name: "get_standings",
  title: "Get league standings",
  description: "Return the current Eden League standings (team, W-L-D, points, goal diff) sorted from first to last.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async () => {
    const { data, error } = await client().from("league_state").select("data").eq("id", ROW_ID$3).maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    const state = data?.data ?? {};
    const teams = state.teams ?? {};
    const rows = Object.entries(teams).map(([name, t]) => {
      const r = t.record ?? {};
      const w = r.wins ?? 0, l = r.losses ?? 0, d = r.draws ?? 0;
      const gf = r.goalsFor ?? 0, ga = r.goalsAgainst ?? 0;
      return {
        team: name,
        wins: w,
        losses: l,
        draws: d,
        points: r.points ?? w * 3 + d,
        goalDiff: gf - ga,
        gf,
        ga
      };
    }).sort((a, b) => b.points - a.points || b.goalDiff - a.goalDiff);
    const text = rows.map(
      (r, i) => `${i + 1}. ${r.team} — ${r.wins}-${r.losses}-${r.draws}, ${r.points} pts, GD ${r.goalDiff > 0 ? "+" : ""}${r.goalDiff}`
    ).join("\n");
    return {
      content: [{ type: "text", text: text || "No standings available." }],
      structuredContent: { standings: rows }
    };
  }
});
const ROW_ID$2 = "main";
const listTeams = defineTool({
  name: "list_teams",
  title: "List teams",
  description: "List every team in the Eden League with roster size, average rating, and manager name.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async () => {
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_PUBLISHABLE_KEY,
      {
        auth: { persistSession: false, autoRefreshToken: false }
      }
    );
    const { data, error } = await supabase.from("league_state").select("data").eq("id", ROW_ID$2).maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    const state = data?.data ?? {};
    const teams = state.teams ?? {};
    const managers = state.managers ?? {};
    const rows = Object.entries(teams).map(([name, t]) => {
      const players = t.players ?? [];
      const avg = players.length ? players.reduce((s, p) => s + (p.rating ?? 0), 0) / players.length : 0;
      return {
        team: name,
        roster: players.length,
        avgRating: Math.round(avg * 10) / 10,
        manager: managers[name]?.name ?? "Unknown"
      };
    }).sort((a, b) => a.team.localeCompare(b.team));
    const text = rows.map((r) => `${r.team} — mgr ${r.manager}, ${r.roster} players, avg OVR ${r.avgRating}`).join("\n");
    return {
      content: [{ type: "text", text: text || "No teams found." }],
      structuredContent: { teams: rows }
    };
  }
});
const ROW_ID$1 = "main";
const getTeam = defineTool({
  name: "get_team",
  title: "Get team details",
  description: "Return roster, manager, budget, payroll, and record for one team by name (case-insensitive).",
  inputSchema: {
    team: stringType().min(1).describe("Team name, e.g. 'Ashford FC'.")
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ team }) => {
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_PUBLISHABLE_KEY,
      {
        auth: { persistSession: false, autoRefreshToken: false }
      }
    );
    const { data, error } = await supabase.from("league_state").select("data").eq("id", ROW_ID$1).maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    const state = data?.data ?? {};
    const teams = state.teams ?? {};
    const key = Object.keys(teams).find((k) => k.toLowerCase() === team.toLowerCase());
    if (!key)
      return { content: [{ type: "text", text: `Team not found: ${team}` }], isError: true };
    const t = teams[key];
    const managers = state.managers ?? {};
    const summary = { team: key, manager: managers[key] ?? null, ...t };
    return {
      content: [{ type: "text", text: JSON.stringify(summary, null, 2) }],
      structuredContent: summary
    };
  }
});
const ROW_ID = "main";
const getNews = defineTool({
  name: "get_recent_news",
  title: "Get recent league news",
  description: "Return recent beat-writer articles and press-conference summaries from the league newsroom archive.",
  inputSchema: {
    limit: numberType().int().min(1).max(50).optional().describe("Max entries to return (default 10).")
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ limit }) => {
    const n = limit ?? 10;
    const supabase = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_PUBLISHABLE_KEY,
      {
        auth: { persistSession: false, autoRefreshToken: false }
      }
    );
    const { data, error } = await supabase.from("league_state").select("data").eq("id", ROW_ID).maybeSingle();
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    const state = data?.data ?? {};
    const articles = (state.articleArchive ?? []).slice(-n).reverse();
    const press = (state.pressArchive ?? []).slice(-n).reverse();
    return {
      content: [
        {
          type: "text",
          text: `Returning ${articles.length} articles and ${press.length} press entries.`
        }
      ],
      structuredContent: { articles, pressConferences: press }
    };
  }
});
const mcp = defineMcp({
  name: "eden-league-mcp",
  title: "Eden League Data Hub",
  version: "0.1.0",
  instructions: "Read-only access to the Eden League simulation: standings, teams, rosters, managers, and recent newsroom / press-conference entries. Use `get_standings` for the current table, `list_teams` for a league overview, `get_team` for one club's roster and finances, and `get_recent_news` for beat-writer articles and press conferences.",
  tools: [getStandings, listTeams, getTeam, getNews]
});
const Route$4 = createFileRoute("/mcp")({
  server: {
    handlers: {
      ANY: createTanStackMcpHandler(mcp, { resourcePath: "/mcp", metadataPath: "/.well-known/oauth-protected-resource", trustForwardedHost: true })
    }
  }
});
const $$splitComponentImporter = () => import("./index-BFXAbAkN.mjs");
const Route$3 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Eden League Data Hub"
    }, {
      name: "description",
      content: "Central database, simulation engine, standings and roster control center for the 24-team Eden League."
    }, {
      property: "og:title",
      content: "Eden League Data Hub"
    }, {
      property: "og:description",
      content: "Simulation terminal, schedule, live standings and roster editor for the Eden League."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const Route$2 = createFileRoute("/.well-known/oauth-protected-resource")({
  server: {
    handlers: {
      ANY: createTanStackOAuthProtectedResourceMetadataHandler(mcp, { resourcePath: "/mcp", metadataPath: "/.well-known/oauth-protected-resource", trustForwardedHost: true })
    }
  }
});
const Route$1 = createFileRoute("/.mcp/list-tools")({
  server: {
    handlers: {
      // ANY: TanStack returns SPA HTML for methods not in `handlers`; the SDK 405s instead.
      ANY: createTanStackListToolsHandler(mcp, { resourcePath: "/mcp", metadataPath: "/.well-known/oauth-protected-resource", trustForwardedHost: true })
    }
  }
});
const Route = createFileRoute("/.mcp/invoke-tool/$tool")({
  server: {
    handlers: {
      // ANY: TanStack returns SPA HTML for methods not in `handlers`; the SDK 405s instead.
      ANY: createTanStackInvokeToolHandler(mcp, { resourcePath: "/mcp", metadataPath: "/.well-known/oauth-protected-resource", trustForwardedHost: true })
    }
  }
});
const SitemapDotxmlRoute = Route$5.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$6
});
const McpRoute = Route$4.update({
  id: "/mcp",
  path: "/mcp",
  getParentRoute: () => Route$6
});
const IndexRoute = Route$3.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$6
});
const Char91DotwellKnownChar93OauthProtectedResourceRoute = Route$2.update({
  id: "/.well-known/oauth-protected-resource",
  path: "/.well-known/oauth-protected-resource",
  getParentRoute: () => Route$6
});
const Char91DotmcpChar93ListToolsRoute = Route$1.update({
  id: "/.mcp/list-tools",
  path: "/.mcp/list-tools",
  getParentRoute: () => Route$6
});
const Char91DotmcpChar93InvokeToolToolRoute = Route.update({
  id: "/.mcp/invoke-tool/$tool",
  path: "/.mcp/invoke-tool/$tool",
  getParentRoute: () => Route$6
});
const rootRouteChildren = {
  IndexRoute,
  McpRoute,
  SitemapDotxmlRoute,
  Char91DotmcpChar93ListToolsRoute,
  Char91DotwellKnownChar93OauthProtectedResourceRoute,
  Char91DotmcpChar93InvokeToolToolRoute
};
const routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  router as a,
  reportAiOutcome as r,
  subscribeAiStatus as s
};
