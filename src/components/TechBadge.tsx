"use client";

import { useState } from "react";

const SIMPLE_ICON_SLUGS: Record<string, string> = {
  "socket.io": "socketdotio",
  mongodb: "mongodb",
  express: "express",
  "express.js": "express",
  "node.js": "nodedotjs",
  react: "react",
  axios: "axios",
  cloudinary: "cloudinary",
  render: "render",
  tailwind: "tailwindcss",
  "tailwind css": "tailwindcss",
  tailwindcs: "tailwindcss",
  daisyui: "daisyui",
  vercel: "vercel",
  mysql: "mysql",
  "github actions": "githubactions",
  "next.js": "nextdotjs",
  clerk: "clerk",
  prisma: "prisma",
  postgresql: "postgresql",
  javascript: "javascript",
  python: "python",
  "c++": "cplusplus",
  "redux toolkit": "redux",
  git: "git",
  postman: "postman",
  "vs code": "visualstudiocode",
  github: "github",
  docker: "docker",
  jira: "jira",
};

const LIGHT_ICON_NAMES = new Set([
  "socket.io",
  "express",
  "express.js",
  "next.js",
  "github",
]);

interface TechBadgeProps {
  name: string;
  size?: "sm" | "md";
  className?: string;
}

export function TechBadge({
  name,
  size = "sm",
  className = "",
}: TechBadgeProps) {
  const [imgError, setImgError] = useState(false);
  const normalizedName = name.trim().toLowerCase();
  const slug = SIMPLE_ICON_SLUGS[normalizedName];
  const iconSrc =
    normalizedName === "java"
      ? "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
      : slug
        ? `https://cdn.simpleicons.org/${slug}${LIGHT_ICON_NAMES.has(normalizedName) ? "/FFFFFF" : ""}`
        : undefined;
  const iconSize = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  const initial = name.trim().charAt(0).toUpperCase();

  return (
    <span className={`inline-flex max-w-full items-center gap-1.5 ${className}`}>
      {iconSrc && !imgError ? (
        <img
          src={iconSrc}
          alt=""
          className={`shrink-0 ${iconSize}`}
          loading="lazy"
          onError={() => setImgError(true)}
        />
      ) : (
        <span
          className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--lf-accent)_15%,transparent)] text-[8px] font-bold text-[var(--lf-accent)] ${iconSize}`}
        >
          {initial}
        </span>
      )}
      <span className="min-w-0 truncate">{name}</span>
    </span>
  );
}
