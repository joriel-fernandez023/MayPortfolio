import profileImg from './assets/MayProfile.jpg'
import weddingImg from './assets/project-wedding.svg'
import coffeeImg from './assets/project-coffee.svg'

/**
 * Edit this file to personalise the portfolio.
 * Everything shown on the site (name, skills, projects, links) lives here.
 */
export const profile = {
  name: 'May Salan',
  initials: 'MS',
  role: 'Information Technology Student',
  school: 'Central Philippines State University (CPSU) — Main Campus',
  // TODO: replace with your real email address
  email: 'maysalan@cpsu.edu.ph',
  // Profile photo lives in src/assets/MayProfile.jpg
  avatar: profileImg,
}

export const typedRoles = [
  'Information Technology Student',
  'Aspiring Web Developer',
  'Creative Digital Designer',
  'Continuous Learner',
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export type Skill = {
  name: string
  level: number
}

export const skills: Skill[] = [
  { name: 'HTML & CSS', level: 90 },
  { name: 'Responsive Web Design', level: 85 },
  { name: 'JavaScript', level: 80 },
  { name: 'UI / UX & Digital Design', level: 80 },
  { name: 'Programming Fundamentals', level: 80 },
  { name: 'React', level: 75 },
  { name: 'Git & GitHub', level: 75 },
  { name: 'TypeScript', level: 70 },
]

export const tools = [
  'VS Code',
  'GitHub',
  'Figma',
  'Canva',
  'Vite',
  'React',
  'Bootstrap',
]

export type Project = {
  title: string
  category: string
  description: string
  image: string
  url: string
  tags: string[]
}

export const projects: Project[] = [
  {
    title: 'Wedding Invitation',
    category: 'Web Design · School Project',
    description:
      'An elegant online wedding invitation that presents the couple, ceremony details, and RSVP information in a romantic, mobile-friendly layout.',
    image: weddingImg,
    url: 'https://wed-inv-taupe.vercel.app/',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
  },
  {
    title: 'OnlineCoffeeShop',
    category: 'Web Development · School Project',
    description:
      'A coffee shop website concept where customers can browse the menu, discover featured drinks, and place orders online with ease.',
    image: coffeeImg,
    url: 'https://fsv-act1.vercel.app/',
    tags: ['Web Development', 'UI / UX', 'JavaScript', 'E-commerce'],
  },
]

export type Social = {
  label: string
  url: string
}

// TODO: replace these with your own profile links
export const socials: Social[] = [
  { label: 'Facebook', url: 'https://www.facebook.com/' },
  { label: 'Instagram', url: 'https://www.instagram.com/' },
  { label: 'GitHub', url: 'https://github.com/' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
]
