export function TailwindCSS(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 154" {...props}>
      <defs>
        <linearGradient id="tw-grad" x1="-2.778%" y1="32%" x2="100%" y2="67.556%">
          <stop offset="0%" stopColor="#2298BD" />
          <stop offset="100%" stopColor="#0ED7B5" />
        </linearGradient>
      </defs>
      <path fill="url(#tw-grad)" d="M128 0Q96 0 80 32q24-16 48-8c7.5 2.5 12.9 7.9 18.8 13.9C157.6 49 170 62.4 197.3 62.4q48 0 64-32-24 16-48 8c-7.5-2.5-12.9-7.9-18.8-13.9C183.7 13.4 171.3 0 144 0H128zM64 92.4Q32 92.4 16 124.4q24-16 48-8c7.5 2.5 12.9 7.9 18.8 13.9 10.8 11.1 23.2 24.5 50.5 24.5q48 0 64-32-24 16-48 8c-7.5-2.5-12.9-7.9-18.8-13.9C119.7 105.8 107.3 92.4 80 92.4H64z" />
    </svg>
  );
}
