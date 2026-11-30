import { getCategory, type Service } from '../data/services'
import { site } from '../config/site'

export type BookingContactMethod = 'WhatsApp' | 'Telegram' | 'Email'

export type BookingData = {
  name: string
  email: string
  phone: string
  contactMethod: BookingContactMethod
  company: string
  timeline: string
  requirements: string
  details: string
  answers: Record<string, string>
}

export type BookingQuestion = {
  id: string
  label: string
  placeholder: string
}

export type BookingErrors = Partial<
  Record<'name' | 'email' | 'phone' | 'timeline' | 'requirements', string>
>

export const bookingTimelines = [
  'Flexible — still exploring',
  'As soon as possible',
  'Within 2 weeks',
  'Within a month',
  'In 1–3 months',
]

export const bookingContactMethods: BookingContactMethod[] = ['WhatsApp', 'Telegram', 'Email']

const categoryQuestions: Record<string, BookingQuestion[]> = {
  'web-development': [
    {
      id: 'web-scope',
      label: 'What should the website or tool do for your business?',
      placeholder: 'For example: explain our services, take bookings, sell products, replace a manual process…',
    },
    {
      id: 'web-existing',
      label: 'Do you already have a domain, hosting or an existing site?',
      placeholder: 'A link is helpful. If not, tell us what you have in mind.',
    },
  ],
  'design-branding': [
    {
      id: 'design-assets',
      label: 'Do you have existing brand assets (logo, colours, fonts)?',
      placeholder: 'Share what exists today, even if it is rough or inconsistent.',
    },
    {
      id: 'design-use',
      label: 'Where will the design be used most?',
      placeholder: 'Website, packaging, social media, print, presentations, app…',
    },
  ],
  'digital-marketing': [
    {
      id: 'marketing-goal',
      label: 'What is the main marketing goal?',
      placeholder: 'More qualified leads, stronger search visibility, a launch, better retention…',
    },
    {
      id: 'marketing-channels',
      label: 'Which channels are you already using?',
      placeholder: 'Search, social, email, paid ads, local listings — and what is working or not.',
    },
  ],
  'content-writing': [
    {
      id: 'content-audience',
      label: 'Who is the audience for this content?',
      placeholder: 'Customers, investors, staff, a niche community…',
    },
    {
      id: 'content-source',
      label: 'Do you have source material, references or an existing draft?',
      placeholder: 'Notes, recordings, competitor examples or a page that needs rewriting.',
    },
  ],
  'video-audio': [
    {
      id: 'video-style',
      label: 'What style and length are you imagining?',
      placeholder: 'A 30-second social cut, a two-minute explainer, a podcast episode…',
    },
    {
      id: 'video-material',
      label: 'Do you have footage, scripts, audio or references?',
      placeholder: 'Tell us what is ready and what still needs to be produced.',
    },
  ],
  'business-support': [
    {
      id: 'support-task',
      label: 'What task or process do you need help with?',
      placeholder: 'Inbox support, research, data clean-up, CRM setup, documentation…',
    },
    {
      id: 'support-tools',
      label: 'Which tools or systems do you currently use?',
      placeholder: 'Google Workspace, Notion, HubSpot, spreadsheets, something custom…',
    },
  ],
}

/**
 * Questions shown on the booking form. One question is always tailored to the
 * selected service, followed by two questions for its discipline.
 */
export function getBookingQuestions(service: Service): BookingQuestion[] {
  return [
    {
      id: 'goal',
      label: `What does a successful ${service.name} project look like for you?`,
      placeholder: 'Describe the outcome you want, in your own words.',
    },
    ...(categoryQuestions[service.category] ?? []),
  ]
}

export function validateBooking(data: BookingData): BookingErrors {
  const errors: BookingErrors = {}

  if (!data.name.trim()) {
    errors.name = 'Please tell us your name.'
  } else if (data.name.trim().length < 2) {
    errors.name = 'That name looks a little short — please check it.'
  }

  if (!data.email.trim()) {
    errors.email = 'We need an email address to reply to.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) {
    errors.email = 'That email address does not look right. Check for a typo?'
  }

  const phoneDigits = data.phone.replace(/\D/g, '')
  if (data.phone.trim() && (phoneDigits.length < 7 || phoneDigits.length > 15)) {
    errors.phone = 'Please enter a phone or WhatsApp number with 7–15 digits.'
  }

  if (!data.timeline) {
    errors.timeline = 'Please choose a preferred timeline.'
  }

  if (!data.requirements.trim()) {
    errors.requirements = 'Tell us what you need so we can scope it properly.'
  } else if (data.requirements.trim().length < 20) {
    errors.requirements = 'A sentence or two helps — at least 20 characters.'
  }

  return errors
}

export function buildBookingSummary(service: Service, data: BookingData): string {
  const category = getCategory(service.category)
  const questions = getBookingQuestions(service)
  const answered = questions
    .map((question) => {
      const answer = data.answers[question.id]?.trim()
      return answer ? `• ${question.label}\n  ${answer}` : `• ${question.label}\n  Not answered`
    })
    .join('\n\n')

  return [
    'NEW BOOKING REQUEST — 100 DOLLAR SERVICES',
    '',
    `Service: ${service.name}`,
    `Category: ${category?.name ?? service.category}`,
    `Service page: ${site.url}/services/${service.category}/${service.slug}`,
    '',
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Phone / WhatsApp: ${data.phone.trim() || 'Not provided'}`,
    `Preferred contact: ${data.contactMethod}`,
    `Company / project: ${data.company.trim() || 'Not provided'}`,
    `Preferred timeline: ${data.timeline}`,
    '',
    'Project requirements:',
    data.requirements.trim(),
    '',
    'Service questions:',
    answered,
    '',
    'Additional details:',
    data.details.trim() || 'None',
    '',
    '---',
    `Prepared with the booking form at ${site.url} on ${new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })}.`,
    'Nothing has been sent automatically. Send this summary by WhatsApp, Telegram or Gmail to confirm the booking.',
  ].join('\n')
}

export function bookingSubject(service: Service): string {
  return `Booking request — ${service.name} — 100 Dollar Services`
}
