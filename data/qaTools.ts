/**
 * Tool names shown in Vinsen's portfolio.
 * Edit the title, description, group or icon here; no layout edits needed.
 * Console SDK/development tooling can be partner-restricted; do not expose credentials.
 */
export type QAToolIconName =
  | "ai" | "jira" | "trello" | "figma" | "notion"
  | "katalon" | "postman" | "vscode" | "obs" | "faststone"
  | "playstation" | "nintendo" | "xbox" | "meta" | "google" | "microsoft";

export type QATool = {
  name: string;
  group: string;
  description: string;
  icon: QAToolIconName;
};

export const qaTools: QATool[] = [
  { name: "AI Tools", group: "AI & PRODUCTIVITY", description: "AI assisted exploration, documentation, and day to day for QA support.", icon: "ai" },
  { name: "Jira", group: "ISSUE TRACKING", description: "Bug tracking, issue triage, and development collaboration.", icon: "jira" },
  { name: "Trello", group: "PROJECT MANAGEMENT", description: "Organizing tasks, boards, and team workflows.", icon: "trello" },
  { name: "Figma", group: "DESIGN REVIEW", description: "Reviewing UI layouts and design specifications.", icon: "figma" },
  { name: "Notion", group: "DOCUMENTATION", description: "Knowledge bases, QA notes, and project documentation.", icon: "notion" },
  { name: "Katalon Studio", group: "TEST AUTOMATION", description: "Building and running automated test workflows.", icon: "katalon" },
  { name: "Postman", group: "API TESTING", description: "Sending requests and inspecting API responses.", icon: "postman" },
  { name: "Visual Studio Code", group: "DEVELOPMENT", description: "Working with code, scripts, and project files.", icon: "vscode" },
  { name: "OBS Studio", group: "TEST EVIDENCE", description: "Recording screen sessions and reproducible test evidence.", icon: "obs" },
  { name: "FastStone", group: "VISUAL EVIDENCE", description: "Capturing and reviewing screenshots for clear issue reports.", icon: "faststone" },
  { name: "PlayStation Target Manager", group: "CONSOLE QA", description: "Working with PlayStation development and test targets.", icon: "playstation" },
  { name: "Nintendo Switch SDK & Devkit", group: "CONSOLE QA", description: "Tools and hardware used in Nintendo Switch development and testing.", icon: "nintendo" },
  { name: "Microsoft GDK & Xbox Tools", group: "CONSOLE QA", description: "Xbox development tools and console test environments.", icon: "xbox" },
  { name: "Meta Quest Link", group: "VR TESTING", description: "Meta Horizon Link workflows for headset-based PC-VR testing.", icon: "meta" },
  { name: "Google Workspace", group: "COLLABORATION", description: "Documents, spreadsheets, and team communication.", icon: "google" },
  { name: "Microsoft 365", group: "PRODUCTIVITY", description: "Documents, spreadsheets, and professional collaboration.", icon: "microsoft" },
];
