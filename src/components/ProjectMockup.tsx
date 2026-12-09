import React from "react";

interface ProjectMockupProps {
  variant: "assistant" | "flask" | "sentiment" | "housing";
  slideIndex?: number;
}

export function ProjectMockup({
  variant,
  slideIndex = 0,
}: ProjectMockupProps) {
  if (variant === "assistant") {
    return (
      <div
        style={{
          background: "#0F1117",
          color: "#E5E7EB",
          borderRadius: 10,
          padding: 18,
          fontFamily: "var(--font-mono), monospace",
          fontSize: 12,
          minHeight: 240,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            paddingBottom: 10,
          }}
        >
          <span style={{ color: "#FACC00", fontWeight: 700 }}>
            ● gemini-assistant · memory + search
          </span>
          <span style={{ color: "#9CA3AF", fontSize: 11 }}>
            {slideIndex === 0
              ? "session: persistent"
              : slideIndex === 1
              ? "arch: modular"
              : "tools: google_search"}
          </span>
        </div>

        {slideIndex === 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <div
              style={{
                background: "#1B1F2A",
                padding: "8px 12px",
                borderRadius: 8,
                borderLeft: "3px solid #60A5FA",
              }}
            >
              <div style={{ color: "#93C5FD", fontSize: 10, marginBottom: 3 }}>
                MEMORY LOADED · 14 TURNS
              </div>
              <div>User: Compare FastAPI vs Flask from our last chat + latest Python 3.13 notes.</div>
            </div>
            <div
              style={{
                background: "rgba(250, 204, 0, 0.1)",
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid rgba(250, 204, 0, 0.35)",
                color: "#FDE68A",
              }}
            >
              ▸ tool_call: google_search(&quot;Python 3.13 FastAPI compatibility&quot;) → 4 sources
            </div>
            <div
              style={{
                background: "#151922",
                padding: "8px 12px",
                borderRadius: 8,
                color: "#D1D5DB",
              }}
            >
              Recalling your earlier preference for async REST APIs: FastAPI works cleanly on Python 3.13 with Pydantic v2...
            </div>
          </div>
        )}

        {slideIndex === 1 && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <div style={{ background: "#1B1F2A", padding: 12, borderRadius: 8 }}>
              <div style={{ color: "#FACC00", marginBottom: 6 }}>memory.py</div>
              <div style={{ color: "#9CA3AF", fontSize: 11 }}>
                load_history()<br />append_turn()<br />summarize_context()
              </div>
            </div>
            <div style={{ background: "#1B1F2A", padding: 12, borderRadius: 8 }}>
              <div style={{ color: "#34D399", marginBottom: 6 }}>tools.py</div>
              <div style={{ color: "#9CA3AF", fontSize: 11 }}>
                google_search()<br />parse_snippets()<br />tool_registry
              </div>
            </div>
            <div
              style={{
                gridColumn: "1 / -1",
                background: "#1B1F2A",
                padding: 10,
                borderRadius: 8,
              }}
            >
              <span style={{ color: "#60A5FA" }}>assistant.py</span> → Gemini API loop + structured tool dispatch
            </div>
          </div>
        )}

        {slideIndex >= 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ color: "#34D399" }}>✓ Grounded response generated (640ms)</div>
            <div style={{ background: "#1B1F2A", padding: 10, borderRadius: 8 }}>
              [Memory Hit] Previous context preserved across restart<br />
              [Search Tool] Live web results merged into final answer
            </div>
          </div>
        )}

        <div style={{ display: "flex", gap: 8, fontSize: 10, color: "#9CA3AF" }}>
          <span>Gemini API</span>
          <span>•</span>
          <span>Persistent JSON/DB Store</span>
          <span>•</span>
          <span>Real-Time Web Search</span>
        </div>
      </div>
    );
  }

  if (variant === "flask") {
    return (
      <div
        style={{
          background: "#FAF8F3",
          color: "#161616",
          borderRadius: 10,
          padding: 18,
          border: "1px solid rgba(22,22,22,0.12)",
          minHeight: 240,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid rgba(22,22,22,0.12)",
            paddingBottom: 10,
          }}
        >
          <span style={{ fontWeight: 700, fontSize: 13 }}>
            FlaskBlog · Day 14 Capstone
          </span>
          <span
            style={{
              background: "#FACC00",
              border: "1px solid #161616",
              borderRadius: 999,
              padding: "2px 10px",
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            Auth + SQL
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 10 }}>
          <div
            style={{
              background: "#FFFFFF",
              border: "1.5px solid #161616",
              borderRadius: 8,
              padding: 10,
            }}
          >
            <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 4 }}>
              POST /api/posts · 201 CREATED
            </div>
            <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>
              Modular Flask Architecture
            </div>
            <div style={{ fontSize: 11, color: "#4B5563" }}>
              Session auth, SQLAlchemy models, blueprints &amp; production WSGI config.
            </div>
          </div>

          <div
            style={{
              background: "#161616",
              color: "#FACC00",
              borderRadius: 8,
              padding: 10,
              fontFamily: "var(--font-mono), monospace",
              fontSize: 11,
            }}
          >
            <div>/auth/login ✓</div>
            <div>/auth/logout ✓</div>
            <div>/api/posts ✓</div>
            <div style={{ color: "#9CA3AF", marginTop: 6 }}>Day {12 + (slideIndex % 3)} / 14</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", fontSize: 11 }}>
          <span style={{ background: "#E5E7EB", padding: "3px 8px", borderRadius: 6 }}>
            Users Table
          </span>
          <span style={{ background: "#E5E7EB", padding: "3px 8px", borderRadius: 6 }}>
            Posts FK
          </span>
          <span style={{ background: "#E5E7EB", padding: "3px 8px", borderRadius: 6 }}>
            Session Cookies
          </span>
        </div>
      </div>
    );
  }

  if (variant === "sentiment") {
    return (
      <div
        style={{
          background: "linear-gradient(135deg, #0B1020 0%, #161B33 60%, #1E1B4B 100%)",
          color: "#F8FAFC",
          borderRadius: 10,
          padding: 18,
          minHeight: 240,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontWeight: 700, fontSize: 13 }}>
            ✦ AI Sentiment Analyzer
          </span>
          <span
            style={{
              background: "rgba(52, 211, 153, 0.18)",
              color: "#34D399",
              border: "1px solid rgba(52,211,153,0.4)",
              borderRadius: 999,
              padding: "2px 10px",
              fontSize: 11,
              fontWeight: 700,
            }}
          >
            POSITIVE · +0.84
          </span>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: 10,
            padding: 12,
            fontSize: 12,
          }}
        >
          &quot;The API latency is super crisp and the dashboard insights are genuinely helpful!&quot;
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          <div>
            <div style={{ fontSize: 10, color: "#94A3B8", marginBottom: 4 }}>Positive 84%</div>
            <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4 }}>
              <div style={{ width: "84%", height: "100%", background: "#34D399", borderRadius: 4 }} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: "#94A3B8", marginBottom: 4 }}>Neutral 12%</div>
            <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4 }}>
              <div style={{ width: "12%", height: "100%", background: "#FACC00", borderRadius: 4 }} />
            </div>
          </div>
          <div>
            <div style={{ fontSize: 10, color: "#94A3B8", marginBottom: 4 }}>Negative 4%</div>
            <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4 }}>
              <div style={{ width: "4%", height: "100%", background: "#F87171", borderRadius: 4 }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#141821",
        color: "#E2E8F0",
        borderRadius: 10,
        padding: 18,
        minHeight: 240,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 700, fontSize: 13 }}>
          housing_regression.ipynb
        </span>
        <span style={{ color: "#38BDF8", fontSize: 11, fontFamily: "var(--font-mono)" }}>
          scikit-learn
        </span>
      </div>

      <svg viewBox="0 0 280 110" style={{ width: "100%", height: 110 }}>
        <line x1="20" y1="95" x2="265" y2="95" stroke="#334155" strokeWidth="1.5" />
        <line x1="20" y1="10" x2="20" y2="95" stroke="#334155" strokeWidth="1.5" />
        <line
          x1="25"
          y1="90"
          x2="255"
          y2="18"
          stroke="#FACC00"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        {[
          [42, 82],
          [65, 76],
          [88, 69],
          [112, 60],
          [136, 54],
          [158, 49],
          [182, 41],
          [206, 35],
          [232, 24],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="4.2" fill="#38BDF8" />
        ))}
      </svg>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 11,
          fontFamily: "var(--font-mono)",
          color: "#94A3B8",
        }}
      >
        <span>Features: area, rooms, loc</span>
        <span style={{ color: "#34D399" }}>eval: MAE · RMSE · R²</span>
      </div>
    </div>
  );
}
