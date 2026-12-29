/** A plain-text version of the whole site for AI assistants (llmstxt.org). */
import { CASE_STUDIES } from '@/app/data/case-studies';
import {
  CERTIFICATIONS, EDUCATION, EMAIL, MILESTONES, MORE_WORK, POSTS, ROLES, SOCIALS, STAGES, TERRAFORM_URL, TESTIMONIALS, WORK,
} from '@/app/data/portfolio';
import { DESCRIPTION, NAME, SITE_URL, UPDATED } from '@/app/data/site';

export const dynamic = 'force-static';

const section = (title: string, lines: string[]) => `## ${title}\n\n${lines.join('\n')}`;

export function GET() {
  const now = ROLES[0];
  const body = [
    `# ${NAME}`,
    `> ${DESCRIPTION}`,
    `${NAME} is a full-stack software engineer based in Lagos, Nigeria, working across design, frontend, backend, cloud and DevOps since 2020. Current role: ${now.role} at ${now.company} (${now.dates}). Available for new roles. Last updated ${UPDATED}.`,
    section('Contact', [
      `- Website: ${SITE_URL}`,
      `- Email: ${EMAIL}`,
      ...SOCIALS.map(({ label, href }) => `- ${label}: ${href}`),
    ]),
    section('Experience', ROLES.map(({ role, company, dates, desc }) => `- ${role}, ${company} (${dates}): ${desc}`)),
    section('Skills', STAGES.map(({ name, tools }) => `- ${name}: ${tools}`)),
    section('How the DevOps work is done', MILESTONES.map(({ title, desc }) => `- ${title}: ${desc}`)),
    section('Case studies', CASE_STUDIES.map(({ slug, seo, intro }) => `- [${seo.title}](${SITE_URL}/work/${slug}): ${intro}`)),
    section('Projects', [
      ...[...WORK, ...MORE_WORK].map(({ name, href, stack }) => `- [${name}](${href}): ${stack}`),
      `- [Terraform on AWS](${TERRAFORM_URL}): infrastructure as code that provisions EC2 instances`,
    ]),
    section('Certifications and education', [
      ...CERTIFICATIONS.map(({ name, issuer, href }) => `- ${href ? `[${name}](${href})` : name} (${issuer})`),
      ...EDUCATION.map(({ name, tag, detail }) => `- ${name} (${tag}): ${detail}`),
    ]),
    section('What clients say', TESTIMONIALS.map(({ person, role, quote }) => `- ${person}, ${role}: “${quote}”`)),
    section('Writing and video', POSTS.map(({ title, href, desc, meta }) => `- [${title}](${href}) (${meta.join(', ')}): ${desc}`)),
  ].join('\n\n');
  return new Response(`${body}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
