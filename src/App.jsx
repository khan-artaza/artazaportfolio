import { useEffect, useState } from "react";

const skills = [
  {
    number: "01",
    title: "Frontend",
    description: "Interfaces that feel fast, fluid, and considered on every screen.",
    items: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend",
    description: "Clean server-side foundations for useful, dependable products.",
    items: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
  },
  {
    number: "03",
    title: "Workflow",
    description: "Practical tools for shipping, iterating, and collaborating.",
    items: ["Git", "GitHub", "VS Code", "npm"],
  },
];

const orbitSkills = [
  "React",
  "Node",
  "MongoDB",
  "Express",
  "REST",
  "Git",
  "CSS",
  "JS",
];

const projects = [
  {
    index: "01",
    name: "MovieShelf",
    label: "Full-stack movie discovery",
    description:
      "A responsive movie and TV browsing experience powered by real-time TMDB and OMDB data, designed around fast discovery and a clean cinematic interface.",
    tags: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
    live: "https://movie-shelf-frontend.vercel.app/",
    frontend: "https://github.com/khan-artaza/MovieShelf-Frontend",
    backend: "https://github.com/khan-artaza/MovieShelf-Backend",
    theme: "movie",
  },
  {
    index: "02",
    name: "ReLayer",
    label: "Modern UI experience",
    description:
      "A polished, UI-led React application built with reusable components and client-side routing, created during a fast-moving hackathon environment.",
    tags: ["React", "Component Architecture", "Routing", "Responsive UI"],
    live: "https://hackathon-project-artaza.vercel.app/",
    frontend: "https://github.com/khan-artaza/hackathonProject",
    theme: "relayer",
  },
];

const certifications = [
  {
    year: "Credential",
    name: "Complete Web Development Course",
    issuer: "Udemy",
    link: "https://udemy-certificate.s3.amazonaws.com/pdf/UC-0f95341a-94ea-484f-9917-86c6b6b44942.pdf",
  },
  {
    year: "Credential",
    name: "Job Ready Cohort",
    issuer: "Sheryians Coding School",
    link: "https://drive.google.com/file/d/15CNdUUwClTjWSsUUwWUOL284-VpOyu2T/view",
  },
  {
    year: "Credential",
    name: "Hackathon Participation",
    issuer: "Sheryians Coding School",
    link: "https://drive.google.com/file/d/1gwGAgM_w_E_ZDZksNT93pIVrr01t35ku/view",
  },
];

function Icon({ name, size = 18 }) {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    external: (
      <>
        <path d="M15 3h6v6" />
        <path d="M10 14 21 3" />
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      </>
    ),
    github: (
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.3 4 5 5 0 0 0 19.1.5S18 0 15 2a13.4 13.4 0 0 0-7 0C5-.1 3.9.5 3.9.5A5 5 0 0 0 3.7 4a5.4 5.4 0 0 0-1.5 3.7c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4m-4-7.5C1 13.5.5 12 .5 12" />
    ),
    mail: (
      <>
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-10 6L2 7" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7 12.8 12.8 0 0 0 .7 2.8 2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5 12.8 12.8 0 0 0 2.8.7 2 2 0 0 1 1.8 2.1Z" />
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </>
    ),
    download: (
      <>
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 21h14" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {paths[name]}
    </svg>
  );
}

function SectionLabel({ number, children }) {
  return (
    <div className="section-label reveal">
      <span>{number}</span>
      <div className="section-label__line" />
      <p>{children}</p>
    </div>
  );
}

function ProjectVisual({ theme }) {
  if (theme === "movie") {
    return (
      <div className="project-visual project-visual--movie" aria-hidden="true">
        <div className="visual-topbar">
          <span className="visual-logo">MS</span>
          <span />
          <span />
          <span />
        </div>
        <div className="visual-copy">
          <small>NOW DISCOVERING</small>
          <strong>Stories worth<br />watching.</strong>
          <i />
        </div>
        <div className="poster-row">
          <div className="poster poster--one"><span>01</span></div>
          <div className="poster poster--two"><span>02</span></div>
          <div className="poster poster--three"><span>03</span></div>
        </div>
        <div className="visual-glow" />
      </div>
    );
  }

  return (
    <div className="project-visual project-visual--relayer" aria-hidden="true">
      <div className="layer layer--back">
        <span>RE</span>
        <i />
      </div>
      <div className="layer layer--mid">
        <div className="layer-menu" />
        <div className="layer-title">Design.<br />Develop.<br />Repeat.</div>
      </div>
      <div className="layer layer--front">
        <span>R</span>
        <div>
          <small>DIGITAL EXPERIENCE</small>
          <strong>Ideas in<br />motion.</strong>
        </div>
      </div>
      <div className="relayer-orbit" />
    </div>
  );
}

