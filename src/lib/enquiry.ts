import { getCategory, services } from '../data/services'
import { site } from '../config/site'

export type EnquiryData = {
  name: string
  email: string
  company: string
  service: string
  timeline: string
  details: string
}

export type ContactTopic =
  | 'General enquiry'
  | 'Feedback'
  | 'Complaint'
  | 'Suggestion'
  | 'Project enquiry'

export type ContactData = {
  name: string
  email: string
  topic: ContactTopic
  message: string
}

export function buildEnquirySummary(data: EnquiryData): string {
  const selected = services.find((service) => service.name === data.service)
  const category = selected ? getCategory(selected.category)?.name : undefined

  return [
    'NEW PROJECT ENQUIRY — 100 DOLLAR SERVICES',
    '',
    `Service: ${data.service}${category ? ` (${category})` : ''}`,
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    `Company: ${data.company.trim() || 'Not provided'}`,
    `Preferred timeline: ${data.timeline}`,
    '',
    'Project details:',
    data.details.trim(),
    '',
    '---',
    `Prepared with the enquiry builder at ${site.url} on ${new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })}.`,
    'Nothing has been sent automatically. Please send this summary by email, Telegram or WhatsApp.',
  ].join('\n')
}

export function buildContactMessage(data: ContactData): string {
  return [
    `${data.topic.toUpperCase()} — 100 DOLLAR SERVICES`,
    '',
    `Topic: ${data.topic}`,
    `Name: ${data.name.trim()}`,
    `Email: ${data.email.trim()}`,
    '',
    'Message:',
    data.message.trim(),
    '',
    '---',
    `Prepared at ${site.url} on ${new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })}.`,
    'Nothing has been sent automatically. Please review and send this message from your email app or Telegram.',
  ].join('\n')
}

export function enquirySubject(service?: string): string {
  return service
    ? `Project enquiry — ${service} — 100 Dollar Services`
    : 'Project enquiry — 100 Dollar Services'
}

export function contactSubject(topic: ContactTopic): string {
  return `[${topic}] Message via the 100 Dollar Services website`
}
