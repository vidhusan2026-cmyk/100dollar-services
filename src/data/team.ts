export type TeamMember = {
  name: string
  role: string
  discipline: string
  bio: string
  image?: string
  link?: string
}

export type TeamDepartment = {
  name: string
  focus: string
  description: string
}

/**
 * Team content is deliberately honest and easy to update.
 *
 * 100 Dollar Services is being developed around a team of approximately 30
 * members. Individual names, roles and credentials should only be added here
 * after they are confirmed and the person has agreed to be listed.
 *
 * To add a real profile, append an object to `teamMembers` and (optionally) add
 * a portrait under `public/team/`. The About page renders profiles automatically
 * and shows the "growing team" panel while the list is empty.
 */
export const teamSummary = {
  approximateSize: 'approximately 30',
  headline: 'A team of approximately 30, being built with intent.',
  intro:
    '100 Dollar Services is an emerging, online-first digital services company. The team is being developed around approximately 30 members across design, development, marketing, content, video and client operations — with a deliberately small, senior core.',
  note:
    'We do not publish individual names, photographs or credentials until they are confirmed and the person has agreed to be listed. This page will grow as the team does.',
}

export const teamDepartments: TeamDepartment[] = [
  {
    name: 'Design & Brand',
    focus: 'Identity, product and campaign design',
    description:
      'Visual identity, interface design, design systems and the art direction that keeps every touchpoint coherent.',
  },
  {
    name: 'Engineering',
    focus: 'Websites, applications and care',
    description:
      'Front-end and full-stack build, accessibility, performance and the unglamorous maintenance that keeps products healthy.',
  },
  {
    name: 'Growth & Marketing',
    focus: 'Search, social and campaigns',
    description:
      'Technical SEO, content strategy, paid media and lifecycle marketing, measured against enquiries rather than vanity metrics.',
  },
  {
    name: 'Content & Video',
    focus: 'Writing, editing and motion',
    description:
      'Website copy, editorial, scripts, video editing, motion graphics and audio production for channels that need to sound human.',
  },
  {
    name: 'Client Operations',
    focus: 'Delivery, research and support',
    description:
      'Project coordination, research, CRM workflows and support systems that make the work feel calm and predictable.',
  },
]

export const teamMembers: TeamMember[] = []
