import { ProfileIntroV3 } from "@/components/ProfileIntroV3";
import { AboutSocialResume } from "@/components/AboutSocialResume";
import { ArrowUpRight, Spark } from "@/components/Decorations";
import { KeySkillsSection } from "@/components/KeySkillsSection";
import { Header } from "@/components/Header";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectGallery } from "@/components/ProjectGallery";
import { projects, projectCategories } from "@/data/portfolio";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}


export default function HomePage() {

  return (
    <main id="home">
      <Header />
      <ProfileIntroV3 />
      <section className="about-section about-landing" id="about" aria-labelledby="about-heading">
        <div className="shell">
          <div className="about-grid">
            <div className="about-copy">
              <h1 id="about-heading" className="about-name">Vinsensius Widi<br />Ambar Pasujati</h1>
              <p className="about-alias">Known As <strong>Vinsen Ambar</strong></p>
              <AboutSocialResume />
              <p className="about-lead">I am a Quality Assurance Professional with hands on experience in testing games across multiple consoles and platforms, as well as software applications. My expertise spans Game QA and Software QA, with a strong focus on product quality, functionality, user experience, and problem solving throughout the process. Beyond technical QA, I am eager to expand my experience in team collaboration, project coordination, and Product Management. My long term goal is to grow into a Product Management, combining my QA background, analytical mindset, and understanding of user experience to help build products that deliver meaningful value.</p>
              <div className="about-actions">
                <a href="#projects" className="button button-dark">Explore my projects <span className="button-icon"><ArrowUpRight /></span></a>
                </div>
              <div className="about-microline"><span>SEMESTA WITHOUT EMES IT'S JUST STA</span></div>
            </div>
            <div className="about-visual" role="img" aria-label="Portrait of Vinsen Ambar">
              <div className="about-ring about-ring-a" /><div className="about-ring about-ring-b" /><div className="about-ring about-ring-c" />
            </div>
          </div>

        </div>
      </section>

      <ExperienceSection />

      <section className="work-section" id="projects" aria-labelledby="work-heading">
        <div className="shell">
          <div className="work-heading section-heading">
            <div><Eyebrow>PROJECT</Eyebrow><h2 id="work-heading">Explore my<br /><span>projects.</span></h2></div>
            <div className="work-project-count"><strong>{String(projects.length).padStart(2, "0")}</strong><span>PROJECTS ACROSS<br />{projectCategories.length} CATEGORIES</span></div>
          </div>
          <ProjectGallery />
        </div>
      </section>

      <KeySkillsSection />

      <section className="principles-section" aria-labelledby="principles-heading">
        <div className="shell principles-grid">
          <div className="principles-left"><Eyebrow>THE PHILOSOPHY</Eyebrow><h2 id="principles-heading">One Simple<br /><span>Philosophy.</span></h2></div>
          <div className="principles-right"><span className="quote-mark">“</span><blockquote>“Quality doesn’t begin and end with the product. It begins with the environment in which the product is made.”</blockquote><div className="principles-divider" /><span className="principles-signature">Mark Marchesini / Quality Mindset</span></div>
        </div>
      </section>

      <section className="contact-area" id="contact" aria-labelledby="contact-heading">
        <div className="shell">
          <div className="contact-panel">
            <div className="contact-glow" />
            <Spark className="contact-spark" />
            <h2 id="contact-heading">THANK YOU<br /></h2>
            <h3>FOR TAKING THE TIME TO VISIT MY PORTFOLIO</h3>
            <p>Let’s Connect and Start the conversation.</p>
          </div>

          <footer className="site-footer">
            <div className="footer-bottom"><span>© {new Date().getFullYear()} VINSEN AMBAR. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP ↑</a></div>
          </footer>
        </div>
      </section>
    </main>
  );
}
