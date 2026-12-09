"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Trophy,
} from "lucide-react";
import { ProjectItem, PROFILE } from "@/data/portfolio";
import { ProjectMockup } from "./ProjectMockup";

export function WorkDetailClient({ project }: { project: ProjectItem }) {
  const [slide, setSlide] = useState(0);
  const slides = project.details.slides;

  const prev = () => setSlide((s) => (s - 1 + slides.length) % slides.length);
  const next = () => setSlide((s) => (s + 1) % slides.length);

  return (
    <main className="site" style={{ padding: "56px 0 88px" }}>
      <div className="container" style={{ maxWidth: 960 }}>
        <div
          style={{
            fontSize: "0.82rem",
            fontWeight: 600,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "var(--ink-subtle)",
            marginBottom: 14,
          }}
        >
          {project.year} · {project.kind}
        </div>

        <h1
          style={{
            fontSize: "clamp(2.4rem, 5.5vw, 4rem)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.04,
            margin: "0 0 14px",
          }}
        >
          {project.title}
        </h1>

        <p
          style={{
            fontSize: "1.3rem",
            color: "var(--ink-muted)",
            margin: "0 0 20px",
          }}
        >
          {project.tagline}
        </p>

        {project.badge && (
          <div className="case__award" style={{ marginBottom: 22 }}>
            <Trophy size={14} />
            <span>{project.badge}</span>
          </div>
        )}

        <p
          style={{
            fontSize: "1.05rem",
            lineHeight: 1.68,
            color: "var(--ink-muted)",
            maxWidth: "64ch",
            margin: "0 0 36px",
          }}
        >
          {project.details.overview}
        </p>

        {/* Interactive 3-slide preview carousel */}
        <div
          className="case__frame"
          style={{ padding: 18, marginBottom: 44 }}
        >
          <ProjectMockup
            variant={project.previewVariant}
            slideIndex={slide}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              marginTop: 14,
              paddingTop: 12,
              borderTop: "1px solid var(--hair)",
              flexWrap: "wrap",
            }}
          >
            <div>
              <strong style={{ fontSize: "0.95rem" }}>
                {slides[slide].title}
              </strong>
              <div style={{ fontSize: "0.84rem", color: "var(--ink-subtle)" }}>
                {slides[slide].caption}
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button
                type="button"
                className="themepick"
                onClick={prev}
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>
              <span
                style={{
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  minWidth: 40,
                  textAlign: "center",
                }}
              >
                {slide + 1} / {slides.length}
              </span>
              <button
                type="button"
                className="themepick"
                onClick={next}
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Details grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 0.8fr",
            gap: 36,
            alignItems: "start",
          }}
        >
          <div>
            <h2
              style={{
                fontSize: "1.35rem",
                fontWeight: 700,
                margin: "0 0 16px",
              }}
            >
              What it does
            </h2>
            <ul className="job__bullets" style={{ marginBottom: 28 }}>
              {project.details.whatItDoes.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <h2
              style={{
                fontSize: "1.35rem",
                fontWeight: 700,
                margin: "0 0 16px",
              }}
            >
              Architecture notes
            </h2>
            <ul className="job__bullets">
              {project.details.architecture.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <aside
            className="rest-card"
            style={{ padding: 24, display: "flex", flexDirection: "column", gap: 18 }}
          >
            <div>
              <div className="rest-card__eyebrow" style={{ marginBottom: 10 }}>
                BUILT WITH
              </div>
              <div className="tag-list">
                {project.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="rest-card__eyebrow" style={{ marginBottom: 10 }}>
                LINKS
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pill-btn pill-btn--accent"
                  style={{ justifyContent: "space-between" }}
                >
                  <span>GitHub Repository</span>
                  <ArrowUpRight size={15} />
                </a>
                <Link
                  href="/canvas"
                  className="pill-btn"
                  style={{ justifyContent: "space-between" }}
                >
                  <span>Open in Canvas</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <hr
          style={{
            border: 0,
            borderTop: "1px solid var(--hair)",
            margin: "56px 0 28px",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <a
            href={`mailto:${PROFILE.email}`}
            style={{
              fontWeight: 600,
              borderBottom: "2px solid var(--accent)",
            }}
          >
            {PROFILE.email}
          </a>
          <Link href="/#work" className="pill-btn">
            <ArrowLeft size={15} /> Back to all work
          </Link>
        </div>
      </div>
    </main>
  );
}
