import github from 'devicon/icons/github/github-original.svg'
import inertia from 'devicon/icons/inertiajs/inertiajs-original.svg'
import javascript from 'devicon/icons/javascript/javascript-original.svg'
import laravel from 'devicon/icons/laravel/laravel-original.svg'
import mysql from 'devicon/icons/mysql/mysql-original.svg'
import next from 'devicon/icons/nextjs/nextjs-original.svg'
import php from 'devicon/icons/php/php-original.svg'
import postgres from 'devicon/icons/postgresql/postgresql-original.svg'
import react from 'devicon/icons/react/react-original.svg'
import tailwind from 'devicon/icons/tailwindcss/tailwindcss-original.svg'
import typescript from 'devicon/icons/typescript/typescript-original.svg'

export const profile = {
  name: import.meta.env.VITE_APP_NAME?.trim() || 'Usama Iqbal',
  location: 'Lahore, Pakistan',
  email: 'raiusama583@gmail.com',
  phone: '+92 306 7104851',
  linkedin: 'https://www.linkedin.com/in/rai-usama-a88a5a41b/',
  cv: '/Usama_Iqbal_CV.pdf',
}

export const navigation = [
  'Home',
  'Projects',
  'About',
  'Skills',
  'Experience',
  'Services',
]

export const skills = {
  Laravel: laravel,
  React: react,
  'Next.js': next,
  PHP: php,
  JavaScript: javascript,
  TypeScript: typescript,
  MySQL: mysql,
  PostgreSQL: postgres,
  'Tailwind CSS': tailwind,
  'Inertia.js': inertia,
  'Git & GitHub': github,
  'REST APIs': null,
}

export type Skill = keyof typeof skills
export const coreSkills: Skill[] = [
  'Laravel',
  'React',
  'PHP',
  'JavaScript',
  'MySQL',
  'Tailwind CSS',
]
