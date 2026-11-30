export type PortfolioType = 'Demo concept' | 'Client project' | 'Sample project'

export type PortfolioProject = {
  slug: string
  title: string
  category: string
  type: PortfolioType
  year: string
  summary: string
  scope: string[]
  /** Optional fields for real projects added later. */
  client?: string
  image?: string
  imageAlt?: string
  liveUrl?: string
  palette: {
    background: string
    foreground: string
    accent: string
  }
  mark: string
  layout: 'editorial' | 'store' | 'dashboard' | 'campaign' | 'identity' | 'product'
  disclosure: string
}

/**
 * Everything in this file is intentionally honest.
 *
 * The projects below are self-initiated design and build concepts, not client
 * engagements. When real work is ready, add it here with `type: 'Client project'`,
 * the client name (with permission) and an image. The portfolio UI updates
 * automatically and keeps the demo disclosure on concept pieces only.
 */
export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'architecture-studio-website',
    title: 'Architecture studio website',
    category: 'Web design & build',
    type: 'Demo concept',
    year: '2026',
    summary:
      'An editorial website concept for a small architecture practice, built around large imagery, quiet typography and a clear project archive.',
    scope: ['Art direction', 'Responsive web design', 'Front-end build'],
    palette: { background: '#e7ebf0', foreground: '#20242c', accent: '#5c7a95' },
    mark: 'A',
    layout: 'editorial',
    disclosure: 'Self-initiated demo concept. Not a client project.',
  },
  {
    slug: 'speciality-coffee-storefront',
    title: 'Speciality coffee storefront',
    category: 'E-commerce',
    type: 'Demo concept',
    year: '2026',
    summary:
      'A storefront concept for a small-batch coffee roaster: simple collection browsing, generous product pages and a calm checkout flow.',
    scope: ['Store architecture', 'Product templates', 'Checkout UX'],
    palette: { background: '#e3e8ee', foreground: '#22303c', accent: '#6b8aa6' },
    mark: 'C',
    layout: 'store',
    disclosure: 'Self-initiated demo concept. Not a client project.',
  },
  {
    slug: 'logistics-operations-dashboard',
    title: 'Logistics operations dashboard',
    category: 'Product design',
    type: 'Demo concept',
    year: '2026',
    summary:
      'A dense but legible operations dashboard concept for tracking shipments, exceptions and team workload across a single screen.',
    scope: ['Workflow mapping', 'Dashboard UI', 'Component library'],
    palette: { background: '#1b2027', foreground: '#eef2f6', accent: '#9fc4e2' },
    mark: 'L',
    layout: 'dashboard',
    disclosure: 'Self-initiated demo concept. Not a client project.',
  },
  {
    slug: 'skincare-launch-campaign',
    title: 'Skincare launch campaign',
    category: 'Brand & campaign',
    type: 'Demo concept',
    year: '2026',
    summary:
      'A restrained launch identity concept for a skincare range, with a flexible campaign system for web, social and packaging.',
    scope: ['Visual identity', 'Campaign art direction', 'Social templates'],
    palette: { background: '#eef2f6', foreground: '#2a2f36', accent: '#6a8ca8' },
    mark: 'S',
    layout: 'campaign',
    disclosure: 'Self-initiated demo concept. Not a client project.',
  },
  {
    slug: 'independent-podcast-identity',
    title: 'Independent podcast identity',
    category: 'Brand & audio',
    type: 'Demo concept',
    year: '2026',
    summary:
      'A complete identity concept for an interview podcast: cover art, episode templates, social clips and a simple show-notes system.',
    scope: ['Identity system', 'Cover art', 'Episode templates'],
    palette: { background: '#14181d', foreground: '#eef2f6', accent: '#b9d4ea' },
    mark: 'P',
    layout: 'identity',
    disclosure: 'Self-initiated demo concept. Not a client project.',
  },
  {
    slug: 'saas-onboarding-flow',
    title: 'SaaS onboarding flow',
    category: 'UI/UX design',
    type: 'Demo concept',
    year: '2026',
    summary:
      'An onboarding flow concept that gets a new user to their first useful result quickly, with progressive disclosure and clear recovery states.',
    scope: ['User flows', 'Prototype', 'Interface design'],
    palette: { background: '#eef1f5', foreground: '#20242c', accent: '#4f7392' },
    mark: 'O',
    layout: 'product',
    disclosure: 'Self-initiated demo concept. Not a client project.',
  },
]

export function getPortfolioProject(slug: string): PortfolioProject | undefined {
  return portfolioProjects.find((project) => project.slug === slug)
}

export const portfolioFilters = ['All', 'Web design & build', 'E-commerce', 'Product design', 'Brand & campaign', 'Brand & audio', 'UI/UX design']
