import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "@/components/Decorations";
import { Header } from "@/components/Header";
import { ProjectCover } from "@/components/ProjectCover";
import { projects } from "@/data/portfolio";
import { ProjectCaseStudy } from "@/components/ProjectCaseStudy";
import { projectCaseStudies } from "@/data/projectCaseStudies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);

  return {
    title: project ? `${project.title} | Vinsen Ambar` : "Project | Vinsen Ambar",
    description: project ? `Explore the ${project.title} project in Vinsen Ambar's ${project.category} portfolio.` : undefined,
    // Enable indexing after individual case-study information is verified.
    robots: { index: false, follow: false },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const caseStudy = projectCaseStudies[project.slug];
  const next = projects[(index + 1) % projects.length];

  return (
    <main id="home" className="project-detail-page">
      <Header home={false} />
      <div className="shell detail-shell">
        <nav className="detail-breadcrumb" aria-label="Breadcrumb">
          <Link href="/#projects">Projects</Link><span aria-hidden="true">/</span><span>{project.category}</span><span aria-hidden="true">/</span><strong>{project.title}</strong>
        </nav>

        <div className="detail-intro">
          <div>
            <span className="eyebrow">{project.category} / PROJECT {String(index + 1).padStart(2, "0")}</span>
            <h1>{project.title}<span className="detail-title-dot">.</span></h1>
          </div>
          {caseStudy?.summary?.trim() ? (
            <p>{caseStudy.summary}</p>
          ) : !caseStudy ? (
            <p>Project details will be added once they are ready to share.</p>
          ) : null}
        </div>

        <div className="detail-cover"><ProjectCover project={project} eager /></div>

        <div className="detail-information">
          <aside className="detail-aside">
            <span>PROJECT OVERVIEW</span>
            <div><small>CATEGORY</small><strong>{project.category}</strong></div>
            <div><small>PROJECT NAME</small><strong>{project.title}</strong></div>
            <div><small>CASE STUDY</small><strong>{caseStudy ? "Available" : "Details to be added"}</strong></div>
          </aside>

          <ProjectCaseStudy project={project} caseStudy={caseStudy} />
        </div>

        <div className="detail-navigation">
          <Link href="/#projects" className="detail-back">← &nbsp; ALL PROJECTS</Link>
          <Link href={`/projects/${next.slug}/`} className="detail-next"><span>NEXT PROJECT <strong>{next.title}</strong></span><span className="detail-next-icon"><ArrowUpRight /></span></Link>
        </div>
      </div>
    </main>
  );
}
