import type { ProjectItem } from "@/data/portfolio";

interface ProjectPreviewSvgProps {
  title: string;
  variant: ProjectItem["mockupVariant"];
  gradientId: string;
}

const DOT_COLS = Array.from({ length: 20 }, (_, i) => 24 + i * 38);
const DOT_ROWS = Array.from({ length: 13 }, (_, i) => 18 + i * 38);

export function ProjectPreviewSvg({
  title,
  variant,
  gradientId,
}: ProjectPreviewSvgProps) {
  return (
    <div
      role="img"
      aria-label={`${title} — preview`}
      className="relative overflow-hidden size-full"
    >
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0c0d1b" />
            <stop offset="100%" stopColor="#111222" />
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill={`url(#${gradientId})`} />
        <circle cx="680" cy="70" r="110" fill="#cc46a0" opacity="0.18" />
        <circle cx="90" cy="420" r="85" fill="#fff1dc" opacity="0.16" />
        <circle cx="620" cy="430" r="55" fill="#cc46a0" opacity="0.14" />

        <g opacity="0.08">
          {DOT_ROWS.map((cy) =>
            DOT_COLS.map((cx) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="1.5"
                fill="#fff"
              />
            ))
          )}
        </g>

        <g>
          <rect
            x="72"
            y="52"
            width="656"
            height="396"
            rx="14"
            fill="#1f1f38"
            stroke="rgba(255,241,220,0.14)"
            strokeWidth="1.5"
          />
          <rect
            x="72"
            y="52"
            width="656"
            height="40"
            rx="14"
            fill="#111222"
          />
          <rect
            x="72"
            y="88"
            width="656"
            height="4"
            fill="rgba(255,241,220,0.14)"
            opacity="0.6"
          />
          <g transform="translate(90, 66)">
            <circle cx="0" cy="6" r="5.5" fill="#fb7185" />
            <circle cx="18" cy="6" r="5.5" fill="#fbbf24" />
            <circle cx="36" cy="6" r="5.5" fill="#4ade80" />
          </g>
          <rect
            x="160"
            y="61"
            width="546"
            height="22"
            rx="11"
            fill="#0c0d1b"
            stroke="rgba(255,241,220,0.14)"
            strokeWidth="1"
          />
          <rect
            x="172"
            y="68"
            width={variant === "heroSplit" ? 120 : 144}
            height="8"
            rx="4"
            fill="#252644"
            opacity="0.85"
          />

          {variant === "triple" && (
            <g transform="translate(96, 112)">
              <rect
                width="608"
                height="72"
                rx="8"
                fill="#cc46a0"
                opacity="0.3"
              />
              <rect
                y="88"
                width="190"
                height="190"
                rx="8"
                fill="#fff1dc"
                opacity="0.28"
                stroke="rgba(255,241,220,0.14)"
                strokeWidth="1"
              />
              <rect
                x="210"
                y="88"
                width="190"
                height="190"
                rx="8"
                fill="#cc46a0"
                opacity="0.22"
                stroke="rgba(255,241,220,0.14)"
                strokeWidth="1"
              />
              <rect
                x="420"
                y="88"
                width="188"
                height="190"
                rx="8"
                fill="#111222"
                opacity="0.8"
                stroke="rgba(255,241,220,0.14)"
                strokeWidth="1"
              />
              <rect
                y="296"
                width="480"
                height="10"
                rx="4"
                fill="#252644"
                opacity="0.55"
              />
              <rect
                y="318"
                width="360"
                height="10"
                rx="4"
                fill="#252644"
                opacity="0.35"
              />
            </g>
          )}

          {variant === "sidebar" && (
            <g transform="translate(96, 112)">
              <rect
                width="180"
                height="280"
                rx="8"
                fill="#fff1dc"
                opacity="0.32"
              />
              <rect
                x="200"
                width="408"
                height="88"
                rx="8"
                fill="#cc46a0"
                opacity="0.35"
              />
              <rect
                x="200"
                y="104"
                width="190"
                height="80"
                rx="8"
                fill="#111222"
                opacity="0.75"
                stroke="rgba(255,241,220,0.14)"
                strokeWidth="1"
              />
              <rect
                x="406"
                y="104"
                width="202"
                height="80"
                rx="8"
                fill="#cc46a0"
                opacity="0.25"
                stroke="rgba(255,241,220,0.14)"
                strokeWidth="1"
              />
              <rect
                x="200"
                y="200"
                width="408"
                height="12"
                rx="4"
                fill="#252644"
                opacity="0.7"
              />
              <rect
                x="200"
                y="224"
                width="320"
                height="10"
                rx="4"
                fill="#252644"
                opacity="0.5"
              />
              <rect
                x="200"
                y="248"
                width="260"
                height="10"
                rx="4"
                fill="#252644"
                opacity="0.35"
              />
            </g>
          )}

          {variant === "heroSplit" && (
            <g transform="translate(96, 112)">
              <rect
                width="608"
                height="108"
                rx="8"
                fill="#cc46a0"
                opacity="0.35"
              />
              <rect
                y="124"
                width="280"
                height="12"
                rx="4"
                fill="#252644"
                opacity="0.9"
              />
              <rect
                y="148"
                width="420"
                height="10"
                rx="4"
                fill="#252644"
                opacity="0.65"
              />
              <rect
                y="168"
                width="360"
                height="10"
                rx="4"
                fill="#252644"
                opacity="0.45"
              />
              <rect
                y="200"
                width="140"
                height="36"
                rx="18"
                fill="#cc46a0"
                opacity="0.85"
              />
              <rect
                x="320"
                y="200"
                width="288"
                height="148"
                rx="10"
                fill="#111222"
                opacity="0.5"
                stroke="rgba(255,241,220,0.14)"
                strokeWidth="1"
              />
              <rect
                x="0"
                y="200"
                width="288"
                height="148"
                rx="10"
                fill="#fff1dc"
                opacity="0.28"
                stroke="rgba(255,241,220,0.14)"
                strokeWidth="1"
              />
            </g>
          )}
        </g>
      </svg>
      <span className="sr-only">{title}</span>
    </div>
  );
}
