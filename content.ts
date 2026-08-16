export type Project = {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tech: string[];
  year: string;
  role: string;
  duration: string;
  highlights: { label: string; value: string }[];
  metrics: { label: string; value: string }[];
  accent: string;
  layout: 'wide' | 'tall' | 'standard';
};

export const projects: Project[] = [
  {
    id: 'ai-saas',
    index: '01',
    title: 'AI SaaS Platform',
    category: 'AI / SaaS',
    description: 'An AI-powered content workspace with streaming responses, vector search, and team collaboration.',
    longDescription:
      'A full-stack SaaS platform that integrates multiple LLM providers behind a unified streaming API. Built with realtime collaboration, vector search over user documents, and a granular role-based access system. The interface prioritizes speed — responses stream token-by-token and the editor never blocks on the network.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'OpenAI', 'WebSocket'],
    year: '2025',
    role: 'Full-stack Engineer',
    duration: '6 months',
    highlights: [
      { label: 'Streaming', value: 'Token-by-token LLM responses over WebSockets' },
      { label: 'Search', value: 'Semantic vector search across documents' },
      { label: 'Auth', value: 'Role-based access with org-level scoping' },
    ],
    metrics: [
      { label: 'P95 latency', value: '120ms' },
      { label: 'Active users', value: '4.2k' },
      { label: 'Uptime', value: '99.9%' },
    ],
    accent: '#22d3ee',
    layout: 'wide',
  },
  {
    id: 'ecommerce',
    index: '02',
    title: 'E-commerce Platform',
    category: 'Commerce',
    description: 'A headless commerce storefront with realtime inventory, edge-cached product pages, and one-click checkout.',
    longDescription:
      'A headless e-commerce build with an edge-rendered storefront, optimistic cart updates, and a checkout flow tuned for conversion. Inventory updates push over realtime channels so stock counts stay accurate across concurrent shoppers. The design system is fully themeable for white-label deployments.',
    tech: ['React', 'Node.js', 'REST API', 'Stripe', 'Tailwind CSS'],
    year: '2025',
    role: 'Frontend Lead',
    duration: '4 months',
    highlights: [
      { label: 'Performance', value: 'Edge-cached PDPs at sub-100ms TTFB' },
      { label: 'Cart', value: 'Optimistic UI with realtime sync' },
      { label: 'Checkout', value: 'One-click flow, +18% conversion' },
    ],
    metrics: [
      { label: 'Conversion', value: '+18%' },
      { label: 'LCP', value: '1.1s' },
      { label: 'SKUs', value: '12k' },
    ],
    accent: '#2dd4bf',
    layout: 'tall',
  },
  {
    id: 'crypto-dashboard',
    index: '03',
    title: 'Crypto Dashboard',
    category: 'Fintech',
    description: 'A realtime market analytics dashboard with live order books, portfolio tracking, and animated charts.',
    longDescription:
      'A realtime crypto analytics surface streaming order-book depth, candlestick data, and portfolio performance. Charts render on a canvas for 60fps updates under high message rates. The portfolio engine supports custom alerts and historical performance attribution across hundreds of assets.',
    tech: ['TypeScript', 'WebSocket', 'Canvas', 'Node.js', 'CSS'],
    year: '2024',
    role: 'Full-stack Engineer',
    duration: '3 months',
    highlights: [
      { label: 'Realtime', value: 'Live order book over WebSockets' },
      { label: 'Charts', value: 'Canvas rendering at 60fps' },
      { label: 'Alerts', value: 'Price and portfolio threshold alerts' },
    ],
    metrics: [
      { label: 'Messages/s', value: '5k' },
      { label: 'Frame rate', value: '60fps' },
      { label: 'Assets', value: '300+' },
    ],
    accent: '#67e8f9',
    layout: 'standard',
  },
  {
    id: 'creative-agency',
    index: '04',
    title: 'Creative Agency Website',
    category: 'Creative',
    description: 'An award-style agency site with scroll-driven storytelling, magnetic interactions, and a custom CMS.',
    longDescription:
      'A creative agency website built around scroll-driven narrative sections, magnetic cursor interactions, and a bespoke CMS for case studies. Every section reveals on scroll with choreographed motion. The CMS lets the team publish new work without touching code, with live preview of layout changes.',
    tech: ['React', 'GSAP', 'TypeScript', 'Headless CMS', 'CSS'],
    year: '2024',
    role: 'Creative Engineer',
    duration: '5 months',
    highlights: [
      { label: 'Motion', value: 'Scroll-driven choreographed sections' },
      { label: 'CMS', value: 'Bespoke case-study CMS with live preview' },
      { label: 'Interactions', value: 'Magnetic cursor and hover physics' },
    ],
    metrics: [
      { label: 'Awards', value: '3' },
      { label: 'Bounce', value: '-32%' },
      { label: 'Time on site', value: '4m 12s' },
    ],
    accent: '#5eead4',
    layout: 'standard',
  },
];

