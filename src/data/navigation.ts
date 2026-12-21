import type { Locale } from '../lib/content'
import type { Section } from '../lib/routes'

export const navigation = {
  en: {
    home: 'Home',
    projects: 'Projects',
    'case-studies': 'Case studies',
    experience: 'Experience',
    skills: 'Skills',
    about: 'About',
    resume: 'Résumé',
    contact: 'Get in touch',
    main: 'Main navigation',
    more: 'More pages',
    menu: 'Menu',
    skip: 'Skip to content',
    language: 'Language',
    theme: 'Color theme',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
    back: 'Back to top',
  },
  tr: {
    home: 'Ana sayfa',
    projects: 'Projeler',
    'case-studies': 'Vaka analizleri',
    experience: 'Deneyim',
    skills: 'Yetkinlikler',
    about: 'Hakkımda',
    resume: 'Özgeçmiş',
    contact: 'İletişim',
    main: 'Ana menü',
    more: 'Diğer sayfalar',
    menu: 'Menü',
    skip: 'İçeriğe geç',
    language: 'Dil',
    theme: 'Renk teması',
    light: 'Açık',
    dark: 'Koyu',
    system: 'Sistem',
    back: 'Başa dön',
  },
} satisfies Record<
  Locale,
  Record<
    | Section
    | 'main'
    | 'more'
    | 'menu'
    | 'skip'
    | 'language'
    | 'theme'
    | 'light'
    | 'dark'
    | 'system'
    | 'back',
    string
  >
>
