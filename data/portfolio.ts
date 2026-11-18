/** Content shared by the portfolio and its project detail pages. */
export const portfolio = {
  name: "Vinsen Ambar",
  email: "vinsenap@gmail.com",
  linkedin: "https://www.linkedin.com/in/vinsenambar/",
  instagram: "https://www.instagram.com/vinsen.ambar/",
  resume: "/resume/Vinsen-Ambar-CV-2026.pdf",
};

export const projectCategories = ["Porting", "Gamification", "Software"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type PortfolioProject = {
  slug: string;
  title: string;
  category: ProjectCategory;
};

/**
 * Each project has a corresponding image in public/images/projects/<slug>.webp.
 * Add the matching image before adding a new project to this array.
 */
export const projects: PortfolioProject[] = [
  { slug: "arc-runner", title: "Arc Runner", category: "Porting" },
  { slug: "beneath-oresa", title: "Beneath Oresa", category: "Porting" },
  { slug: "republic-of-pirates", title: "Republic of Pirates", category: "Porting" },
  { slug: "discounty", title: "Discounty", category: "Porting" },
  { slug: "tormented-souls-2", title: "Tormented Souls 2", category: "Porting" },
  { slug: "maid-of-sker-vr", title: "Maid of Sker VR", category: "Porting" },
  { slug: "astra-virtue", title: "Astra Virtue", category: "Gamification" },
  { slug: "vidio-arcade", title: "Vidio Arcade", category: "Gamification" },
  { slug: "adobe-experience-manager", title: "Adobe Experience Manager", category: "Software" },
  {
    slug: "samsung-website-maintenance-development",
    title: "Samsung Website Maintenance and Development",
    category: "Software",
  },
];
