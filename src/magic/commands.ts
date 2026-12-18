import { Briefcase, Copy, Download, FileText, FolderGit2, Github, Linkedin, Moon, Sun, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PAGES } from '../app/pages';
import { projects } from '../content/projects';
import { experiences } from '../content/experience';
import { coreSkills } from '../content/skills';

export const CONTACT_EMAIL = 'koratabhaym@gmail.com';

export type Command =
  | { id: string; group: string; title: string; hint?: string; keywords: string; icon: LucideIcon; kind: 'navigate'; to: string }
  | { id: string; group: string; title: string; hint?: string; keywords: string; icon: LucideIcon; kind: 'open'; href: string; download?: boolean }
  | { id: string; group: string; title: string; hint?: string; keywords: string; icon: LucideIcon; kind: 'copy-email' | 'toggle-theme' };

// Everything the palette can do. It is built from the site's content, so a new
// page, project or job shows up here by itself.
export function buildCommands(theme: 'dark' | 'light'): Command[] {
  const pages: Command[] = PAGES.map(page => ({
    id: `page:${page.path}`,
    group: 'Pages',
    title: page.label,
    keywords: page.label,
    icon: page.path === '/about' ? User : page.path === '/experience' ? Briefcase : page.path === '/projects' ? FolderGit2 : FileText,
    kind: 'navigate',
    to: page.path,
  }));

  const projectCommands: Command[] = projects.map(project => ({
    id: `project:${project.slug}`,
    group: 'Projects',
    title: project.title,
    hint: project.highlight,
    keywords: `${project.title} ${project.tags.join(' ')} ${project.domains.join(' ')} ${project.description}`,
    icon: FolderGit2,
    kind: 'navigate',
    to: `/projects/${project.slug}`,
  }));

  const jobCommands: Command[] = experiences.map(job => ({
    id: `job:${job.company}`,
    group: 'Experience',
    title: job.company,
    hint: `${job.role} · ${job.period}`,
    keywords: `${job.company} ${job.role} ${job.location}`,
    icon: Briefcase,
    kind: 'navigate',
    to: '/experience',
  }));

  const skillCommands: Command[] = coreSkills.map(c => ({
    id: `skills:${c.category}`,
    group: 'Skills',
    title: c.category,
    hint: c.skills.slice(0, 4).join(', '),
    keywords: `${c.category} ${c.skills.join(' ')}`,
    icon: User,
    kind: 'navigate',
    to: '/about',
  }));

  const actions: Command[] = [
    { id: 'copy-email', group: 'Actions', title: 'Copy email address', hint: CONTACT_EMAIL, keywords: 'email mail contact copy', icon: Copy, kind: 'copy-email' },
    { id: 'cv', group: 'Actions', title: 'Download CV', keywords: 'cv resume download pdf', icon: Download, kind: 'open', href: '/Abhay_Korat_Lead_Engineer.pdf', download: true },
    { id: 'portfolio-pdf', group: 'Actions', title: 'Download portfolio PDF', keywords: 'portfolio projects download pdf', icon: Download, kind: 'open', href: '/Portfolio_Abhay_Korat.pdf', download: true },
    { id: 'cover-letter', group: 'Actions', title: 'Download cover letter', keywords: 'cover letter download pdf', icon: Download, kind: 'open', href: '/Cover_letter_Mobile_Engineer.pdf', download: true },
    { id: 'linkedin', group: 'Actions', title: 'Open LinkedIn', hint: 'linkedin.com/in/abhaykorat', keywords: 'linkedin social profile', icon: Linkedin, kind: 'open', href: 'https://linkedin.com/in/abhaykorat' },
    { id: 'github', group: 'Actions', title: 'Open GitHub', hint: 'github.com/abhuzz', keywords: 'github code social', icon: Github, kind: 'open', href: 'https://github.com/abhuzz' },
    {
      id: 'theme',
      group: 'Actions',
      title: theme === 'light' ? 'Switch to Deep Space (dark)' : 'Switch to Nebula Light',
      keywords: 'theme dark light mode colour color appearance nebula deep space',
      icon: theme === 'light' ? Moon : Sun,
      kind: 'toggle-theme',
    },
  ];

  return [...pages, ...actions, ...projectCommands, ...jobCommands, ...skillCommands];
}

// Every word typed must appear somewhere; matches in the title rank first.
export function filterCommands(commands: Command[], query: string): Command[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return commands.filter(c => c.group === 'Pages' || c.group === 'Actions');
  return commands
    .map(c => {
      const title = c.title.toLowerCase();
      const text = `${title} ${c.keywords.toLowerCase()}`;
      if (!words.every(w => text.includes(w))) return null;
      const score = words.reduce((s, w) => s + (title.startsWith(w) ? 3 : title.includes(w) ? 2 : 0), 0);
      return { c, score };
    })
    .filter((x): x is { c: Command; score: number } => x !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, 30)
    .map(x => x.c);
}
