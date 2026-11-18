/**
 * Labels shown underneath project cards in the Projects gallery.
 * Slugs must match data/portfolio.ts. You may add either or both labels.
 * Only assign a project type when it accurately describes the project.
 */
export type ProjectTypeLabel = "Website" | "Mobile Application";

export const projectTypeLabels: Record<string, ProjectTypeLabel[]> = {
  // The existing Software entries describe website-related work.
  "adobe-experience-manager": ["Website"],
  "samsung-website-maintenance-development": ["Website"],

  // Example — change to the slug of an actual mobile app project:
  // "your-mobile-app-slug": ["Mobile Application"],

  // A project can show both, e.g. ["Website", "Mobile Application"].
};
