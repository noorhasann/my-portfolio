"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Trophy,
} from "lucide-react";
import { Header } from "@/components/Header";
import { SkillIcon } from "@/components/SkillIcon";
import { ProjectMockup } from "@/components/ProjectMockup";
import { ContribGraph } from "@/components/ContribGraph";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "@/data/portfolio";

export default function HomePage() {
  const [openJobs, setOpenJobs] = useState<Record<string, boolean>>({
    qskill: true,
  });
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal--in");
          }
        });
      },
      { threshold: 0.08 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      lenis.destroy();
    };
  }, []);

  const toggleJob = (id: string) => {
    setOpenJobs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      <Header />
      <main className="site">
        {/* HERO */}
        <section className="hero">
          <div className="container">
            <div className="eyebrow">{PROFILE.location}</div>

            <h1 className="hero__title">
              {PROFILE.firstName}
              <br />
              {PROFILE.lastName}
            </h1>

            <p className="hero__lead">
              {PROFILE.heroLeadPre}
              <strong>{PROFILE.heroLeadBold}</strong>
              {PROFILE.heroLeadPost}
            </p>

            <div className="hero__actions">
              <a href="#work" className="cta">
                <span>See the work</span>
                <span className="cta__circle">
                  <ArrowRight size={16} />
                </span>
              </a>

              <Link href="/canvas" className="ghost">
                <span className="ghost__dot" />
                <span>There&apos;s a far more fun version of this</span>
                <span className="pill-badge">highly recommended</span>
              </Link>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="band" id="about">
          <div className="container">
            <div className="eyebrow">ABOUT</div>
            <h2 className="section-heading">Hi there!</h2>

            <div className="about-grid reveal reveal--in">
              <div className="portrait-card">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.fullName}
                  width={320}
                  height={400}
                />
                <span className="portrait-tag">@{PROFILE.handle}</span>
              </div>

              <div className="about-copy">
                <p className="about-copy__lead">{PROFILE.aboutLead}</p>
                {PROFILE.aboutParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TOOLBOX / SKILLS */}
        <section className="band" id="skills">
          <div className="container">
            <div className="eyebrow">TOOLBOX</div>
            <h2 className="section-heading">What I build with</h2>

            <div className="skill-rows reveal">
              {SKILLS.map((group) => (
                <div className="skill-row" key={group.category}>
                  <div className="skill-row__label">{group.category}</div>
                  <div className="skill-row__pills">
                    {group.items.map((item) => (
                      <span className="skill-pill" key={item.name}>
                        {item.icon && <SkillIcon name={item.icon} />}
                        <span>{item.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="band" id="experience">
          <div className="container">
            <div className="eyebrow">EXPERIENCE</div>
            <h2 className="section-heading">Where I&apos;ve been</h2>

            <div className="jobs">
              {EXPERIENCES.map((job) => {
                const isOpen = Boolean(openJobs[job.id]);
                return (
                  <article className="job reveal" key={job.id}>
                    <button
                      type="button"
                      className="job__head"
                      onClick={() => toggleJob(job.id)}
                      aria-expanded={isOpen}
                    >
                      <div>
                        <div className="job__meta">
                          <strong>{job.period}</strong> · {job.location}
                        </div>
                        <h3 className="job__title">
                          {job.role} — {job.company}
                        </h3>
                      </div>
                      {isOpen ? (
                        <ChevronUp size={20} />
                      ) : (
                        <ChevronDown size={20} />
                      )}
                    </button>

                    {isOpen && (
                      <div className="job__body">
                        <p className="job__summary">{job.summary}</p>
                        <ul className="job__bullets">
                          {job.bullets.map((b, i) => (
                            <li key={i}>
                              <strong>{b.lead}</strong> {b.text}{" "}
                              {b.highlight && <mark>{b.highlight}</mark>}.
                            </li>
                          ))}
                        </ul>
                        <div className="tag-list">
                          {job.tags.map((t) => (
                            <span className="tag" key={t}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="band" id="work">
          <div className="container">
            <div className="eyebrow">SELECTED WORK</div>
            <h2 className="section-heading">Four things worth opening</h2>

            <div className="cases">
              {PROJECTS.map((project, idx) => (
                <article
                  key={project.slug}
                  className={`case reveal ${
                    idx % 2 === 1 ? "case--reverse" : ""
                  }`}
                >
                  <Link
                    href={`/work/${project.slug}`}
                    className="case__media case__frame"
                    aria-label={`Open ${project.title} write-up`}
                  >
                    <ProjectMockup variant={project.previewVariant} />
                  </Link>

                  <div className="case__info">
                    <div className="case__index">
                      {project.index} / {project.year} · {project.kind}
                    </div>
                    <h3 className="case__title">{project.title}</h3>
                    <p className="case__tagline">{project.tagline}</p>
                    <p className="case__desc">{project.description}</p>

                    {project.badge && (
                      <div className="case__award">
                        <Trophy size={14} />
                        <span>{project.badge}</span>
                      </div>
                    )}

                    <div className="tag-list">
                      {project.tags.map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="case__actions">
                      <Link
                        href={`/work/${project.slug}`}
                        className="pill-btn"
                      >
                        Read the write-up <ArrowRight size={15} />
                      </Link>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pill-btn"
                      >
                        GitHub <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <ContribGraph />
          </div>
        </section>

        {/* EDUCATION, CERTIFICATIONS & LANGUAGES */}
        <section className="band band--alt">
          <div className="container">
            <div className="eyebrow">THE REST OF IT</div>
            <h2 className="section-heading">
              Education, certifications, languages
            </h2>

            <div className="rest-stack">
              <div className="rest-card reveal">
                <div className="rest-card__eyebrow">EDUCATION</div>
                {EDUCATION.map((ed) => (
                  <div className="rest-row" key={ed.degree}>
                    <div>
                      <h3 className="rest-row__title">{ed.degree}</h3>
                      <p className="rest-row__sub">{ed.institution}</p>
                    </div>
                    <span className="rest-row__meta">{ed.meta}</span>
                  </div>
                ))}
              </div>

              <div className="rest-card reveal">
                <div className="rest-card__eyebrow">CERTIFICATIONS</div>
                {CERTIFICATIONS.map((cert) => (
                  <div className="rest-row" key={cert.title}>
                    <div>
                      <h3 className="rest-row__title">{cert.title}</h3>
                      <p className="rest-row__sub">
                        {cert.issuer}
                        {cert.year ? ` · ${cert.year}` : ""}
                      </p>
                    </div>
                    {cert.highlight && (
                      <span className="pill-badge">{cert.highlight}</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="rest-card reveal">
                <div className="rest-card__eyebrow">LANGUAGES</div>
                <div className="tag-list">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang}
                      className="skill-pill"
                      style={{ fontWeight: 600 }}
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT + CANVAS PROMO */}
        <section className="band" id="contact">
          <div className="container">
            <h2 className="contact__title">
              Let&apos;s build
              <br />
              something.
            </h2>
            <p className="contact__lead">
              Seeking Software Engineering &amp; Backend Engineering internships
              — open for cool builds and interesting AI or API problems. The
              fastest way to reach me is email, I answer all of them.
            </p>

            <a
              href={`mailto:${PROFILE.email}`}
              className="contact__email"
            >
              {PROFILE.email}
            </a>

            <div className="contact__pills">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn"
              >
                GitHub <ArrowUpRight size={15} />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-btn"
              >
                LinkedIn <ArrowUpRight size={15} />
              </a>
              <Link href="/resume/NoorhasanCV.pdf"  download="NoorhasanCV.pdf" className="pill-btn">
                Résumé <ArrowDown size={15} />
              </Link>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="pill-btn"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div className="desk-promo reveal" id="desk">
              <div className="desk-promo__copy">
                <h3>Oh, and this page is the boring half.</h3>
                <p>
                  The main portfolio is finished. This one is a little less
                  serious. There&apos;s an infinite draggable canvas, window
                  cards, a macOS-style dock, 20 themes, and an interactive
                  command palette.
                </p>
                <p>
                  Drag cards around, zoom the desk, or hit Cmd/Ctrl+K to jump
                  anywhere.
                </p>
              </div>

              <div className="desk-promo__cta">
                <Link href="/canvas" className="pill-btn pill-btn--accent">
                  Open the canvas <ArrowRight size={16} />
                </Link>
                <span className="desk-promo__hint">Desktop recommended.</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot">
        <div className="container foot__inner">
          <span>
            {PROFILE.fullName} · {PROFILE.locationFull}
          </span>
          <span>Thanks for scrolling all the way down :)</span>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          className="back-top"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}
