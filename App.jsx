import { useEffect, useMemo, useState } from "react";
import {
  contactLinks,
  experienceCards,
  navItems,
  projects,
  skillGroups,
  stats,
} from "./content";
import resumePdf from "./Rasala-Parashuram-Resume.pdf";

function App() {
  const [booting, setBooting] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [visibleStats, setVisibleStats] = useState(false);

  const embers = useMemo(
    () =>
      Array.from({ length: 18 }, (_, index) => ({
        id: index,
        left: `${5 + index * 5.2}%`,
        duration: `${10 + (index % 5) * 2}s`,
        delay: `${(index % 6) * 0.75}s`,
      })),
    [],
  );

  useEffect(() => {
    const timeout = window.setTimeout(() => setBooting(false), 2200);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const revealNodes = document.querySelectorAll("[data-reveal]");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.18 },
    );

    revealNodes.forEach((node) => revealObserver.observe(node));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    const sectionNodes = document.querySelectorAll("section[id]");
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0.1 },
    );

    sectionNodes.forEach((node) => sectionObserver.observe(node));
    return () => sectionObserver.disconnect();
  }, []);

  useEffect(() => {
    const statsNode = document.getElementById("stats-grid");
    if (!statsNode) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleStats(true);
          }
        });
      },
      { threshold: 0.3 },
    );

    observer.observe(statsNode);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-shell">
      <BootSequence active={booting} />
      <AmbientBackground embers={embers} />

      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">RP</span>
          <span className="brand-copy">
            <span className="brand-title">Rasala Parashuram</span>
            <span className="brand-subtitle">Software Engineer</span>
          </span>
        </a>

        <nav className="nav">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "nav-link active" : "nav-link"}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="cta cta-small" href={resumePdf} download>
          Download Resume
        </a>
      </header>

      <main>
        <section id="home" className="hero section">
          <div className="hero-grid">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow">Drop Zone: Enterprise Integrations</p>
              <h1>
                Rasala <span>Parashuram</span>
              </h1>
              <p className="hero-role">Software Engineer</p>
              <p className="hero-tagline">
                Turning complex systems into simple solutions.
              </p>
              <p className="hero-summary">
                Software Engineer with 4+ years of experience specializing in
                MuleSoft, IBM Integration Bus, scalable APIs, and backend systems
                built for enterprise-level performance.
              </p>

              <div className="hero-actions">
                <a className="cta" href="#projects">
                  View Missions
                </a>
                <a className="ghost-btn" href={resumePdf} download>
                  Download Intel Pack
                </a>
              </div>

              <ul className="hero-highlights">
                <li>Mule 4 and IBM IIB / ACE specialist</li>
                <li>REST APIs, backend services, and workflow automation</li>
                <li>Focused on scalable, efficient, real-world solutions</li>
              </ul>
            </div>

            <div className="hero-visual" data-reveal>
              <div className="visual-frame">
                <div className="scanline" />
                <div className="avatar-panel">
                  <span className="avatar-tag">Active Operator</span>
                  <div className="avatar-halo" />
                  <div className="avatar-silhouette">
                    <div className="helmet" />
                    <div className="torso" />
                  </div>
                </div>
                <div className="visual-stats">
                  <div>
                    <span>Specialty</span>
                    <strong>Integrations</strong>
                  </div>
                  <div>
                    <span>Focus</span>
                    <strong>APIs & Backend</strong>
                  </div>
                  <div>
                    <span>Status</span>
                    <strong>Mission Ready</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="stats-grid" className="stats-grid" data-reveal>
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={visibleStats ? "stat-card animate" : "stat-card"}
                style={{ transitionDelay: `${index * 140}ms` }}
              >
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="section">
          <SectionHeader
            kicker="Mission Brief"
            title="About Me"
            subtitle="A systems-focused engineer who enjoys turning integration complexity into stable, efficient digital experiences."
          />

          <div className="about-grid">
            <article className="panel reveal-card" data-reveal>
              <h3>Who I Am</h3>
              <p>
                I build enterprise-grade integrations, scalable APIs, and backend
                services that connect products, platforms, and business workflows
                without unnecessary complexity.
              </p>
              <p>
                My background is rooted in MuleSoft and IBM Integration Bus, with
                hands-on experience delivering reliable solutions for demanding
                environments where performance and stability matter.
              </p>
            </article>

            <article className="panel reveal-card" data-reveal>
              <h3>How I Work</h3>
              <p>
                I approach engineering like mission planning: understand the
                terrain, remove bottlenecks, and design flows that can scale under
                pressure.
              </p>
              <p>
                Whether it is API design, service orchestration, or system
                automation, I aim for clean architecture, dependable execution, and
                solutions that teams can actually maintain.
              </p>
            </article>
          </div>
        </section>

        <section id="skills" className="section">
          <SectionHeader
            kicker="Loadout"
            title="Skills"
            subtitle="Core tools, technologies, and battle-tested capabilities that define Parashuram's engineering toolkit."
          />

          <div className="skills-layout">
            {skillGroups.map((group) => (
              <article key={group.title} className="panel skill-panel" data-reveal>
                <div className="panel-topline">{group.title}</div>
                <div className="skill-list">
                  {group.items.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-meta">
                        <span>{skill.name}</span>
                        <strong>{skill.level}%</strong>
                      </div>
                      <div className="skill-track">
                        <span style={{ width: `${skill.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <SectionHeader
            kicker="Mission Archive"
            title="Projects"
            subtitle="A few representative delivery stories that highlight enterprise integrations, automation, and backend problem-solving."
          />

          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                key={project.title}
                className="project-card"
                data-reveal
                style={{ transitionDelay: `${index * 120}ms` }}
              >
                <div className="project-code">{project.code}</div>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <div className="impact-pill">{project.impact}</div>
                <div className="tag-row">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <SectionHeader
            kicker="Battle Log"
            title="Experience"
            subtitle="A career shaped by integration delivery, backend engineering, and practical solutions for high-stakes business systems."
          />

          <div className="timeline">
            {experienceCards.map((entry, index) => (
              <article
                key={entry.title}
                className="timeline-card"
                data-reveal
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <span className="timeline-index">0{index + 1}</span>
                <span className="timeline-badge">{entry.badge}</span>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <SectionHeader
            kicker="Open Channel"
            title="Contact"
            subtitle="Available for backend, integration, and API-focused opportunities. Reach out and let's build something dependable."
          />

          <div className="contact-shell panel" data-reveal>
            <div className="contact-copy">
              <h3>Ready To Team Up?</h3>
              <p>
                Looking for someone who can simplify enterprise integrations,
                stabilize backend workflows, and ship scalable systems with care.
              </p>
              <div className="contact-actions">
                <a className="cta" href="mailto:rasalaparashuram.dev@gmail.com">
                  Send Message
                </a>
                <a className="ghost-btn" href={resumePdf} download>
                  Download Resume
                </a>
              </div>
            </div>

            <div className="contact-list">
              {contactLinks.map((item) => (
                <a
                  key={item.label}
                  className="contact-card"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="contact-label">{item.label}</span>
                  <strong>{item.value}</strong>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionHeader({ kicker, title, subtitle }) {
  return (
    <div className="section-header" data-reveal>
      <p className="eyebrow">{kicker}</p>
      <h2>{title}</h2>
      <p className="section-subtitle">{subtitle}</p>
    </div>
  );
}

function AmbientBackground({ embers }) {
  return (
    <div className="ambient-layer" aria-hidden="true">
      <div className="grid-overlay" />
      <div className="vignette" />
      {embers.map((ember) => (
        <span
          key={ember.id}
          className="ember"
          style={{
            left: ember.left,
            animationDuration: ember.duration,
            animationDelay: ember.delay,
          }}
        />
      ))}
    </div>
  );
}

function BootSequence({ active }) {
  return (
    <div className={active ? "boot-sequence active" : "boot-sequence"}>
      <div className="boot-panel">
        <p>Initializing battleground interface</p>
        <h2>Rasala Parashuram</h2>
        <div className="boot-bar">
          <span />
        </div>
        <div className="boot-meta">
          <span>Portfolio sync</span>
          <span>Systems online</span>
        </div>
      </div>
    </div>
  );
}

export default App;
