export interface Shot {
  caption: string;
  src: string;
  size: [number, number];
}

export interface CaseStudy {
  slug: string;
  number: string;
  /** Name used on the project card and in the "next" link. */
  name: string;
  kind: string;
  title: [string, string];
  /** For the browser tab, search results and shared links. */
  seo: { title: string; description: string };
  published: string;
  intro: string;
  /** `width` is the column's width in the design. */
  meta: { label: string; value: string; width: number; href?: string }[];
  hero: { src: string; size: [number, number]; top?: boolean };
  story: { title: string; body: string }[];
  /** Large, small, small, large. */
  gallery: [Shot, Shot, Shot, Shot];
}

const image = (name: string) => `/images/case-studies/${name}.webp`;

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'sukuu',
    number: '01',
    name: 'Ṣùkúù',
    kind: 'Product design',
    title: ['Ṣùkúù,', 'school on WhatsApp'],
    seo: {
      title: 'Ṣùkúù (Sukuu) case study: school on WhatsApp',
      description: 'How Pelumi Isola designed the landing page for Ṣùkúù (Sukuu), an AI that runs a school from WhatsApp in English, Yoruba, Igbo, Hausa and Pidgin.',
    },
    published: '2026-12-18',
    intro:
      'Ṣùkúù lets a school run itself from WhatsApp, with an AI that understands English, Yoruba, Igbo, Hausa and Pidgin. I designed the landing page to make that feel simple, local and trustworthy, and to show that every school can make it its own.',
    meta: [
      { label: 'ROLE', value: 'Product design', width: 98 },
      { label: 'YEAR', value: '2026', width: 34 },
      { label: 'TOOLS', value: 'Figma', width: 46 },
      { label: 'LINK', value: 'sukuu.ng', width: 57, href: 'https://sukuu.ng' },
    ],
    hero: { src: image('sukuu'), size: [2448, 2621], top: true },
    story: [
      { title: 'The brief', body: 'Explain a new kind of school software to owners who already live in WhatsApp, without it looking like another admin dashboard template.' },
      { title: 'The approach', body: 'A centred hero, a short how-it-works, then features grouped by the people who use them. Multilingual examples carry the African feel the brand needed.' },
      { title: 'Making it theirs', body: 'Schools can fully customise Ṣùkúù: results, ID cards, testimonials and more. The page puts that front and centre so owners can picture their own school in it.' },
    ],
    gallery: [
      { caption: 'For your team', src: image('sukuu-team'), size: [1440, 1018] },
      { caption: 'Security', src: image('sukuu-security'), size: [1440, 780] },
      { caption: 'Features', src: image('sukuu'), size: [2448, 2621] },
      { caption: 'How it works', src: image('sukuu-how-it-works'), size: [2072, 1000] },
    ],
  },
  {
    slug: 'portfolio',
    number: '02',
    name: 'This portfolio',
    kind: 'Design & build',
    title: ['This portfolio,', 'end to end'],
    seo: {
      title: 'Portfolio case study: design, build and motion',
      description: 'How Pelumi Isola designed and built pelumiisola.tech from a blank file: one ember accent, a pixel π mark, and motion that feels considered.',
    },
    published: '2026-12-18',
    intro:
      'My own site, rebuilt from a blank file to show the whole range of what I do: frontend, backend and cloud/DevOps. Black, grey and one ember accent, a pixel π mark, and motion that feels considered rather than busy.',
    meta: [
      { label: 'ROLE', value: 'Design & build', width: 94 },
      { label: 'YEAR', value: '2026', width: 34 },
      { label: 'TOOLS', value: 'Figma', width: 46 },
      { label: 'LINK', value: 'pelumiisola.tech', width: 105, href: 'https://pelumiisola.tech' },
    ],
    hero: { src: image('portfolio'), size: [1440, 900] },
    story: [
      { title: 'The problem', body: 'My old site didn’t show the full picture. The frontend work, the backend systems and the DevOps side all needed a place in one story.' },
      { title: 'The system', body: 'Urbanist throughout, grain over flat colour, one accent, and a pixel language that starts at the π mark and ends in the portrait.' },
      { title: 'The motion', body: 'An opening counter sets the pace, headings reveal line by line from behind masks, and project images settle as they scroll into view.' },
    ],
    gallery: [
      { caption: 'Selected work', src: image('portfolio-work'), size: [1440, 2514] },
      { caption: 'The stack', src: image('portfolio-stack'), size: [1440, 1481] },
      { caption: 'Experience', src: image('portfolio-experience'), size: [1440, 1065] },
      { caption: 'DevOps', src: image('portfolio-devops'), size: [1440, 2788] },
    ],
  },
];
