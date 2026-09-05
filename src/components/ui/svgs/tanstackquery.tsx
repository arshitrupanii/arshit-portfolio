export function TanstackQuery(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" {...props}>
      <rect width="256" height="256" fill="#002C4B" rx="28" />
      <g transform="translate(128,128)">
        <ellipse rx="85" ry="30" fill="none" stroke="#FF4154" strokeWidth="8" transform="rotate(0)" />
        <ellipse rx="85" ry="30" fill="none" stroke="#FF4154" strokeWidth="8" transform="rotate(60)" />
        <ellipse rx="85" ry="30" fill="none" stroke="#FF4154" strokeWidth="8" transform="rotate(120)" />
        <circle r="16" fill="#FF4154" />
      </g>
    </svg>
  );
}
