/** Content for the home page. Copy and order follow the Figma file. */
import { CASE_STUDIES } from './case-studies';

export const EMAIL = 'pelumiisola87@gmail.com';

export const SOCIALS = [
  { label: 'GitHub', width: 43, href: 'https://github.com/philtechphilips' },
  { label: 'LinkedIn', width: 51, href: 'https://www.linkedin.com/in/pelumi-isola-84661821a' },
  { label: 'X', width: 10, href: 'https://x.com/softwareengng' },
];

/** `width` is the label's width in the design. It keeps the nav spacing exact. */
export const SECTIONS = [
  { id: 'work', label: 'Work', width: 31 },
  { id: 'stack', label: 'Stack', width: 36 },
  { id: 'devops', label: 'DevOps', width: 49 },
  { id: 'experience', label: 'Experience', width: 68 },
  { id: 'credentials', label: 'Credentials', width: 70 },
];

/** Three columns of the moving screenshot wall, top to bottom. */
export const WALL: { name: string; src: string }[][] = [
  [
    { name: 'Paxform', src: '/images/paxform.png' },
    { name: 'Firacard', src: '/images/firacard.png' },
    { name: 'Reyts', src: '/images/reyts.png' },
    { name: '69 Agency', src: '/images/69agency.png' },
    { name: 'Aralya', src: '/images/aralya.png' },
  ],
  [
    { name: 'VPSPilot', src: '/images/vpspilot.png' },
    { name: 'Autofill AI', src: '/images/autofill_ai.png' },
    { name: 'Square Angle', src: '/images/squareangle.png' },
    { name: 'Agape Baptist College', src: '/images/agape.png' },
    { name: 'Scan If Hurt', src: '/images/scanifhurt.png' },
  ],
  [
    { name: 'SynqDB', src: '/images/Synqdb.png' },
    { name: 'Offerra', src: '/images/Offerra.png' },
    { name: 'Peoples Advisor', src: '/images/peoplesadvisor.png' },
    { name: '69 Entertainment', src: '/images/69entertainment.png' },
    { name: 'CreatorXDeal', src: '/images/creatorxdeal.png' },
  ],
];

/** [label, width in the design at 30px type] */
export const TEAMS: [string, number][] = [
  ['AB InBev', 109], ['Paxform', 107], ['Playa Music', 145], ['Xttreme Developers', 252], ['Philtech', 96],
];

export const TOOLS: [string, number][] = [
  ['Figma', 78], ['React', 73], ['Next.js', 81], ['TypeScript', 137], ['React Native', 158],
  ['Tailwind CSS', 166], ['Node.js', 91], ['NestJS', 86], ['Python', 85], ['PostgreSQL', 149],
  ['AWS', 59], ['Kubernetes', 141], ['Terraform', 129], ['GitHub Actions', 185],
];

export interface WorkItem {
  name: string;
  stack: string;
  src: string;
  href: string;
  /** Placement inside the 1224px wide canvas: left, top, width, tile height. */
  at: [number, number, number, number];
}

/** The two case studies, at the top of the same canvas as the projects. */
const CASE_PLACES: WorkItem['at'][] = [
  [0, 0, 720, 457],
  [824, 330, 400, 257],
];

export const CASE_CARDS: WorkItem[] = CASE_STUDIES.map(({ slug, name, kind, hero }, i) => ({
  name,
  stack: `Case study · ${kind}`,
  src: hero.src,
  href: `/work/${slug}`,
  at: CASE_PLACES[i],
}));

/** The seven projects shown in the design. */
export const WORK: WorkItem[] = [
  { name: 'Paxform', stack: 'Laravel, React, Node.js', src: '/images/paxform.png', href: 'https://paxform.com/', at: [504, 970, 720, 457] },
  { name: 'VPSPilot', stack: 'Next.js, FastAPI, Python', src: '/images/vpspilot.png', href: 'https://vpspilot-app.pelumiisola.tech/', at: [0, 1300, 400, 257] },
  { name: 'SynqDB', stack: 'Next.js, Node.js, TypeScript', src: '/images/Synqdb.png', href: 'https://synqdb.live', at: [824, 1620, 400, 257] },
  { name: 'Offerra', stack: 'Next.js, Node.js, TypeScript', src: '/images/Offerra.png', href: 'https://offerra.app', at: [0, 1740, 720, 457] },
  { name: 'Reyts', stack: 'Laravel, React', src: '/images/reyts.png', href: 'https://reyts.com/', at: [820, 2060, 300, 195] },
  { name: 'Autofill AI', stack: 'TypeScript, AI', src: '/images/autofill_ai.png', href: 'https://www.autofill.live/', at: [496, 2370, 520, 332] },
  { name: 'Firacard', stack: 'Next.js, Node.js', src: '/images/firacard.png', href: 'https://firacard.com/', at: [0, 2390, 400, 257] },
];

