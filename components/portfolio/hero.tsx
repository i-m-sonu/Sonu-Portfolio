import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";

type HeroProps = {
  name: string;
  intro: string;
  location: string;
  github: string;
  linkedin: string;
};

export function Hero({ name, intro, location, github, linkedin }: HeroProps) {
  return (
    <>
      <header className="site-header wrap">
        <a className="brand" href="#top" aria-label="Sonu Kumar home">
          <span className="brand-mark">
            S<span>.</span>K
          </span>
          <span className="brand-copy">
            SONU KUMAR <small>SOFTWARE ENGINEER</small>
          </span>
        </a>
        <nav aria-label="Main navigation" className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#work">PROJECTS</a>
          <a href="#experience">EXPERIENCE</a>
          <a className="nav-contact" href="#contact">
            LET&apos;S TALK <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>
      <main id="top">
        <section className="hero wrap" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="eyebrow-line" /> NAMASTE, WORLD{" "}
              {/* <span className="japanese">こんにちは世界</span> */}
            </div>
            <p className="hero-pre">
              CODING <span>/</span> CREATIVE THINKER
            </p>
            <h1 id="hero-heading">
              Sonu Kumar
              <br />
              <span>Engineer</span>
              {/* <br />
              CREATING
              <br />
              <span>IMPACT.</span> */}
            </h1>
            <p className="hero-description">{intro}</p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">
                EXPLORE MY WORK <ArrowDownRight size={18} />
              </a>
              <a className="text-button" href="#contact">
                GET IN TOUCH <ArrowUpRight size={16} />
              </a>
            </div>
            {/* <div className="hero-location">
              <MapPin size={15} />
              <span>BASED IN {location.toUpperCase()}</span>
            </div> */}
          </div>
          <div className="hero-art">
            <div className="art-top">
              {/* <span>THE DIGITAL RONIN</span> */}
              {/* <span>デジタル浪人</span> */}
            </div>
            <div
              className="art-image"
              role="img"
              aria-label="Cyberpunk city illustration with a lone figure beneath a torii gate"
            >
              <div className="art-overlay">
                {/* <span>創造</span> */}
                <small>
                  CREATE
                  <br />
                  WITHOUT
                  <br />
                  LIMITS.
                </small>
              </div>
            </div>
            <div className="art-bottom">
              {/* <span>CURIOUS BY DESIGN</span> */}
              {/* <span>IN / 001</span> */}
            </div>
          </div>
          <div className="hero-social">
            <span>FOLLOW THE JOURNEY</span>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name} on GitHub`}
            >
              GITHUB ↗
            </a>
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name} on LinkedIn`}
            >
              LINKEDIN ↗
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
