"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div style={{ padding: "28px 18px 64px" }}>
      <div
        className="no-print"
        style={{
          maxWidth: 820,
          margin: "0 auto 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <Link href="/" className="pill-btn">
          <ArrowLeft size={15} /> Back to portfolio
        </Link>

        <button
          type="button"
          className="pill-btn pill-btn--accent"
          onClick={() => window.print()}
        >
          <Printer size={15} /> Print / Save as PDF
        </button>
      </div>

      <article
        style={{
          maxWidth: 820,
          margin: "0 auto",
          background: "#FFFFFF",
          color: "#161616",
          border: "1.5px solid #161616",
          borderRadius: 14,
          boxShadow: "5px 5px 0 #161616",
          padding: "42px 44px",
        }}
      >
        <header style={{ textAlign: "center", marginBottom: 24 }}>
          <h1
            style={{
              margin: "0 0 4px",
              fontSize: "2rem",
              letterSpacing: "0.02em",
            }}
          >
            NOOR HASAN SHAIKH
          </h1>
          <div style={{ fontWeight: 600, fontSize: "1.05rem", marginBottom: 6 }}>
            {PROFILE.roleTitle}
          </div>
          <div style={{ fontSize: "0.88rem", color: "#4B5563" }}>
            Mumbai, Maharashtra | {PROFILE.phone} | {PROFILE.email}
            <br />
            linkedin.com/in/noor-hasan-shaikh-67677b373 | github.com/{PROFILE.handle}
          </div>
        </header>

        <hr style={{ border: 0, borderTop: "2px solid #1E3A5F", margin: "18px 0" }} />

        <section style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: "0.95rem", color: "#1E3A5F", margin: "0 0 8px" }}>
            PROFESSIONAL SUMMARY
          </h2>
          <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.55 }}>
            Final-year Computer Science (AI &amp; ML) student with hands-on experience building
            backend and AI-driven applications using Python, FastAPI, Flask, REST APIs, SQL,
            and MongoDB. Proven ability to design, build, and deploy non-trivial projects
            involving authentication, relational databases, APIs, persistent memory, web search
            integration, and machine learning models. Seeking a Software Engineering / Backend
            Engineering Internship to contribute to real-world production systems.
          </p>
        </section>

        <section style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: "0.95rem", color: "#1E3A5F", margin: "0 0 8px" }}>
            TECHNICAL SKILLS
          </h2>
          <div style={{ display: "grid", gap: 5, fontSize: "0.9rem" }}>
            {SKILLS.map((g) => (
              <div key={g.category}>
                <strong>{g.category}:</strong>{" "}
                {g.items.map((i) => i.name).join(", ")}
              </div>
            ))}
          </div>
        </section>

        <section style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: "0.95rem", color: "#1E3A5F", margin: "0 0 8px" }}>
            PROJECTS
          </h2>
          {PROJECTS.map((p) => (
            <div key={p.slug} style={{ marginBottom: 12 }}>
              <div style={{ fontWeight: 700, fontSize: "0.94rem" }}>
                {p.title}{" "}
                <span style={{ fontWeight: 400, color: "#4B5563" }}>
                  | {p.tags.join(", ")}
                </span>
              </div>
              <p style={{ margin: "3px 0 0", fontSize: "0.89rem", lineHeight: 1.5 }}>
                {p.description}
              </p>
            </div>
          ))}
        </section>

        <section style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: "0.95rem", color: "#1E3A5F", margin: "0 0 8px" }}>
            WORK EXPERIENCE
          </h2>
          {EXPERIENCES.map((exp) => (
            <div key={exp.id}>
              <div style={{ fontWeight: 700, fontSize: "0.94rem" }}>
                {exp.role} — {exp.company} — {exp.location}
              </div>
              <div style={{ fontSize: "0.85rem", color: "#4B5563", marginBottom: 6 }}>
                {exp.period}
              </div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: "0.89rem" }}>
                {exp.bullets.map((b, i) => (
                  <li key={i} style={{ marginBottom: 4 }}>
                    {b.text} {b.highlight}.
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section style={{ marginBottom: 20 }}>
          <h2 style={{ fontSize: "0.95rem", color: "#1E3A5F", margin: "0 0 8px" }}>
            EDUCATION
          </h2>
          {EDUCATION.map((ed) => (
            <div key={ed.degree} style={{ fontSize: "0.9rem", marginBottom: 4 }}>
              <strong>{ed.degree}</strong> — {ed.institution} ({ed.meta})
            </div>
          ))}
        </section>

        <section style={{ marginBottom: 14 }}>
          <h2 style={{ fontSize: "0.95rem", color: "#1E3A5F", margin: "0 0 8px" }}>
            CERTIFICATIONS
          </h2>
          <ul style={{ margin: 0, paddingLeft: 18, fontSize: "0.89rem" }}>
            {CERTIFICATIONS.map((c) => (
              <li key={c.title}>
                {c.title} — {c.issuer}
                {c.year ? `, ${c.year}` : ""}
                {c.highlight ? ` (${c.highlight})` : ""}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 style={{ fontSize: "0.95rem", color: "#1E3A5F", margin: "0 0 6px" }}>
            LANGUAGES
          </h2>
          <div style={{ fontSize: "0.9rem" }}>{PROFILE.languages.join(", ")}</div>
        </section>
      </article>
    </div>
  );
}
