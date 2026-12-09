import React from "react";

export function SkillIcon({ name }: { name?: string }) {
  switch (name) {
    case "python":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#3776AB"
            d="M12 2c-3.3 0-3.1 1.4-3.1 1.4v1.5h3.2v.5H7.5S5 5.1 5 8.5s2.2 3.3 2.2 3.3h1.3v-1.6s-.1-2.2 2.1-2.2h3.6s2 0 2-2V3.8S16.5 2 12 2zm-1.8 1.2a.6.6 0 1 1 0 1.2.6.6 0 0 1 0-1.2z"
          />
          <path
            fill="#FFD43B"
            d="M12 22c3.3 0 3.1-1.4 3.1-1.4v-1.5h-3.2v-.5h4.6s2.5.3 2.5-3.1-2.2-3.3-2.2-3.3h-1.3v1.6s.1 2.2-2.1 2.2H9.8s-2 0-2 2v2.2S7.5 22 12 22zm1.8-1.2a.6.6 0 1 1 0-1.2.6.6 0 0 1 0 1.2z"
          />
        </svg>
      );
    case "js":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="3" fill="#F7DF1E" />
          <text
            x="12"
            y="17"
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="#161616"
          >
            JS
          </text>
        </svg>
      );
    case "cpp":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599C" />
          <text
            x="12"
            y="15"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="700"
            fill="#FFFFFF"
          >
            C++
          </text>
        </svg>
      );
    case "sql":
    case "sqlite":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="8" ry="3" fill="#3B82F6" />
          <path
            d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
          />
          <path
            d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6"
            fill="none"
            stroke="#1D4ED8"
            strokeWidth="2"
          />
        </svg>
      );
    case "fastapi":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#05998B" />
          <path fill="#FFFFFF" d="M13 5L7 13h4.5L10.5 19 17 11h-4.5z" />
        </svg>
      );
    case "flask":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M9 3h6M10 3v5l-5 9.5A2 2 0 0 0 6.8 20h10.4a2 2 0 0 0 1.8-2.5L14 8V3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "postgres":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="#336791" />
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="700"
            fill="#fff"
          >
            PG
          </text>
        </svg>
      );
    case "mongo":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#47A248"
            d="M12 2s5 5.6 5 11.4c0 3.7-2.2 6.6-5 8.6-2.8-2-5-4.9-5-8.6C7 7.6 12 2 12 2z"
          />
          <rect x="11.4" y="9" width="1.2" height="12" fill="#B8E986" />
        </svg>
      );
    case "redis":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="12,3 21,8 12,13 3,8" fill="#DC382D" />
          <polygon points="12,11 21,15.5 12,20 3,15.5" fill="#A41E11" />
        </svg>
      );
    case "aws":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <text
            x="12"
            y="13"
            textAnchor="middle"
            fontSize="8"
            fontWeight="800"
            fill="currentColor"
          >
            aws
          </text>
          <path
            d="M5 16c4 3 10 3 14 0"
            fill="none"
            stroke="#FF9900"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    case "docker":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#2496ED"
            d="M3 13h18c-.5 4.2-3.8 7-8.5 7C7 20 3.5 17 3 13zm3-4h3v3H6V9zm4 0h3v3h-3V9zm4 0h3v3h-3V9zm-4-4h3v3h-3V5z"
          />
        </svg>
      );
    case "git":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <rect
            x="5"
            y="5"
            width="14"
            height="14"
            rx="2.5"
            transform="rotate(45 12 12)"
            fill="#F05032"
          />
          <circle cx="12" cy="9" r="1.5" fill="#fff" />
          <circle cx="12" cy="15" r="1.5" fill="#fff" />
          <path stroke="#fff" strokeWidth="1.5" d="M12 9v6" />
        </svg>
      );
    case "github":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"
          />
        </svg>
      );
    case "postman":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path d="M8 14l7-5-2.5 6.5-1.5-1.5z" fill="#fff" />
        </svg>
      );
    case "pytest":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="4" height="16" rx="1" fill="#009FE3" />
          <rect x="10" y="7" width="4" height="13" rx="1" fill="#F9B233" />
          <rect x="16" y="10" width="4" height="10" rx="1" fill="#69B34C" />
        </svg>
      );
    default:
      return null;
  }
}
