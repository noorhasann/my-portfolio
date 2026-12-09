"use client";

import React, { useMemo, useState } from "react";
import { buildContributionMatrix, PROFILE } from "@/data/portfolio";

const MONTHS = [
  "Dec",
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
];

export function ContribGraph() {
  const { weeks, total } = useMemo(() => buildContributionMatrix(), []);
  const [hovered, setHovered] = useState<string | null>(null);

  const levelColor = (level: 0 | 1 | 2 | 3 | 4) => `var(--c${level})`;

  return (
    <div className="contrib reveal reveal--in">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <h3 className="contrib__title">
          {total} contributions in the last year
        </h3>
        {hovered && (
          <span style={{ fontSize: "0.82rem", color: "var(--ink-subtle)" }}>
            {hovered}
          </span>
        )}
      </div>

      <div className="contrib__scroll">
        <div className="contrib__months">
          {MONTHS.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        <div className="contrib__body">
          <div className="contrib__days">
            <span>Mon</span>
            <span>Wed</span>
            <span>Fri</span>
          </div>
          <div className="contrib__grid" role="grid" aria-label="GitHub contributions">
            {weeks.map((col, wIdx) => (
              <div className="contrib__col" key={wIdx}>
                {col.map((cell, dIdx) => (
                  <div
                    key={dIdx}
                    className="contrib__cell"
                    style={{ backgroundColor: levelColor(cell.level) }}
                    title={`${cell.count} contribution${
                      cell.count === 1 ? "" : "s"
                    } · ${cell.dateLabel}`}
                    onMouseEnter={() =>
                      setHovered(
                        `${cell.count} contribution${
                          cell.count === 1 ? "" : "s"
                        } · ${cell.dateLabel}`
                      )
                    }
                    onMouseLeave={() => setHovered(null)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="contrib__foot">
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="contrib__handle"
        >
          @{PROFILE.handle}
        </a>
        <div className="contrib__legend">
          <span>Less</span>
          <span className="contrib__swatch" style={{ background: "var(--c0)" }} />
          <span className="contrib__swatch" style={{ background: "var(--c1)" }} />
          <span className="contrib__swatch" style={{ background: "var(--c2)" }} />
          <span className="contrib__swatch" style={{ background: "var(--c3)" }} />
          <span className="contrib__swatch" style={{ background: "var(--c4)" }} />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