export type Skill = { name: string; category: 'Frontend' | 'Backend' | 'Tools'; icon: string };

export const skills: Skill[] = [
  { name: 'React', category: 'Frontend', icon: 'react' },
  { name: 'Next.js', category: 'Frontend', icon: 'next' },
  { name: 'TypeScript', category: 'Frontend', icon: 'typescript' },
  { name: 'JavaScript', category: 'Frontend', icon: 'javascript' },
  { name: 'Tailwind CSS', category: 'Frontend', icon: 'tailwind' },
  { name: 'HTML', category: 'Frontend', icon: 'html' },
  { name: 'CSS', category: 'Frontend', icon: 'css' },
  { name: 'Node.js', category: 'Backend', icon: 'node' },
  { name: 'REST API', category: 'Backend', icon: 'api' },
  { name: 'WebSocket', category: 'Backend', icon: 'websocket' },
  { name: 'Git', category: 'Tools', icon: 'git' },
  { name: 'GitHub', category: 'Tools', icon: 'github' },
];

export type ExperienceItem = {
  period: string;
  title: string;
  org: string;
  description: string;
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    period: '2025 — Present',
    title: 'Full-stack Engineer',
    org: 'Independent',
    description:
      'Shipping end-to-end products for clients — from realtime dashboards to AI-powered SaaS. Owning architecture, design systems, and delivery.',
    tags: ['Next.js', 'TypeScript', 'AI', 'Realtime'],
  },
  {
    period: '2024',
    title: 'Frontend Engineer',
    org: 'Agency Contract',
    description:
      'Built award-style marketing sites with scroll-driven motion and bespoke CMS integrations. Focused on performance budgets and accessibility.',
    tags: ['React', 'GSAP', 'Performance', 'A11y'],
  },
  {
    period: '2023',
    title: 'Building in Public',
    org: 'Open Source',
    description:
      'Started publishing open-source components and writing about web performance. Deep dive into design systems and animation engineering.',
    tags: ['Open Source', 'Design Systems', 'DX'],
  },
  {
    period: '2022',
    title: 'Learning the Craft',
    org: 'Foundations',
    description:
      'Began with fundamentals — HTML, CSS, JavaScript — then moved into React and the modern frontend ecosystem. Built dozens of small projects.',
    tags: ['Fundamentals', 'React', 'Curiosity'],
  },
];

export type Stat = { value: number; suffix: string; label: string };

export const stats: Stat[] = [
  { value: 5, suffix: '+', label: 'Projects shipped' },
  { value: 3, suffix: '+', label: 'Years learning' },
  { value: 10, suffix: '+', label: 'Technologies' },
];

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export type SocialLink = { label: string; href: string; icon: string };

export const socials: SocialLink[] = [
  { label: 'Email', href: 'mailto:hello@nexora.dev', icon: 'mail' },
  { label: 'GitHub', href: 'https://github.com', icon: 'github' },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  { label: 'Telegram', href: 'https://telegram.org', icon: 'telegram' },
];
