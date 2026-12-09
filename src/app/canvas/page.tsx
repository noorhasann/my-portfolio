"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Briefcase,
  Compass,
  FileText,
  Github,
  HelpCircle,
  Layers,
  Linkedin,
  Mail,
  Maximize2,
  Minimize2,
  Palette,
  Search,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  User,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { THEMES } from "@/data/themes";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILLS,
} from "@/data/portfolio";
import { ContribGraph } from "@/components/ContribGraph";

type CardId =
  | "about"
  | "work"
  | "experience"
  | "stack"
  | "contact"
  | "certs"
  | "contrib"
  | "themes"
  | "help";

interface WindowState {
  id: CardId;
  title: string;
  x: number;
  y: number;
  w: number;
  color: string;
  open: boolean;
  z: number;
}

const INITIAL_WINDOWS: WindowState[] = [
  {
    id: "about",
    title: "About",
    x: -570,
    y: -210,
    w: 360,
    color: "#FACC00",
    open: true,
    z: 3,
  },
  {
    id: "work",
    title: "Selected Work",
    x: 230,
    y: -220,
    w: 410,
    color: "#A7F3D0",
    open: false,
    z: 2,
  },
  {
    id: "experience",
    title: "Experience",
    x: -550,
    y: 120,
    w: 390,
    color: "#FECACA",
    open: false,
    z: 2,
  },
  {
    id: "stack",
    title: "Toolbox / Stack",
    x: 230,
    y: 130,
    w: 390,
    color: "#BFDBFE",
    open: false,
    z: 2,
  },
  {
    id: "contact",
    title: "Contact",
    x: -180,
    y: 170,
    w: 360,
    color: "#A5F3FC",
    open: false,
    z: 2,
  },
  {
    id: "certs",
    title: "Education & Certs",
    x: -195,
    y: -310,
    w: 390,
    color: "#DDD6FE",
    open: false,
    z: 2,
  },
  {
    id: "contrib",
    title: "GitHub Activity",
    x: -270,
    y: -170,
    w: 540,
    color: "#BBF7D0",
    open: false,
    z: 2,
  },
  {
    id: "themes",
    title: "Themes (20)",
    x: 210,
    y: -180,
    w: 370,
    color: "#FBCFE8",
    open: false,
    z: 2,
  },
  {
    id: "help",
    title: "How it works",
    x: -180,
    y: -150,
    w: 360,
    color: "#FED7AA",
    open: false,
    z: 2,
  },
];

const TOUR_STEPS = [
  {
    title: "This is a desk, not a page",
    body: "Drag the background to pan around. Nothing scrolls here — everything lives somewhere on the grid.",
  },
  {
    title: "Windows move & stack",
    body: "Grab any window's colored title bar to move it around, or click to bring it to the front.",
  },
  {
    title: "Use the dock or Cmd/Ctrl + K",
    body: "Click the squircle icons at the bottom to toggle cards, or hit Cmd/Ctrl + K for the command palette.",
  },
  {
    title: "20 themes & clean views",
    body: "Switch between Cream, Tokyo Night, Catppuccin, Dracula, Nord, Rosé Pine, and more from the top bar.",
  },
];

function playSoftClick(enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.055);
  } catch {
    // ignore audio autoplay limits
  }
}