/** The rest, revealed by the "All projects" button. Newest first; the big slots go to the busiest screens. */
export const MORE_WORK: WorkItem[] = [
  { name: 'The Iris Co.', stack: 'Laravel, Alpine.js', src: '/images/theirisco.png', href: 'https://theirisco.africa/', at: [0, 0, 720, 457] },
  { name: 'Scan If Hurt', stack: 'React, Vite, Supabase', src: '/images/scanifhurt.png', href: 'https://admin.scanifhurt.com/', at: [824, 160, 400, 257] },
  { name: 'Ruthless Engine', stack: 'Next.js, Node.js', src: '/images/ruthless-engine.png', href: 'https://engine.ruthlesstalent.com/', at: [0, 620, 400, 257] },
  { name: 'Visibill Hub', stack: 'Laravel, Alpine.js', src: '/images/visibillhub.png', href: 'https://www.visibillhub.com/', at: [504, 580, 720, 457] },
  { name: 'Pagio CRM', stack: 'Next.js', src: '/images/pagio-crm.png', href: 'https://crm-pagio.co.uk/', at: [104, 1000, 300, 195] },
  { name: 'Aralya', stack: 'Next.js, Vercel', src: '/images/aralya.png', href: 'https://www.aralya.ph/', at: [504, 1200, 720, 457] },
  { name: 'CreatorXDeal', stack: 'Next.js, Node.js', src: '/images/creatorxdeal.png', href: 'https://www.creatorxdeal.com/', at: [0, 1360, 400, 257] },
  { name: 'Peoples Advisor', stack: 'Laravel, Tailwind CSS', src: '/images/peoplesadvisor.png', href: 'https://www.peopleadvisor.org/', at: [824, 1820, 400, 257] },
  { name: 'Square Angle', stack: 'Laravel, Alpine.js', src: '/images/squareangle.png', href: 'https://squareangle.nl/', at: [0, 1780, 720, 457] },
  { name: 'Agape Baptist College', stack: 'React, Laravel, MySQL', src: '/images/agape.png', href: 'https://www.agapebaptistcollege.com.ng/', at: [820, 2200, 300, 195] },
  { name: '69 Agency', stack: 'Laravel, Alpine.js, MySQL', src: '/images/69agency.png', href: 'https://69agency.co.uk/', at: [496, 2510, 520, 332] },
  { name: '69 Entertainment', stack: 'Laravel, Alpine.js, MySQL', src: '/images/69entertainment.png', href: 'https://69entertainment.com/', at: [0, 2485, 400, 257] },
];

export const TESTIMONIALS = [
  {
    initials: 'BM',
    person: 'Bibin Mathew',
    role: 'Client, project collaboration',
    quote:
      'Excellent communication skills and very understanding throughout the project. Able to develop solutions starting from basic ideas and turn them into well-structured implementations. Very strong in technology and has impressive UI/UX skills. Highly cooperative, professional, and easy to work with. Strongly recommended!',
  },
  {
    initials: 'PS',
    person: 'Philip Sidener',
    role: 'Client, freelance project',
    quote:
      'Amazing freelancer who completed the job quickly and with impressive knowledge. Communicates well, delivers exactly what is needed, and goes above and beyond. I would absolutely love to work with them again.',
  },
  {
    initials: 'I',
    person: 'Isaiah',
    role: 'Client, contract work',
    quote:
      'Working with Pelumi was an excellent experience. He is very easy to work with, communicates promptly, and always makes sure everything is clear before proceeding. The turnaround time was impressively fast without compromising quality, the results were exactly what I needed. I highly recommend him and will definitely work with him again in the future.',
  },
];

export interface Certification {
  name: string;
  issuer: string;
  badge: string;
  /** Public verification link. The card becomes clickable once this is set. */
  href?: string;
}

export const CERTIFICATIONS: Certification[] = [
  { name: 'AWS Solutions Architect', issuer: 'Associate, Amazon Web Services', badge: '/images/portfolio/badge-aws-saa.png', href: 'https://www.credly.com/badges/c60b09af-5e4b-4e5d-9851-37e54c333225/public_url' },
  // { name: 'Terraform Associate', issuer: 'Associate, HashiCorp', badge: '/images/portfolio/badge-terraform.png' },
  { name: 'AWS Cloud Practitioner', issuer: 'Foundational, Amazon Web Services', badge: '/images/portfolio/badge-aws-ccp.png', href: 'https://www.credly.com/badges/410f60c3-7b0a-4a37-b758-6c1ab90a8677/public_url' },
];

