/**
 * Inline SVG marks for the skills grid — no icon dependency, no bundle cost,
 * and they scale cleanly at any size.
 *
 * Brand marks use their official colors so they read at a glance. Skills with
 * no brand mark (REST APIs, JWT, Iberis) use drawn glyphs in `currentColor`,
 * so they follow the theme's primary color instead of being hardcoded.
 */

const base = { viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg" };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const label = {
  textAnchor: "middle",
  fontFamily: "ui-sans-serif, system-ui, sans-serif",
  fontWeight: 700,
};

export const SKILL_ICONS = {
  React: (props) => (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <g fill="none" stroke="#61DAFB" strokeWidth="1">
        <ellipse cx="12" cy="12" rx="10" ry="3.9" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.9" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),

  JavaScript: (props) => (
    <svg {...base} {...props}>
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <text {...label} x="12" y="17" fontSize="10" fill="#15161A">
        JS
      </text>
    </svg>
  ),

  TypeScript: (props) => (
    <svg {...base} {...props}>
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <text {...label} x="12" y="17" fontSize="10" fill="#FFFFFF">
        TS
      </text>
    </svg>
  ),

  HTML5: (props) => (
    <svg {...base} {...props}>
      <path d="M3 2h18l-1.6 18L12 22.2 4.6 20 3 2z" fill="#E34F26" />
      <path d="M12 4.1v16.1l6-1.7L19.4 4.1H12z" fill="#EF652A" />
      <text {...label} x="12" y="16" fontSize="9" fill="#FFFFFF">
        5
      </text>
    </svg>
  ),

  CSS3: (props) => (
    <svg {...base} {...props}>
      <path d="M3 2h18l-1.6 18L12 22.2 4.6 20 3 2z" fill="#1572B6" />
      <path d="M12 4.1v16.1l6-1.7L19.4 4.1H12z" fill="#33A9DC" />
      <text {...label} x="12" y="16" fontSize="9" fill="#FFFFFF">
        3
      </text>
    </svg>
  ),

  Vite: (props) => (
    <svg {...base} {...props}>
      <path d="M12 22.4 1.9 4.3 12 2.1l10.1 2.2L12 22.4z" fill="#646CFF" />
      <path
        d="M13.4 5.3 7.7 13.1h3.4l-1 5.4 5.6-7.8h-3.4l1.1-5.4z"
        fill="#FFD028"
      />
    </svg>
  ),

  Bootstrap: (props) => (
    <svg {...base} {...props}>
      <rect width="24" height="24" rx="5" fill="#7952B3" />
      <text {...label} x="12" y="17.5" fontSize="13" fill="#FFFFFF">
        B
      </text>
    </svg>
  ),

  NestJS: (props) => (
    <svg {...base} {...props}>
      <rect width="24" height="24" rx="5" fill="#E0234E" />
      <text {...label} x="12" y="17.5" fontSize="13" fill="#FFFFFF">
        N
      </text>
    </svg>
  ),

  "Node.js": (props) => (
    <svg {...base} {...props}>
      <path d="M12 1.6 21.4 7v10L12 22.4 2.6 17V7L12 1.6z" fill="#539E43" />
      <text {...label} x="12" y="16" fontSize="9" fill="#FFFFFF">
        JS
      </text>
    </svg>
  ),

  Express: (props) => (
    <svg {...base} {...props}>
      <rect width="24" height="24" rx="5" fill="#EDEEF0" />
      <text {...label} x="12" y="16.5" fontSize="10" fill="#15161A">
        ex
      </text>
    </svg>
  ),

  "REST APIs": (props) => (
    <svg {...base} {...props}>
      <g {...stroke}>
        <path d="M9.5 3.5H8A2.5 2.5 0 0 0 5.5 6v2.6A2.4 2.4 0 0 1 3 11a2.4 2.4 0 0 1 2.5 2.4V16A2.5 2.5 0 0 0 8 18.5h1.5" />
        <path d="M14.5 3.5H16A2.5 2.5 0 0 1 18.5 6v2.6A2.4 2.4 0 0 0 21 11a2.4 2.4 0 0 0-2.5 2.4V16a2.5 2.5 0 0 1-2.5 2.5h-1.5" />
      </g>
    </svg>
  ),

  "JWT Authentication": (props) => (
    <svg {...base} {...props}>
      <g {...stroke}>
        <circle cx="8" cy="12" r="3.6" />
        <path d="M11.6 12H21M18.2 12v3.1M15.2 12v2.4" />
      </g>
    </svg>
  ),

  MongoDB: (props) => (
    <svg {...base} {...props}>
      <path
        d="M12 1.8c3.1 4.3 5.2 7 5.2 10.4 0 3.8-2.3 6.6-5.2 10-2.9-3.4-5.2-6.2-5.2-10C6.8 8.8 8.9 6.1 12 1.8z"
        fill="#47A248"
      />
      <path d="M12 3.4v18.4" stroke="#10381C" strokeWidth="1" strokeLinecap="round" />
    </svg>
  ),

  MySQL: (props) => (
    <svg {...base} {...props}>
      <path d="M4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6z" fill="#00758F" />
      <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#4EA3BD" />
    </svg>
  ),

  Git: (props) => (
    <svg {...base} {...props}>
      <path
        d="M6 8.2v7.6M8.4 16.7l7-3.6M8.4 7.3l7 3.6"
        stroke="#F05032"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="6" cy="6" r="2.6" fill="#F05032" />
      <circle cx="6" cy="18" r="2.6" fill="#F05032" />
      <circle cx="17.8" cy="12" r="2.6" fill="#F05032" />
    </svg>
  ),

  "VS Code": (props) => (
    <svg {...base} {...props}>
      <path
        d="M18.4 2.1 22 3.9v16.2l-3.6 1.8-10.6-8.6-4.3 3.3L2 16V8l1.5-.7 4.3 3.3L18.4 2.1z"
        fill="#007ACC"
      />
      <path d="M18.4 7.4v9.2L12.2 12l6.2-4.6z" fill="#0E639C" />
    </svg>
  ),

  Trello: (props) => (
    <svg {...base} {...props}>
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0079BF" />
      <rect x="5.2" y="5.2" width="6" height="12" rx="1.3" fill="#FFFFFF" />
      <rect x="12.8" y="5.2" width="6" height="7.4" rx="1.3" fill="#FFFFFF" />
    </svg>
  ),

  Canva: (props) => (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="10" fill="#00C4CC" />
      <text {...label} x="12" y="16.8" fontSize="13" fill="#FFFFFF">
        C
      </text>
    </svg>
  ),

  Iberis: (props) => (
    <svg {...base} {...props}>
      <g {...stroke}>
        <path d="M6 2.8h8l4 4v14.4H6z" />
        <path d="M14 2.8v4h4" />
        <path d="M9 12h6M9 15.6h6" />
      </g>
    </svg>
  ),
};
