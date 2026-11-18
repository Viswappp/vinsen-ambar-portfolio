import type { QAToolIconName } from "@/data/qaTools";

/** Monochrome, original outline icons styled to match the portfolio. */
export function QAToolIcon({ name }: { name: QAToolIconName }) {
  const p = {
    viewBox: "0 0 32 32", width: 32, height: 32, fill: "none",
    stroke: "currentColor", strokeWidth: 1.65,
    strokeLinecap: "round" as const, strokeLinejoin: "round" as const,
    "aria-hidden": true as const, focusable: false as const,
  };
  switch (name) {
    case "ai":
      return <svg {...p}><path d="m16 3 2.7 9.3L28 15l-9.3 2.7L16 27l-2.7-9.3L4 15l9.3-2.7L16 3Z"/><path d="m25 23 .9 3.1L29 27l-3.1.9L25 31l-.9-3.1L21 27l3.1-.9L25 23Z"/></svg>;
    case "jira":
      return <svg {...p}><path d="M5 5h9l13 13-7 7L7 12 5 14V5Z"/><path d="m12 12 8 8-5 5-8-8m8-9 5 5"/></svg>;
    case "trello":
      return <svg {...p}><rect x="4" y="4" width="24" height="24" rx="4"/><rect x="8" y="9" width="7" height="14" rx="1.4"/><rect x="18" y="9" width="7" height="8" rx="1.4"/></svg>;
    case "figma":
      return <svg {...p}><rect x="9" y="3.5" width="14" height="9" rx="4.5"/><rect x="9" y="12.5" width="14" height="9" rx="4.5"/><path d="M9 12.5h7v14A4.5 4.5 0 0 1 11.5 31 4.5 4.5 0 0 1 7 26.5a4.5 4.5 0 0 1 4.5-4.5H16"/><circle cx="20.5" cy="17" r="4.5"/></svg>;
    case "notion":
      return <svg {...p}><path d="M5 8 10 4l17 2v20l-4 3-18-2V8Z"/><path d="M5 8 23 10l4-4M23 10v19"/><path d="M10 22V12l3 .3 7 10V13"/></svg>;
    case "katalon":
      return <svg {...p}><path d="m16 3 12 7v12l-12 7-12-7V10L16 3Z"/><path d="m10 10 6 6 6-6m-12 12 6-6 6 6"/><circle cx="16" cy="16" r="2"/></svg>;
    case "postman":
      return <svg {...p}><circle cx="16" cy="16" r="12"/><path d="m9 23 14-14m-6 0h6v6"/><path d="M11 17.5 14.5 21"/></svg>;
    case "vscode":
      return <svg {...p}><path d="m19 4 9 4v16l-9 4-9-8-5 4-3-3v-10l3-3 5 4 9-8Z"/><path d="m10 12 9 7m-9 1 9-7V4m0 9v15"/></svg>;
    case "obs":
      return <svg {...p}><circle cx="16" cy="16" r="13"/><path d="M16 5c3 5 2 9-2 10-3 0-5-1-7-3m3 15c1-6 4-8 8-6 2 1 3 3 4 5m6-16c-5 2-8 6-5 10 1 2 3 2 5 2"/></svg>;
    case "faststone":
      return <svg {...p}><rect x="4" y="6" width="24" height="20" rx="3"/><circle cx="11" cy="12" r="2"/><path d="m6 22 7-7 5 4 4-5 4 5M9 3h14"/></svg>;
    case "playstation":
      return <svg {...p}><path d="M10 9h12l5 5 2 7-3 3-5-5H11l-5 5-3-3 2-7 5-5Z"/><path d="M10 13v6m-3-3h6m8-2h.1m3 3h.1"/><path d="M13 5h6"/></svg>;
    case "nintendo":
      return <svg {...p}><rect x="5" y="3" width="22" height="26" rx="8"/><path d="M16 3v26"/><circle cx="11" cy="10" r="2.5"/><circle cx="21" cy="21" r="2.5"/></svg>;
    case "xbox":
      return <svg {...p}><circle cx="16" cy="16" r="12"/><path d="M7 7c3 0 6 2.8 9 6 3-3.2 6-6 9-6M8 24c3-8 5-11 8-11 3 0 5 3 8 11"/></svg>;
    case "meta":
      return <svg {...p}><path d="M3.5 20c0-6 3.5-12 7-12 4 0 7.5 7.5 9.5 11 1.5 2.5 3 3.5 5 3.5 3 0 4-4 4-7 0-5-2-9-5-9-4 0-7 7-10 12-2 3.5-3.5 4.5-5.5 4.5-2 0-3.5-1.8-3.5-5.5Z"/></svg>;
    case "google":
      return <svg {...p}><rect x="4" y="6" width="24" height="20" rx="3"/><path d="m5 9 11 9 11-9M4 23l9-9m15 9-9-9"/><path d="M12 3h8"/></svg>;
    case "microsoft":
      return <svg {...p}><rect x="4" y="4" width="11" height="11"/><rect x="17" y="4" width="11" height="11"/><rect x="4" y="17" width="11" height="11"/><rect x="17" y="17" width="11" height="11"/></svg>;
  }
}
