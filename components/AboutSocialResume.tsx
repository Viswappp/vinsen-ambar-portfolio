import styles from "./AboutSocialResume.module.css";
import { portfolio } from "@/data/portfolio";

/**
 * Contact shortcuts for the About Me header.
 * The resume URL points to public/resume/Vinsen-Ambar-CV-2026.pdf.
 * All links are real anchors; no client-side JavaScript is required.
 */
const socialLinks = [
  {
    title: "LinkedIn",
    href: portfolio.linkedin,
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3" />
        <path d="M7.3 10.1v7.2M7.3 7.15v.13M11.4 17.3v-7.2M11.4 13.2c0-2.1 1.3-3.1 3-3.1 1.9 0 2.9 1.2 2.9 3.2v4" />
      </svg>
    ),
  },
  {
    title: "Instagram",
    href: portfolio.instagram,
    external: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.7" y="2.7" width="18.6" height="18.6" rx="5.4" />
        <circle cx="12" cy="12" r="4.15" />
        <circle cx="17.65" cy="6.7" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Email",
    href: `mailto:${portfolio.email}`,
    external: false,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.4" y="4.8" width="19.2" height="14.4" rx="2.3" />
        <path d="m3.5 6.3 8.5 6.4 8.5-6.4" />
      </svg>
    ),
  },
] as const;

export function AboutSocialResume() {
  return (
    <div className={styles.row} aria-label="Social media and resume">
      <nav className={styles.socials} aria-label="Vinsen Ambar's social profiles">
        {socialLinks.map((link) => (
          <a
            key={link.title}
            className={styles.socialLink}
            href={link.href}
            aria-label={link.title === "Email" ? `Send email to ${portfolio.email}` : `Visit Vinsen Ambar on ${link.title}`}
            title={link.title}
            {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {link.icon}
            <span>{link.title}</span>
          </a>
        ))}
      </nav>

      <a
        className={styles.resumeLink}
        href={portfolio.resume}
        target="_blank"
        rel="noopener noreferrer"
        type="application/pdf"
        aria-label="View Vinsen Ambar's resume PDF in a new tab"
      >
        <svg className={styles.documentIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 2.8h8l4 4V21H6a2 2 0 0 1-2-2V4.8a2 2 0 0 1 2-2Z" />
          <path d="M14 2.8v4.7h4M8 12h7M8 16h7" />
        </svg>
        <span>View Resume</span>
        <svg className={styles.arrowIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </a>
    </div>
  );
}