export default function CanvasPage() {
  const { themeId, setThemeId } = useTheme();
  const [windows, setWindows] = useState<WindowState[]>(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(10);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(0.76);
  const [tourIdx, setTourIdx] = useState<number | null>(0);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [gotoOpen, setGotoOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const draggingCanvas = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const draggingWin = useRef<{
    id: CardId;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
        setPaletteQuery("");
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setGotoOpen(false);
        setThemeMenuOpen(false);
      } else if (e.key === "0" && !paletteOpen) {
        setPan({ x: 0, y: 0 });
        setZoom(0.92);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteOpen]);

  // Global pointer drag handlers
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (draggingWin.current) {
        const { id, startX, startY, origX, origY } = draggingWin.current;
        const dx = (e.clientX - startX) / zoom;
        const dy = (e.clientY - startY) / zoom;
        setWindows((prev) =>
          prev.map((w) =>
            w.id === id ? { ...w, x: origX + dx, y: origY + dy } : w
          )
        );
      } else if (draggingCanvas.current) {
        const { startX, startY, origX, origY } = draggingCanvas.current;
        setPan({
          x: origX + (e.clientX - startX),
          y: origY + (e.clientY - startY),
        });
      }
    };

    const onUp = () => {
      draggingWin.current = null;
      draggingCanvas.current = null;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [zoom]);

  const bringToFront = (id: CardId) => {
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, z: nextZ } : w))
    );
  };

  const toggleWindow = (id: CardId) => {
    playSoftClick(soundOn);
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, open: !w.open, z: nextZ } : w
      )
    );
  };

  const openAndFocus = (id: CardId) => {
    playSoftClick(soundOn);
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    const target = windows.find((w) => w.id === id);
    setWindows((prev) =>
      prev.map((w) =>
        w.id === id ? { ...w, open: true, z: nextZ } : w
      )
    );
    if (target) {
      setPan({ x: -(target.x + target.w / 2) * zoom, y: -(target.y + 120) * zoom });
    }
    setPaletteOpen(false);
    setGotoOpen(false);
  };

  const arrangeGrid = () => {
    playSoftClick(soundOn);
    const openIds = windows.filter((w) => w.open).map((w) => w.id);
    if (openIds.length === 0) {
      setWindows((prev) =>
        prev.map((w, i) => ({
          ...w,
          open: i < 4,
          x: (i % 2 === 0 ? -420 : 40),
          y: i < 2 ? -240 : 60,
        }))
      );
    } else {
      let col = 0;
      let row = 0;
      setWindows((prev) =>
        prev.map((w) => {
          if (!w.open) return w;
          const nx = col === 0 ? -430 : 40;
          const ny = -240 + row * 310;
          col++;
          if (col > 1) {
            col = 0;
            row++;
          }
          return { ...w, x: nx, y: ny };
        })
      );
    }
    setPan({ x: 0, y: 0 });
  };

  const scatterRandom = () => {
    playSoftClick(soundOn);
    const nextZ = topZ + 1;
    setTopZ(nextZ);
    setWindows((prev) =>
      prev.map((w, idx) => ({
        ...w,
        open: idx < 5,
        x: Math.round(-480 + (idx * 173) % 680),
        y: Math.round(-260 + (idx * 139) % 360),
      }))
    );
  };

  const minimiseAll = () => {
    playSoftClick(soundOn);
    setWindows((prev) => prev.map((w) => ({ ...w, open: false })));
  };

  const paletteCommands = useMemo(() => {
    const cards = windows.map((w) => ({
      label: `Open ${w.title}`,
      group: "Cards",
      action: () => openAndFocus(w.id),
    }));
    const themeItems = THEMES.slice(0, 8).map((t) => ({
      label: `Theme: ${t.name}`,
      group: "Theme",
      action: () => {
        setThemeId(t.id);
        setPaletteOpen(false);
      },
    }));
    const canvasItems = [
      {
        label: "Arrange open cards",
        group: "Canvas",
        action: () => {
          arrangeGrid();
          setPaletteOpen(false);
        },
      },
      {
        label: "Minimise all windows",
        group: "Canvas",
        action: () => {
          minimiseAll();
          setPaletteOpen(false);
        },
      },
      {
        label: "Reset view & zoom",
        group: "Canvas",
        action: () => {
          setPan({ x: 0, y: 0 });
          setZoom(0.92);
          setPaletteOpen(false);
        },
      },
    ];
    const all = [...cards, ...canvasItems, ...themeItems];
    if (!paletteQuery.trim()) return all;
    const q = paletteQuery.toLowerCase();
    return all.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [paletteQuery, windows]);

  const renderCardBody = (id: CardId) => {
    switch (id) {
      case "about":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: "0.9rem" }}>
            <p style={{ margin: 0, fontWeight: 600 }}>{PROFILE.aboutLead}</p>
            {PROFILE.aboutParagraphs.map((p, i) => (
              <p key={i} style={{ margin: 0, color: "var(--ink-muted)" }}>
                {p}
              </p>
            ))}
            <div style={{ fontSize: "0.85rem", fontWeight: 600, borderBottom: "2px solid var(--accent)", alignSelf: "flex-start" }}>
              {PROFILE.email}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="tag">
                GITHUB
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="tag">
                LINKEDIN
              </a>
              <a href={`mailto:${PROFILE.email}`} className="tag">
                EMAIL
              </a>
            </div>
          </div>
        );

      case "work":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PROJECTS.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                style={{
                  display: "block",
                  padding: 12,
                  borderRadius: 10,
                  border: "1px solid var(--hair)",
                  background: "var(--canvas-base)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: "0.95rem" }}>
                  <span>{p.title}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--ink-subtle)" }}>{p.kind}</span>
                </div>
                <div style={{ fontSize: "0.82rem", color: "var(--ink-muted)", marginTop: 4 }}>
                  {p.tagline}
                </div>
              </Link>
            ))}
          </div>
        );

      case "experience":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: "0.88rem" }}>
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div style={{ color: "var(--ink-subtle)", fontSize: "0.78rem" }}>
                  {exp.period} · {exp.location}
                </div>
                <div style={{ fontWeight: 700, fontSize: "1rem", margin: "4px 0" }}>
                  {exp.role} — {exp.company}
                </div>
                <p style={{ margin: "0 0 10px", color: "var(--ink-muted)" }}>
                  {exp.summary}
                </p>
                <div className="tag-list">
                  {exp.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case "stack":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: "0.85rem" }}>
            {SKILLS.map((g) => (
              <div key={g.category}>
                <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--ink-subtle)", textTransform: "uppercase", marginBottom: 6 }}>
                  {g.category}
                </div>
                <div className="tag-list">
                  {g.items.map((item) => (
                    <span className="tag" key={item.name}>
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case "contact":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: "0.9rem" }}>
            <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>
              Let&apos;s build something.
            </div>
            <p style={{ margin: 0, color: "var(--ink-muted)" }}>
              Seeking Software / Backend Engineering internships. Fastest reply via email.
            </p>
            <a href={`mailto:${PROFILE.email}`} style={{ fontWeight: 700, textDecoration: "underline" }}>
              {PROFILE.email}
            </a>
            <div style={{ fontSize: "0.85rem", color: "var(--ink-subtle)" }}>
              Phone: {PROFILE.phone}
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer" className="pill-btn" style={{ padding: "6px 14px", fontSize: "0.82rem" }}>
                GitHub
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer" className="pill-btn" style={{ padding: "6px 14px", fontSize: "0.82rem" }}>
                LinkedIn
              </a>
              <Link href="/resume/NoorhasanCV.pdf"  download="NoorhasanCV.pdf" className="pill-btn" style={{ padding: "6px 14px", fontSize: "0.82rem" }}>
                Résumé
              </Link>
            </div>
          </div>
        );

      case "certs":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: "0.86rem" }}>
            <div>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--ink-subtle)", marginBottom: 6 }}>
                EDUCATION
              </div>
              {EDUCATION.map((ed) => (
                <div key={ed.degree} style={{ marginBottom: 8 }}>
                  <strong>{ed.degree}</strong>
                  <div style={{ color: "var(--ink-muted)" }}>{ed.institution}</div>
                  <div style={{ fontSize: "0.76rem", color: "var(--ink-subtle)" }}>{ed.meta}</div>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--ink-subtle)", marginBottom: 6 }}>
                CERTIFICATIONS
              </div>
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} style={{ marginBottom: 5 }}>
                  • <strong>{c.title}</strong> — {c.issuer}
                </div>
              ))}
            </div>
          </div>
        );

      case "contrib":
        return (
          <div style={{ margin: "-12px" }}>
            <ContribGraph />
          </div>
        );

      case "themes":
        return (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {THEMES.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  playSoftClick(soundOn);
                  setThemeId(t.id);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "7px 10px",
                  borderRadius: 8,
                  border:
                    themeId === t.id
                      ? "2px solid var(--border)"
                      : "1px solid var(--hair)",
                  background: t.vars.canvasBase,
                  color: t.vars.ink,
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <span>{t.name}</span>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    background: t.vars.accent,
                    border: `1px solid ${t.vars.ink}`,
                  }}
                />
              </button>
            ))}
          </div>
        );

      case "help":
        return (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, fontSize: "0.86rem", color: "var(--ink-muted)" }}>
            <div><strong>Drag background:</strong> Pan around the infinite desk</div>
            <div><strong>Drag title bar:</strong> Move any window card</div>
            <div><strong>Cmd / Ctrl + K:</strong> Open command palette</div>
            <div><strong>0:</strong> Reset pan &amp; zoom</div>
            <div><strong>Esc:</strong> Close menus &amp; palette</div>
          </div>
        );
    }
  };

  const dockItems: {
    id: CardId;
    label: string;
    bg: string;
    icon: React.ReactNode;
  }[] = [
    { id: "about", label: "About", bg: "#FACC00", icon: <User size={18} /> },
    { id: "work", label: "Work", bg: "#A7F3D0", icon: <Briefcase size={18} /> },
    { id: "experience", label: "Experience", bg: "#FECACA", icon: <SlidersHorizontal size={18} /> },
    { id: "stack", label: "Stack", bg: "#BFDBFE", icon: <Layers size={18} /> },
    { id: "contact", label: "Contact", bg: "#A5F3FC", icon: <Mail size={18} /> },
    { id: "certs", label: "Certs", bg: "#DDD6FE", icon: <FileText size={18} /> },
    { id: "contrib", label: "GitHub", bg: "#BBF7D0", icon: <Activity size={18} /> },
    { id: "themes", label: "Themes", bg: "#FBCFE8", icon: <Palette size={18} /> },
    { id: "help", label: "Help", bg: "#FED7AA", icon: <HelpCircle size={18} /> },
  ];

  return (
    <div
      style={{
        position: "relative",
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        userSelect: "none",
        cursor: "grab",
      }}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest("[data-stop-pan='true']")) return;
        draggingCanvas.current = {
          startX: e.clientX,
          startY: e.clientY,
          origX: pan.x,
          origY: pan.y,
        };
      }}
    >
      {/* Floating Top Toolbar */}
      <div
        data-stop-pan="true"
        style={{
          position: "fixed",
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          gap: 4,
          padding: "7px 12px",
          borderRadius: 999,
          background: "var(--surface)",
          border: "1.5px solid var(--border)",
          boxShadow: "3px 3px 0 var(--shadow-ink)",
          fontSize: "0.82rem",
          fontWeight: 500,
          maxWidth: "95vw",
          whiteSpace: "nowrap",
          flexWrap: "nowrap",
          overflowX: "auto",
        }}
      >
        <button
          type="button"
          onClick={() => {
            playSoftClick(soundOn);
            setPan({ x: 0, y: 0 });
            setZoom(0.92);
          }}
          style={toolbarBtnStyle}
        >
          Fit all
        </button>
        <button type="button" onClick={minimiseAll} style={toolbarBtnStyle}>
          Minimise all
        </button>

        <div style={{ position: "relative" }}>
          <button
            type="button"
            onClick={() => {
              setGotoOpen((v) => !v);
              setThemeMenuOpen(false);
            }}
            style={toolbarBtnStyle}
          >
            Go to ▾
          </button>
          {gotoOpen && (
            <div style={dropdownStyle}>
              {windows.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => openAndFocus(w.id)}
                  style={dropdownItemStyle}
                >
                  {w.title}
                </button>
              ))}
            </div>
          )}
        </div>

        <button type="button" onClick={scatterRandom} style={toolbarBtnStyle}>
          <Shuffle size={13} /> Random
        </button>
        <button type="button" onClick={arrangeGrid} style={toolbarBtnStyle}>
          Arrange
        </button>

        <div style={{ position: "relative" }}>
          <button
            type="button"
            onClick={() => {
              setThemeMenuOpen((v) => !v);
              setGotoOpen(false);
            }}
            style={toolbarBtnStyle}
          >
            <Sparkles size={13} /> Theme ▾
          </button>
          {themeMenuOpen && (
            <div style={{ ...dropdownStyle, width: 190, maxHeight: 280, overflowY: "auto" }}>
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setThemeId(t.id);
                    setThemeMenuOpen(false);
                  }}
                  style={{
                    ...dropdownItemStyle,
                    fontWeight: themeId === t.id ? 700 : 500,
                  }}
                >
                  <span>{t.name}</span>
                  {themeId === t.id && <span>✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        <Link href="/" style={toolbarBtnStyle}>
          The site
        </Link>

        <button
          type="button"
          onClick={() => {
            setPaletteOpen(true);
            setPaletteQuery("");
          }}
          style={toolbarBtnStyle}
          title="Command palette (Ctrl/Cmd+K)"
        >
          <Search size={13} /> ⌘K
        </button>

        <button
          type="button"
          onClick={() => setSoundOn((s) => !s)}
          style={toolbarBtnStyle}
          aria-label="Toggle UI sound"
        >
          {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
        </button>
      </div>

      {/* Transformed Infinite Desk Surface */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          transformOrigin: "0 0",
        }}
      >
        {/* Center Identity Anchor */}
        <div
          style={{
            position: "absolute",
            left: -170,
            top: -85,
            width: 340,
            textAlign: "center",
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 999,
              background: "var(--accent)",
              color: "var(--accent-ink)",
              border: "1.5px solid var(--border)",
              boxShadow: "2.5px 2.5px 0 var(--shadow-ink)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "1.1rem",
              marginBottom: 10,
            }}
          >
            {PROFILE.initials}
          </div>
          <div style={{ fontSize: "2rem", fontWeight: 700, letterSpacing: "-0.03em" }}>
            {PROFILE.fullName}
          </div>
          <div style={{ marginTop: 4, fontSize: "0.95rem", color: "var(--ink-muted)" }}>
            Aspiring Software Engineer,{" "}
            <span
              style={{
                background: "var(--accent)",
                color: "var(--accent-ink)",
                border: "1px solid var(--border)",
                padding: "2px 8px",
                borderRadius: 6,
                fontWeight: 600,
              }}
            >
              {PROFILE.canvasSubtitle}
            </span>
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: "0.72rem",
              letterSpacing: "0.14em",
              color: "var(--ink-subtle)",
            }}
          >
            {PROFILE.location}
          </div>
        </div>

        {/* Draggable Windows */}
        {windows
          .filter((w) => w.open)
          .map((w) => (
            <section
              key={w.id}
              data-stop-pan="true"
              onPointerDown={() => bringToFront(w.id)}
              style={{
                position: "absolute",
                left: w.x,
                top: w.y,
                width: w.w,
                zIndex: w.z,
                background: "var(--surface)",
                border: "1.5px solid var(--border)",
                borderRadius: 14,
                boxShadow: "4px 4px 0 var(--shadow-ink)",
                overflow: "hidden",
                cursor: "default",
              }}
            >
              <div
                onPointerDown={(e) => {
                  e.stopPropagation();
                  bringToFront(w.id);
                  draggingWin.current = {
                    id: w.id,
                    startX: e.clientX,
                    startY: e.clientY,
                    origX: w.x,
                    origY: w.y,
                  };
                }}
                style={{
                  background: w.color,
                  color: "#161616",
                  padding: "9px 12px",
                  borderBottom: "1.5px solid var(--border)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  cursor: "grab",
                  fontWeight: 700,
                  fontSize: "0.85rem",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <Compass size={14} />
                  {w.title}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWindow(w.id);
                  }}
                  aria-label={`Close ${w.title}`}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 999,
                    border: "1px solid #161616",
                    background: "#FFFFFF",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                  }}
                >
                  <X size={12} />
                </button>
              </div>
              <div style={{ padding: 16, maxHeight: 420, overflowY: "auto" }}>
                {renderCardBody(w.id)}
              </div>
            </section>
          ))}
      </div>

      {/* Onboarding Tour Card */}
      {tourIdx !== null && (
        <div
          data-stop-pan="true"
          style={{
            position: "fixed",
            left: "50%",
            bottom: 98,
            transform: "translateX(-50%)",
            zIndex: 1100,
            width: 340,
            maxWidth: "92vw",
            background: "var(--surface)",
            border: "1.5px solid var(--border)",
            borderRadius: 16,
            boxShadow: "4px 4px 0 var(--shadow-ink)",
            padding: 18,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span className="pill-badge">
              {tourIdx + 1} OF {TOUR_STEPS.length}
            </span>
            <button
              type="button"
              onClick={() => setTourIdx(null)}
              style={{
                background: "transparent",
                border: 0,
                fontSize: "0.8rem",
                textDecoration: "underline",
                cursor: "pointer",
                color: "var(--ink-subtle)",
              }}
            >
              Skip
            </button>
          </div>

          <h3 style={{ margin: "0 0 6px", fontSize: "1.02rem" }}>
            {TOUR_STEPS[tourIdx].title}
          </h3>
          <p style={{ margin: "0 0 14px", fontSize: "0.86rem", color: "var(--ink-muted)" }}>
            {TOUR_STEPS[tourIdx].body}
          </p>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 5 }}>
              {TOUR_STEPS.map((_, i) => (
                <span
                  key={i}
                  style={{
                    width: i === tourIdx ? 16 : 6,
                    height: 6,
                    borderRadius: 999,
                    background: i === tourIdx ? "var(--accent)" : "var(--hair)",
                    border: i === tourIdx ? "1px solid var(--border)" : "none",
                  }}
                />
              ))}
            </div>
            <button
              type="button"
              className="pill-btn pill-btn--accent"
              style={{ padding: "6px 16px", fontSize: "0.84rem" }}
              onClick={() => {
                playSoftClick(soundOn);
                if (tourIdx + 1 >= TOUR_STEPS.length) {
                  setTourIdx(null);
                } else {
                  setTourIdx(tourIdx + 1);
                }
              }}
            >
              {tourIdx + 1 >= TOUR_STEPS.length ? "Done" : "Next"}
            </button>
          </div>
        </div>
      )}

      {/* Bottom macOS-style Squircle Dock */}
      <div
        data-stop-pan="true"
        style={{
          position: "fixed",
          bottom: 16,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "10px 14px",
          borderRadius: 20,
          background: "var(--surface)",
          border: "1.5px solid var(--border)",
          boxShadow: "4px 4px 0 var(--shadow-ink)",
          maxWidth: "95vw",
          overflowX: "auto",
        }}
      >
        {dockItems.map((item) => {
          const isOpen = windows.find((w) => w.id === item.id)?.open;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleWindow(item.id)}
              title={item.label}
              aria-label={item.label}
              style={{
                position: "relative",
                width: 44,
                height: 44,
                borderRadius: 12,
                background: item.bg,
                color: "#161616",
                border: "1.5px solid var(--border)",
                boxShadow: "2px 2px 0 var(--shadow-ink)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
                transform: isOpen ? "translateY(-3px)" : "none",
                transition: "transform 0.12s ease",
              }}
            >
              {item.icon}
              {isOpen && (
                <span
                  style={{
                    position: "absolute",
                    bottom: -7,
                    width: 5,
                    height: 5,
                    borderRadius: 999,
                    background: "var(--ink)",
                  }}
                />
              )}
            </button>
          );
        })}

        <span
          style={{
            width: 1,
            height: 28,
            background: "var(--hair)",
            flexShrink: 0,
          }}
        />

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="GitHub"
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: "var(--raised)",
            border: "1.5px solid var(--border)",
            boxShadow: "2px 2px 0 var(--shadow-ink)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Github size={18} />
        </a>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="LinkedIn"
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: "var(--raised)",
            border: "1.5px solid var(--border)",
            boxShadow: "2px 2px 0 var(--shadow-ink)",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Linkedin size={18} />
        </a>
      </div>

      {/* Bottom-right Zoom Pill */}
      <div
        data-stop-pan="true"
        style={{
          position: "fixed",
          right: 18,
          bottom: 20,
          zIndex: 1000,
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "7px 14px",
          borderRadius: 999,
          background: "var(--surface)",
          border: "1.5px solid var(--border)",
          boxShadow: "2.5px 2.5px 0 var(--shadow-ink)",
          fontSize: "0.82rem",
          fontWeight: 600,
        }}
      >
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}
          style={{ background: "transparent", border: 0, cursor: "pointer" }}
          aria-label="Zoom out"
        >
          <Minimize2 size={13} />
        </button>
        <span>{Math.round(zoom * 100)}%</span>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))}
          style={{ background: "transparent", border: 0, cursor: "pointer" }}
          aria-label="Zoom in"
        >
          <Maximize2 size={13} />
        </button>
      </div>

      {/* Command Palette (Cmd/Ctrl + K) */}
      {paletteOpen && (
        <div
          data-stop-pan="true"
          onClick={() => setPaletteOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2000,
            background: "rgba(0,0,0,0.45)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            paddingTop: "14vh",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 480,
              maxWidth: "92vw",
              background: "var(--surface)",
              border: "2px solid var(--border)",
              borderRadius: 16,
              boxShadow: "6px 6px 0 var(--shadow-ink)",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--hair)", display: "flex", alignItems: "center", gap: 10 }}>
              <Search size={16} />
              <input
                autoFocus
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder="Jump to card, arrange desk, or switch theme..."
                style={{
                  flex: 1,
                  border: 0,
                  outline: 0,
                  background: "transparent",
                  color: "var(--ink)",
                  fontSize: "0.95rem",
                  fontFamily: "inherit",
                }}
              />
              <span style={{ fontSize: "0.75rem", color: "var(--ink-subtle)" }}>ESC</span>
            </div>

            <div style={{ maxHeight: 320, overflowY: "auto", padding: 8 }}>
              {paletteCommands.map((cmd, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={cmd.action}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "9px 12px",
                    borderRadius: 8,
                    border: 0,
                    background: "transparent",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                  }}
                >
                  <span>{cmd.label}</span>
                  <span style={{ fontSize: "0.74rem", color: "var(--ink-subtle)" }}>
                    {cmd.group}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const toolbarBtnStyle: React.CSSProperties = {
  background: "transparent",
  border: 0,
  padding: "4px 9px",
  borderRadius: 999,
  cursor: "pointer",
  display: "inline-flex",
  alignItems: "center",
  gap: 5,
  fontSize: "0.84rem",
  fontWeight: 500,
};

const dropdownStyle: React.CSSProperties = {
  position: "absolute",
  top: "125%",
  left: 0,
  width: 170,
  background: "var(--surface)",
  border: "1.5px solid var(--border)",
  borderRadius: 12,
  boxShadow: "3px 3px 0 var(--shadow-ink)",
  padding: 6,
  display: "flex",
  flexDirection: "column",
  gap: 2,
  zIndex: 1200,
};

const dropdownItemStyle: React.CSSProperties = {
  background: "transparent",
  border: 0,
  padding: "6px 10px",
  borderRadius: 8,
  textAlign: "left",
  fontSize: "0.82rem",
  cursor: "pointer",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};
