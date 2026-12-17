"use client";

import { useState, type ReactNode } from "react";

interface ExpandableTextProps {
  children: ReactNode;
  buttonClassName?: string;
}

export function ExpandableText({
  children,
  buttonClassName = "mt-2 text-xs font-semibold uppercase tracking-wider text-[var(--vg-cream-3)] hover:text-[var(--vg-cream)] transition-colors cursor-pointer",
}: ExpandableTextProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <div className={expanded ? "" : "line-clamp-3"}>{children}</div>
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className={buttonClassName}
      >
        {expanded ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
