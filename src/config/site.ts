/**
 * Central site configuration.
 *
 * These are the live business contact details. Keep them in one place so the
 * header, footer, booking form and contact page always agree.
 */
export const site = {
  name: '100 Dollar Services',
  shortName: '100 Dollar',
  url: 'https://100dollarservices.com',
  email: 'vidhushan2026@gmail.com',
  tagline: 'Digital services, done properly.',
  description:
    '100 Dollar Services is an emerging online-first digital services company offering web development, design, marketing, content, video and business support.',
  location: 'Online-first · Working with clients worldwide',
  telegramUsername: 'Vidhusan1827',
  whatsappNumber: '+94 75 838 9576',
  teamSize: 'approximately 30',
} as const

export const whatsappDisplay = '+94 75 838 9576'
export const telegramDisplay = '@Vidhusan1827'

export const telegramIsDirect = site.telegramUsername.trim().length > 0
export const whatsappIsDirect = site.whatsappNumber.replace(/\D/g, '').length > 0

export function mailtoLink(subject?: string, body?: string): string {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  const query = params.toString().replace(/\+/g, '%20')
  return `mailto:${site.email}${query ? `?${query}` : ''}`
}

export function gmailComposeLink(subject?: string, body?: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: site.email,
  })
  if (subject) params.set('su', subject)
  if (body) params.set('body', body)
  return `https://mail.google.com/mail/?${params.toString()}`
}

export function telegramShareLink(text: string): string {
  const params = new URLSearchParams({ url: site.url, text })
  return `https://t.me/share/url?${params.toString()}`
}

export function telegramContactLink(text = 'Hello 100 Dollar Services — I would like to discuss a project.'): string {
  if (telegramIsDirect) {
    return `https://t.me/${site.telegramUsername.replace(/^@/, '')}`
  }
  return telegramShareLink(text)
}

export function whatsappLink(
  text = 'Hello 100 Dollar Services — I would like to discuss a project.',
): string {
  const digits = site.whatsappNumber.replace(/\D/g, '')
  if (digits) {
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
  }
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}
