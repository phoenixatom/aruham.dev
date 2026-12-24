// Content for the page. Career details come from the November 2026 resume.

import {
  AirplaneTiltIcon, BankIcon, BookOpenIcon, BrowserIcon, CalendarBlankIcon, ChartLineIcon, CirclesFourIcon, CodeIcon,
  FishIcon, FlaskIcon, GithubLogoIcon, InstagramLogoIcon, LinkedinLogoIcon, MapPinIcon, PencilSimpleLineIcon,
  SmileyIcon, TerminalWindowIcon, WavesIcon, WindIcon, XLogoIcon,
} from '@phosphor-icons/react'

export const BIO =
  "Systems engineer and startup co-founder. I'm a founding engineer at a stealth startup and CTO at SeaStack, where we create tech that works beautifully and grows with purpose. 9+ years of shipping secure software, and I still love building clean, scalable systems that solve real problems."

export const LINKS = [
  { icon: XLogoIcon, title: 'Twitter', subtitle: '@aruhamm', href: 'https://twitter.com/aruhamm' },
  { icon: InstagramLogoIcon, title: 'Instagram', subtitle: '@arhamm.m', href: 'https://instagram.com/arhamm.m' },
  { icon: LinkedinLogoIcon, title: 'LinkedIn', subtitle: "Let's connect", href: 'https://linkedin.com/in/mohamedaruham' },
  { icon: GithubLogoIcon, title: 'GitHub', subtitle: 'phoenixatom', href: 'https://github.com/phoenixatom' },
  { icon: PencilSimpleLineIcon, title: 'Personal Blog', subtitle: 'blog.aruham.dev', href: 'https://blog.aruham.dev' },
  { icon: CalendarBlankIcon, title: 'Set up a meeting', subtitle: 'Calendly', href: 'https://calendly.com/c4arham?hide_gdpr_banner=1' },
]

export const WORK = [
  { icon: TerminalWindowIcon, title: 'Systems Engineer', subtitle: 'Stealth Startup', years: 'Now', wide: true },
  { icon: WavesIcon, title: 'CTO', subtitle: 'SeaStack', years: 'Now', href: 'https://seastack.mv', wide: true },
  { icon: FlaskIcon, title: 'Head of R&D', subtitle: 'Shall Unite, joined as engineer', years: '2022–25' },
  { icon: CodeIcon, title: 'Software Engineer', subtitle: 'Arcils', years: '2021–22' },
  { icon: BrowserIcon, title: 'Web Developer', subtitle: 'Javaabu', years: '2019' },
  { icon: BankIcon, title: 'Software Developer', subtitle: 'Maldives Inland Revenue', years: '2016–18' },
]

export const PROJECTS = [
  { icon: FishIcon, title: 'Thila', subtitle: 'Dive the Maldives in your browser', href: 'https://thila.seastack.mv' },
  { icon: CirclesFourIcon, title: 'Ohvalhu', subtitle: 'Maldivian mancala in WebGPU', href: 'https://ov.seastack.mv' },
  { icon: WindIcon, title: 'Cyclone Kaani', subtitle: 'The storm, day by day', href: 'https://kaani.seastack.mv' },
  { icon: MapPinIcon, title: 'mvproblems', subtitle: 'Report problems on your island', href: 'https://mvproblems.seastack.mv' },
  { icon: BookOpenIcon, title: 'EzKobo', subtitle: 'iPhone to Kobo over Wi‑Fi', href: 'https://github.com/phoenixatom/ezkobo' },
  { icon: ChartLineIcon, title: 'Majlis Petition Monitor', subtitle: 'Live e-petition tracking', href: 'https://github.com/phoenixatom/majilis-petition-tracker' },
  { icon: SmileyIcon, title: 'Dhivatars in .NET', subtitle: 'Avatars from Dhivehi names', href: 'https://github.com/phoenixatom/DhivatarSharp' },
  { icon: AirplaneTiltIcon, title: 'GAN Flights', subtitle: 'API for GAN flights', href: 'https://github.com/phoenixatom/gan-flights' },
]

export const AWARDS = [
  { title: 'Maldives Datathon 2026', result: '1st place' },
  { title: 'Maldives Youth Hack 2025', result: '1st place' },
  { title: 'PLEASE Hack 2025', result: 'National award' },
  { title: 'Maldives Youth Hack 2024', result: '1st place' },
  { title: 'Debunkathon 2023', result: '1st place' },
  { title: 'Maldives Ocean Hackathon 2023', result: '4th place' },
]

export const CERTIFICATIONS = [
  { title: 'CompTIA Security+', year: '2025' },
  { title: 'AWS Solutions Architect, Associate', year: '2025' },
  { title: 'Project Management (CAPM)', year: '2025' },
  { title: 'Google Cybersecurity', year: '2024' },
  { title: 'Fortinet NSE 1 and 2', year: '2023' },
  { title: 'Azure Fundamentals', year: '2022' },
]

// JCI is Junior Chamber International
export const VOLUNTEERING = [
  { title: 'Executive Director', subtitle: 'JCI Maldives', years: '2023' },
  { title: 'President', subtitle: 'JCI Addu', years: '2022' },
  { title: 'Vice President', subtitle: 'JCI Addu', years: '2021' },
  { title: 'Communications Director', subtitle: 'JCI Maldives', years: '2019' },
]

export const SKILLS = [
  { title: 'Languages', items: ['Python', 'TypeScript', 'C#', 'Rust', 'Go'] },
  { title: 'Apps', items: ['React', 'Flutter', '.NET', 'Kotlin', 'Swift'] },
  { title: 'Cloud', items: ['AWS', 'Cloudflare', 'Linux servers', 'CI/CD pipelines', 'Self-hosted tools'] },
  { title: 'Security', items: ['Penetration testing', 'Web and API security', 'Network security', 'API authentication', 'Site-to-site VPNs'] },
]
