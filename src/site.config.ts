/**
 * Single user-facing config entry for Anglefeint.
 * Edit this file only. Other files under src/config/* and src/i18n/* are adapters.
 */
import { defineThemeConfig } from './site.config.defaults.ts';

export type {
  AboutConfig,
  LocaleCode,
  LocaleConfig,
  LocaleMetaConfig,
  LocaleSiteConfig,
  NormalizedLocaleConfig,
  NormalizedThemeI18nConfig,
  SocialLink,
  ThemeConfig,
  ThemeI18nConfig,
} from './site.config.schema.ts';
export { DEFAULT_ABOUT_CONFIG, defineThemeConfig } from './site.config.defaults.ts';
export { normalizeI18nConfig } from './site.config.runtime.ts';

/**
 * Edit this object only.
 * Omitted fields safely fall back to theme defaults.
 */
export const THEME_CONFIG = defineThemeConfig({
  site: {
    title: 'William Miramontes',
    description:
      'Aspiring cybersecurity professional and IT enthusiast documenting labs, certifications, and hands-on learning.',
    url: 'https://github.com/yoboibill23',
    author: 'William Miramontes',
    tagline: 'Cybersecurity student. CompTIA A+ in progress. Always learning.',
  },
  social: {
    links: [
      { label: 'GitHub', href: 'https://github.com/yoboibill23' },
      { label: 'LinkedIn', href: 'https://linkedin.com/in/william-miramontes-244790406' },
    ],
  },
  i18n: {
    defaultLocale: 'en',
    locales: {
      en: {
        meta: { label: 'English', hreflang: 'en', ogLocale: 'en_US' },
        site: {
          hero: "Hi, I'm William — a bilingual cybersecurity enthusiast working toward CompTIA A+ and building real skills through TryHackMe labs, hands-on tools, and projects like this site. This is where I document what I learn.",
        },
        about: {
          metaLine: '$ profile booted | mode: cybersecurity-learner',
          sections: {
            who: "I'm William Miramontes, a bilingual (English/Spanish) IT and cybersecurity enthusiast based in Florida. I completed the TryHackMe Pre-Security learning path and I'm actively working through Cybersecurity 101 while preparing for my CompTIA A+ certification. I come from a management background where I led teams under pressure — now I'm channeling that same discipline into breaking into the security field.",
            what: 'I focus on networking fundamentals, cybersecurity principles, and hands-on lab work covering reconnaissance, penetration testing concepts, and web security basics (HTTP, DNS, common web attacks). I also build projects like this portfolio to apply what I learn in real environments — not just on paper.',
            ethos: [
              'Hands-on first — labs over lectures.',
              'Document everything you learn.',
              'Security mindset: assume nothing is safe by default.',
              'Bilingual communication is a skill, not a footnote.',
              'Leadership experience transfers — managing people teaches you to manage incidents.',
            ],
            now: 'Currently: TryHackMe Cybersecurity 101 path | CompTIA A+ certification prep | Building this portfolio site with Astro and Git.',
            contactLead:
              'Open to entry-level IT support, help desk, SOC analyst, or cybersecurity internship roles.',
            signature: '> William Miramontes',
          },
          contact: {
            email: 'miramonteswilliam752@gmail.com',
            githubUrl: 'https://github.com/yoboibill23',
            githubLabel: 'GitHub',
          },
        },
      },
    },
  },
});
