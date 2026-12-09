"use client";

import Link from "next/link";
import { Moon, Sun, ArrowDown, ArrowLeft } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { PROFILE } from "@/data/portfolio";

interface HeaderProps {
  backHref?: string;
  backLabel?: string;
}

export function Header({ backHref, backLabel }: HeaderProps) {
  const { mode, toggleLightDark } = useTheme();

  return (
    <header className="bar" id="top">
      <div className="bar__inner">
        <Link href="/" className="brand" aria-label={PROFILE.fullName}>
          {PROFILE.initials}
        </Link>

        <div className="bar__right">
          {backHref ? (
            <nav className="nav" style={{ display: "flex" }}>
              <Link
                href={backHref}
                style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
              >
                <ArrowLeft size={15} />
                {backLabel ?? "All work"}
              </Link>
            </nav>
          ) : (
            <nav className="nav" aria-label="Primary">
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#experience">Experience</a>
              <a href="#work">Work</a>
              <a href="#contact">Contact</a>
            </nav>
          )}

          <div className="bar__actions">
            <button
              type="button"
              className="themepick"
              onClick={toggleLightDark}
              aria-label={`Switch to ${mode === "light" ? "dark" : "light"} theme`}
              title={`Switch to ${mode === "light" ? "Tokyo Night" : "Cream"}`}
            >
              {mode === "light" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <Link href="/resume/NoorhasanCV.pdf"  download="NoorhasanCV.pdf" className="bar__cta">
              Résumé PDF <ArrowDown size={15} />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
