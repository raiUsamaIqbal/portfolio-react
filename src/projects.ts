import schooldesk from '@/assets/projects/schooldesk.webp'
import startwise from '@/assets/projects/startwise.webp'
import killswitch from '@/assets/projects/killswitch.webp'

export type Project = {
  name: string
  href: string
  summary: string
  stack: string[]
  cover:
    | 'schooldesk'
    | 'startwise'
    | 'holivo'
    | 'flexy'
    | 'deltabook'
    | 'killswitch'
    | 'airbnb'
  screenshot?: string
  hidden?: boolean
}

const portfolio: Project[] = [
  {
    name: 'SchoolDesk',
    href: 'https://schools.greelogix.com/',
    summary: 'A school management platform for attendance, fees, and results.',
    stack: ['Laravel', 'React'],
    cover: 'schooldesk',
    screenshot: schooldesk,
  },
  {
    name: 'Startwise Client Nexus',
    href: 'https://start-wise.io/',
    summary: 'An AI fundraising platform that helps founders connect with investors.',
    stack: ['React', 'Supabase'],
    cover: 'startwise',
    screenshot: startwise,
  },
  {
    name: 'Holivo Travel',
    hidden: true,
    href: 'https://getholivo.com/',
    summary: 'A travel platform to compare flights, hotels, and car rentals.',
    stack: ['Next.js'],
    cover: 'holivo',
  },
  {
    name: 'Flexy',
    href: 'https://www.flexykw.com/',
    summary: 'Wholesale ordering and real-time delivery tracking for retailers.',
    stack: ['Laravel', 'React', 'Inertia.js'],
    cover: 'flexy',
  },
  {
    name: 'Deltabook',
    hidden: true,
    href: 'https://deltabook.glxhub.com/',
    summary: 'A learning platform with courses, quizzes, and subscriptions.',
    stack: ['Laravel', 'MySQL'],
    cover: 'deltabook',
  },
  {
    name: 'KillSwitch',
    href: 'https://killswitch69.com/',
    summary: 'An online store for Android security software with automated payments.',
    stack: ['Laravel', 'React'],
    cover: 'killswitch',
    screenshot: killswitch,
  },
  {
    name: 'Airbnb Clone',
    href: 'https://airbnb.bondoqi.com/',
    summary: 'A rental marketplace where guests book stays and hosts manage listings.',
    stack: ['Laravel', 'React', 'MySQL'],
    cover: 'airbnb',
  },
]

export const projects = portfolio.filter((project) => !project.hidden)
