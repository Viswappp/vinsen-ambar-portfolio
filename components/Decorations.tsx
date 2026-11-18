import type { SVGProps } from "react";

type Props = SVGProps<SVGSVGElement>;

export function Spark({ className = "", ...rest }: Props) {
  return (
    <svg className={className} width="75" height="75" viewBox="0 0 75 75" fill="none" aria-hidden="true" {...rest}>
      <path d="M37 2 42 26 64 12 50 33 73 37 49 43 65 64 42 50 37 73 31 49 11 63 25 42 2 37 26 31 12 10 32 24 37 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M35 20 39 33 52 36 40 40 37 53 33 40 21 37 34 33 35 20Z" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export function Scribble({ className = "", ...rest }: Props) {
  return (
    <svg className={className} width="70" height="30" viewBox="0 0 70 30" fill="none" aria-hidden="true" {...rest}>
      <path d="M1 23C12 7 15 10 17 19S25 27 29 15 35 7 37 20 48 22 51 12 56 8 59 21L69 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowUpRight({ className = "", ...rest }: Props) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <path d="M5 19 19 5M7 5h12v12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRight({ className = "", ...rest }: Props) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true" {...rest}>
      <path d="M4 12h16m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
