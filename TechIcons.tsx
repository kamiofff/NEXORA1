import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

export function ReactIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

export function NextIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.2" />
      <path d="M8 16V8l8 9V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TypeScriptIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 9h5M9.5 9v7M13 13.5c.5-1 1.5-1.5 2.5-1.5 1.5 0 2 1 2 2s-.5 1.5-2 2-2 1-2 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function JavaScriptIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="1.2" />
      <path d="M10 9v6c0 1-.5 1.5-1.5 1.5S7 16 7 15M13 13.5c.5-1 1.5-1.5 2.5-1.5 1.5 0 2 1 2 2s-.5 1.5-2 2-2 1-2 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function TailwindIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M6 10c1-3 3-4 5-4 3 0 3 2 5 2 1.5 0 2.5-1 3-2-1 3-3 4-5 4-3 0-3-2-5-2-1.5 0-2.5 1-3 2z" fill="currentColor" />
      <path d="M3 15c1-3 3-4 5-4 3 0 3 2 5 2 1.5 0 2.5-1 3-2-1 3-3 4-5 4-3 0-3-2-5-2-1.5 0-2.5 1-3 2z" fill="currentColor" opacity="0.6" />
    </svg>
  );
}

export function HtmlIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M5 4l-1 4h16l-1-4M5 4h14M5 4l-2 16 9 2 9-2-2-16" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CssIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M5 4l-1 4h16l-1-4M5 4h14M5 4l-2 16 9 2 9-2-2-16" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M9 13h6M10 16l1 1 3-1.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function NodeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 2L4 7v10l8 5 8-5V7l-8-5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M9 14c0 1.5 1 2 3 2s3-.5 3-2-1.5-2-3-2.5-3-1-3-2.5 1-2 3-2 3 .5 3 2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function ApiIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 9l-2 3 2 3M17 9l2 3-2 3M13 8l-2 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function WebSocketIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.2" />
      <path d="M7 12c2-3 8-3 10 0M9 14c1.5-2 4.5-2 6 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="12" cy="16" r="1" fill="currentColor" />
    </svg>
  );
}

export function GitIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="6" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="18" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M6 8.5v7M8 6h6a4 4 0 014 4v0a4 4 0 01-4 4H8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.66-.22.66-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02.8-.22 1.65-.33 2.5-.33.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.74c0 .27.16.58.67.48A10.01 10.01 0 0022 12c0-5.52-4.48-10-10-10z" />
    </svg>
  );
}

export const techIcons: Record<string, (props: IconProps) => JSX.Element> = {
  react: ReactIcon,
  next: NextIcon,
  typescript: TypeScriptIcon,
  javascript: JavaScriptIcon,
  tailwind: TailwindIcon,
  html: HtmlIcon,
  css: CssIcon,
  node: NodeIcon,
  api: ApiIcon,
  websocket: WebSocketIcon,
  git: GitIcon,
  github: GitHubIcon,
};
