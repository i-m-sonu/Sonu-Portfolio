import {
  ArrowDownRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Layers3,
  Terminal,
} from "lucide-react";

type Project = {
  title: string;
  category: string;
  description: string;
  tech: string;
};
type Experience = {
  role: string;
  company: string;
  date: string;
  description: string;
};
type Skill = { category: string; items: string };
type SectionsProps = {
  about: string;
  projects: Project[];
  experience: Experience[];
  skills: Skill[];
  email: string;
  github: string;
  linkedin: string;
};

const icons = [Code2, Terminal, Cpu, Layers3];

export function Sections({
  about,
  projects,
  experience,
  skills,
  email,
  github,
  linkedin,
}: SectionsProps) {
  return (
    <>
      <div className="ticker" aria-label="Areas of interest">
        <div className="ticker-inner">
          <span>SOFTWARE DEVELOPMENT</span>
          <b>✳</b>
          <span>AI &amp; MACHINE LEARNING</span>
          <b>✳</b>
          <span>SYSTEMS THINKING</span>
          <b>✳</b>
          <span>BUILT WITH CURIOSITY</span>
        </div>
      </div>
      <section className="section wrap about-section" id="about">
        <div className="section-label">
          <span>01 / ABOUT</span>
          {/* <span className="section-jp">私について</span> */}
        </div>
        <div className="about-content">
          <h2>
            A LITTLE ABOUT <span>THE HUMAN</span>
            <br />
            BEHIND THE CODE<span className="red">.</span>
          </h2>
          <div className="about-details">
            <p>{about}</p>
            <div className="about-meta">
              <div>
                <small>EDUCATION</small>
                <strong>B.Tech, Computer Science</strong>
                <span>Chandigarh Engineering College</span>
              </div>
              <div>
                <small>MINDSET</small>
                <strong>Always learning.</strong>
                <span>Always building.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section wrap" id="work">
        <div className="section-heading">
          <div>
            <div className="section-label">
              <span>02 / SELECTED WORK</span>
              {/* <span className="section-jp">制作物</span> */}
            </div>
            <h2>
              IDEAS INTO <span>REALITY.</span>
            </h2>
          </div>
          <p>
            A collection of experiments, explorations,
            <br />
            and things built along the way.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article className="project-card" key={project.title}>
                <div className="project-top">
                  <span>{project.category}</span>
                  <ArrowUpRight size={19} />
                </div>
                <div className="project-icon">
                  <Icon size={36} strokeWidth={1} />
                  <span>0{index + 1}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech">{project.tech}</div>
              </article>
            );
          })}
        </div>
      </section>
      <section className="section wrap experience-section" id="experience">
        <div>
          <div className="section-label">
            <span>03 / THE JOURNEY</span>
            {/* <span className="section-jp">経験</span> */}
          </div>
          <h2>
            LEARNING
            <br />
            <span>BY DOING.</span>
          </h2>
          <p className="section-intro">
            Every experience is another opportunity to get better at the craft.
          </p>
        </div>
        <div className="experience-list">
          {experience.map((item) => (
            <article className="experience-item" key={item.company}>
              <div>
                <span className="experience-date">{item.date}</span>
                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </div>
              <ArrowUpRight size={20} />
            </article>
          ))}
        </div>
      </section>
      <section className="section wrap skills-section" id="skills">
        <div className="section-heading">
          <div>
            <div className="section-label">
              <span>04 / THE TOOLKIT</span>
              {/* <span className="section-jp">技術</span> */}
            </div>
            <h2>
              TOOLS OF <span>THE TRADE.</span>
            </h2>
          </div>
          <p>Always adding new tools to the arsenal.</p>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-group" key={skill.category}>
              <h3>{skill.category}</h3>
              <p>{skill.items}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="contact-section" id="contact">
        <div className="wrap contact-inner">
          <div>
            <div className="section-label">
              <span>05 / WHAT&apos;S NEXT?</span>
              {/* <span className="section-jp">繋がりましょう</span> */}
            </div>
            <h2>
              LET&apos;S BUILD
              <br />
              <span>SOMETHING</span>
              <br />
              MEANINGFUL<span className="red">.</span>
            </h2>
          </div>
          <div className="contact-copy">
            <p>
              Have an idea, an opportunity, or just want to say hello? My inbox
              is always open.
            </p>
            <a className="primary-button" href={`mailto:${email}`}>
              SAY HELLO <ArrowDownRight size={18} />
            </a>
            <a className="contact-email" href={`mailto:${email}`}>
              {email} <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </section>
      <footer className="wrap footer">
        <a className="brand-mark" href="#top">
          S<span>.</span>K
        </a>
        <p>DESIGNED WITH CURIOSITY. BUILT WITH INTENT.</p>
        <div>
          <a href={github} target="_blank" rel="noreferrer">
            GITHUB ↗
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer">
            LINKEDIN ↗
          </a>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </>
  );
}
