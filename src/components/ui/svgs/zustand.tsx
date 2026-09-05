export function Zustand(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" {...props}>
      <rect width="256" height="256" fill="#453726" rx="28" />
      <g transform="translate(30, 48) scale(0.75)">
        <ellipse cx="130" cy="110" rx="120" ry="100" fill="#F5D78E" stroke="#453726" strokeWidth="6" />
        <circle cx="90" cy="90" r="12" fill="#453726" />
        <circle cx="170" cy="90" r="12" fill="#453726" />
        <circle cx="87" cy="86" r="4" fill="#fff" />
        <circle cx="167" cy="86" r="4" fill="#fff" />
        <ellipse cx="130" cy="60" rx="22" ry="10" fill="#D4915A" />
        <path d="M100 125 Q130 155 160 125" fill="none" stroke="#453726" strokeWidth="5" strokeLinecap="round" />
      </g>
    </svg>
  );
}