function ProjectCard({ project }) {
  function handleTilt(event) {
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    card.style.setProperty("--rotate-x", `${y * -5}deg`);
    card.style.setProperty("--rotate-y", `${x * 7}deg`);
    card.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`);
    card.style.setProperty("--glow-y", `${(y + 0.5) * 100}%`);
  }

  function resetTilt(event) {
    event.currentTarget.style.setProperty("--rotate-x", "0deg");
    event.currentTarget.style.setProperty("--rotate-y", "0deg");
  }

  return (
    <article
      className="project-card reveal"
      onMouseMove={handleTilt}
      onMouseLeave={resetTilt}
    >
      <ProjectVisual theme={project.theme} />
      <div className="project-content">
        <div className="project-heading">
          <span>{project.index}</span>
          <div>
            <p>{project.label}</p>
            <h3>{project.name}</h3>
          </div>
        </div>
        <p className="project-description">{project.description}</p>
        <div className="tag-list">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-links">
          <a href={project.live} target="_blank" rel="noreferrer">
            View live <Icon name="external" />
          </a>
          <a href={project.frontend} target="_blank" rel="noreferrer">
            Code <Icon name="github" />
          </a>
          {project.backend && (
            <a href={project.backend} target="_blank" rel="noreferrer">
              Backend <Icon name="github" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["interfaces", "experiences", "full-stack apps"];

  useEffect(() => {
    const root = document.documentElement;
    const handlePointer = (event) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll-progress", max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener("pointermove", handlePointer);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = window.setInterval(
      () => setRoleIndex((index) => (index + 1) % roles.length),
      2400,
    );
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="noise" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true" />

      <header className={menuOpen ? "site-header menu-active" : "site-header"}>
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Artaza Shameen home">
          <span>A</span>S
        </a>
        <nav className={menuOpen ? "nav is-open" : "nav"} aria-label="Main navigation">
          {["About", "Skills", "Projects", "Journey"].map((item, index) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              <span>0{index + 1}</span>
              {item}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <Icon name="arrow" />
          </a>
        </nav>
        <button
          className={menuOpen ? "menu-button is-open" : "menu-button"}
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orb hero-orb--one" aria-hidden="true" />
          <div className="hero-orb hero-orb--two" aria-hidden="true" />

          <div className="hero-copy">
            <div className="availability reveal is-visible">
              <i />
              Available for opportunities
            </div>
            <p className="hero-kicker reveal is-visible">Full-stack developer / India</p>
            <h1 className="reveal is-visible">
              I build
              <span className="outline-word" key={roles[roleIndex]}>
                {roles[roleIndex]}
              </span>
              <em>that click.</em>
            </h1>
            <p className="hero-intro reveal is-visible">
              I&apos;m Artaza, a BCA graduate turning ideas into responsive,
              engaging web products with React, Node.js, and a sharp eye for UI.
            </p>
            <div className="hero-actions reveal is-visible">
              <a className="button button--primary" href="#projects">
                Explore my work <Icon name="arrow" />
              </a>
              <a className="button button--ghost" href="/artaza-shameen-resume.pdf" download>
                Resume <Icon name="download" />
              </a>
            </div>
          </div>

          <div className="code-card reveal is-visible" aria-label="Developer profile card">
            <div className="code-card__bar">
              <div><i /><i /><i /></div>
              <span>artaza.js</span>
              <small>● LIVE</small>
            </div>
            <div className="code-card__body">
              <span className="line-number">01</span>
              <code><b>const</b> developer = {"{"}</code>
              <span className="line-number">02</span>
              <code>&nbsp;&nbsp;name: <i>&quot;Artaza Shameen&quot;</i>,</code>
              <span className="line-number">03</span>
              <code>&nbsp;&nbsp;focus: <i>&quot;Full Stack&quot;</i>,</code>
              <span className="line-number">04</span>
              <code>&nbsp;&nbsp;tools: [<i>&quot;React&quot;</i>, <i>&quot;Node&quot;</i>],</code>
              <span className="line-number">05</span>
              <code>&nbsp;&nbsp;curiosity: <b>true</b>,</code>
              <span className="line-number">06</span>
              <code>&nbsp;&nbsp;coffee: <i>&quot;probably&quot;</i></code>
              <span className="line-number">07</span>
              <code>{"}"};</code>
              <span className="line-number">08</span>
              <code className="typing">developer.buildSomethingGreat();</code>
            </div>
            <div className="code-card__status">
              <span>STATUS</span>
              <strong><i /> Ready to create</strong>
            </div>
          </div>

          <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
            <span>Scroll to explore</span>
            <i />
          </a>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[...Array(2)].map((_, group) => (
              <div className="marquee__group" key={group}>
                <span>React</span><i />
                <span>Node.js</span><i />
                <span>Responsive UI</span><i />
                <span>REST APIs</span><i />
                <span>MongoDB</span><i />
                <span>Open to work</span><i />
              </div>
            ))}
          </div>
        </div>

        <section className="section about" id="about">
          <SectionLabel number="01">About me</SectionLabel>
          <div className="about-layout">
            <div className="about-statement reveal">
              <p>
                Curious by nature.<br />
                <span>Developer by choice.</span>
              </p>
            </div>
            <div className="about-copy reveal">
              <p>
                I&apos;m a BCA graduate from Hazaribagh who enjoys the whole path
                from a rough idea to a working product. My sweet spot is where
                thoughtful interfaces meet dependable code.
              </p>
              <p>
                I&apos;m looking for an opportunity to learn in the real world,
                contribute with energy, and build technology people genuinely
                enjoy using.
              </p>
              <a className="text-link" href="#contact">
                Start a conversation <Icon name="arrow" />
              </a>
            </div>
            <div className="about-metrics reveal">
              <div>
                <strong>2+</strong>
                <span>Shipped<br />projects</span>
              </div>
              <div>
                <strong>9+</strong>
                <span>Core<br />technologies</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Ready to<br />keep learning</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section skills" id="skills">
          <SectionLabel number="02">Capabilities</SectionLabel>
          <div className="section-heading reveal">
            <h2>My digital<br /><span>toolbox.</span></h2>
            <p>
              A growing set of technologies I use to take products from concept
              to a responsive, working release.
            </p>
          </div>
          <div className="skills-layout">
            <div className="skill-cards">
              {skills.map((group) => (
                <article className="skill-card reveal" key={group.title}>
                  <div className="skill-card__top">
                    <span>{group.number}</span>
                    <i />
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <div className="skill-pills">
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
            <div className="skill-orbit reveal" aria-hidden="true">
              <div className="orbit-ring orbit-ring--outer" />
              <div className="orbit-ring orbit-ring--inner" />
              <div className="orbit-core">
                <span>AS</span>
                <small>BUILD<br />LEARN<br />REPEAT</small>
              </div>
              <div className="orbit-items">
                {orbitSkills.map((skill, index) => (
                  <span
                    className="orbit-item"
                    style={{ "--index": index, "--count": orbitSkills.length }}
                    key={skill}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <SectionLabel number="03">Selected work</SectionLabel>
          <div className="section-heading section-heading--projects reveal">
            <h2>Built with<br /><span>intent.</span></h2>
            <p>Two projects. Different problems. One obsession with the details.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => <ProjectCard project={project} key={project.name} />)}
          </div>
        </section>

        <section className="section journey" id="journey">
          <SectionLabel number="04">The journey</SectionLabel>
          <div className="journey-layout">
            <div className="journey-heading reveal">
              <h2>Learning,<br /><span>then doing.</span></h2>
              <p>
                Formal foundations, practical courses, and a lot of curiosity
                in between.
              </p>
            </div>
            <div className="timeline">
              <article className="timeline-item reveal">
                <div className="timeline-year">2022 — 2025</div>
                <div className="timeline-dot" />
                <div>
                  <span>Education</span>
                  <h3>Bachelor of Computer Applications</h3>
                  <p>Vinoba Bhave University · Hazaribagh, Jharkhand</p>
                </div>
              </article>
              <article className="timeline-item reveal">
                <div className="timeline-year">2021</div>
                <div className="timeline-dot" />
                <div>
                  <span>Senior Secondary</span>
                  <h3>Class XII · CBSE</h3>
                  <p>Vivekananda Central School · Hazaribagh</p>
                </div>
              </article>
              <article className="timeline-item reveal">
                <div className="timeline-year">2019</div>
                <div className="timeline-dot" />
                <div>
                  <span>Secondary</span>
                  <h3>Class X · CBSE</h3>
                  <p>St. Augustine&apos;s High School · Hazaribagh</p>
                </div>
              </article>
            </div>
          </div>

          <div className="certificates">
            <div className="certificates-title reveal">
              <span>Extra miles</span>
              <h3>Certifications</h3>
            </div>
            {certifications.map((certificate, index) => (
              <a
                className="certificate-row reveal"
                href={certificate.link}
                target="_blank"
                rel="noreferrer"
                key={certificate.name}
              >
                <span>0{index + 1}</span>
                <div>
                  <h4>{certificate.name}</h4>
                  <p>{certificate.issuer}</p>
                </div>
                <small>{certificate.year}</small>
                <Icon name="external" />
              </a>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-orbit" aria-hidden="true">
            <span>AVAILABLE · LET&apos;S BUILD · AVAILABLE · LET&apos;S BUILD · </span>
          </div>
          <div className="contact-copy reveal">
            <span className="contact-eyebrow"><i /> Have a role or idea in mind?</span>
            <h2>Let&apos;s make<br /><em>something real.</em></h2>
            <a className="contact-email" href="mailto:artazashameen527@gmail.com">
              artazashameen527@gmail.com <Icon name="arrow" size={24} />
            </a>
          </div>
          <div className="contact-details reveal">
            <a href="tel:+919579741255"><Icon name="phone" /> +91 95797 41255</a>
            <span><Icon name="location" /> Hazaribagh, Jharkhand</span>
            <a href="https://github.com/khan-artaza" target="_blank" rel="noreferrer">
              <Icon name="github" /> github.com/khan-artaza
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#top" aria-label="Back to top"><span>A</span>S</a>
        <p>Designed &amp; developed by Artaza Shameen.</p>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