export const EDUCATION = [
  { name: 'BEng', tag: 'In progress', tagWidth: 58, detail: 'Bachelor of Engineering', current: true },
  { name: 'HND', tag: '2023 to 2025', tagWidth: 69, detail: 'Computer Engineering, Yaba College of Technology. Distinction, best graduating student.' },
  { name: 'ND', tag: '2018 to 2020', tagWidth: 67, detail: 'Computer Engineering, Yaba College of Technology. Distinction, best graduating student.' },
  { name: 'NYSC', tag: '2025', tagWidth: 27, detail: 'National Youth Service Corps, exemption certificate.' },
];

export const STAGES = [
  { name: 'Design', width: 188, count: '04', tools: 'Figma, UI and UX, design systems, prototyping' },
  { name: 'Frontend', width: 246, count: '06', tools: 'React, Next.js, TypeScript, React Native, Tailwind CSS, Alpine.js' },
  { name: 'Backend', width: 239, count: '11', tools: 'Node.js, NestJS, Express, Python, FastAPI, Laravel, PostgreSQL, MongoDB, Redis, RabbitMQ, Azure Service Bus' },
  { name: 'Security', width: 223, count: '04', tools: 'OAuth 2.0, OpenID Connect, JWT, role-based access control' },
  { name: 'Cloud', width: 163, count: '07', tools: 'AWS, Amazon EKS, Kubernetes, Docker, Terraform, Linux, Nginx' },
  { name: 'DevOps', width: 224, count: '08', tools: 'GitHub Actions, Helm, ArgoCD, Prometheus, Grafana, OpenTelemetry, Loki, CloudWatch' },
];

export const MILESTONES = [
  { label: '01  SECURE', title: 'Security in the pipeline', desc: 'Automated vulnerability scans run in CI/CD, so problems are caught before a release, not after it.' },
  { label: '02  PACKAGE', title: 'Containers on Kubernetes', desc: 'Services ship as Docker containers and run on Amazon EKS, packaged with Helm.' },
  { label: '03  PROVISION', title: 'Infrastructure as code', desc: 'AWS infrastructure is defined in Terraform, so every environment is versioned and repeatable.' },
  { label: '04  DELIVER', title: 'Releases on autopilot', desc: 'GitHub Actions builds and tests each change, then ArgoCD rolls it out to the cluster.' },
  { label: '05  OBSERVE', title: 'Eyes on production', desc: 'Prometheus, Grafana, Loki and OpenTelemetry show how the system behaves under real traffic.' },
];

export const VPSPILOT_URL = 'https://vpspilot-app.pelumiisola.tech/';
export const TERRAFORM_URL = 'https://github.com/philtechphilips/terraform_aws_ec2';
export const X_URL = 'https://x.com/softwareengng';

export const POSTS = [
  {
    title: 'Hardcoding API keys in 2026?',
    desc: 'Keys are not usernames. Keep them in environment variables and secret managers, never in source code.',
    meta: ['X video, 0:58', 'Aug 2026'],
    href: 'https://x.com/softwareengng/status/2088171120239222814',
  },
  {
    title: 'Your logs should tell a story',
    desc: 'If console.log() is the whole debugging strategy, we need to talk. What happened, where, and when.',
    meta: ['X video, 1:51', 'Aug 2026'],
    href: 'https://x.com/softwareengng/status/2087438260922368498',
  },
  {
    title: 'Code ownership in the era of AI',
    desc: 'AI writes code faster, but when production breaks it will not take the blame. You will.',
    meta: ['X video, 2:35', 'Aug 2026'],
    href: 'https://x.com/softwareengng/status/2087687876003652020',
  },
];

export const ROLES = [
  {
    company: 'AB InBev',
    desc: 'Build and scale backend systems for teams across Africa, shipping features end to end with frontend and product.',
    role: 'Backend Engineer',
    dates: 'Mar 2024 to now',
  },
  {
    company: 'Paxform',
    desc: 'Integrated CRM, payment and identity APIs, worked on the V2 dashboard redesign and reviewed code for five engineers.',
    role: 'Senior Software Engineer',
    dates: 'Jan to Oct 2025',
  },
  {
    company: 'Playa Music',
    desc: 'Integrated AI models for playlist and composition generation, with APIs on Node.js and MongoDB.',
    role: 'Software Engineer',
    dates: 'Jul 2023 to Mar 2024',
  },
  {
    company: 'Xttreme Developers',
    desc: 'Built Laravel and React apps from Figma designs for clients in Nigeria and abroad, with security scans in CI/CD.',
    role: 'Full-Stack Developer',
    dates: 'Jun 2020 to Jul 2023',
  },
  {
    company: 'Philtech',
    desc: 'Built a school portal and a learning management system, and ran hosting and deployment.',
    role: 'Full-Stack Developer',
    dates: 'Apr 2020 to Oct 2022',
  },
];
