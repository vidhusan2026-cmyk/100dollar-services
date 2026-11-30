export type Faq = {
  id: string
  category: 'Working with us' | 'Scope & pricing' | 'Delivery' | 'Contact'
  question: string
  answer: string
}

export const faqs: Faq[] = [
  {
    id: 'what-is-100-dollar-services',
    category: 'Working with us',
    question: 'What kind of company is 100 Dollar Services?',
    answer:
      '100 Dollar Services is an emerging, online-first digital services company. We bring together web development, design, marketing, content, video and business support under one roof, with a team being developed around approximately 30 members. We work with clients internationally and keep the experience deliberately simple: one point of contact, a clear scope and a small team doing the work.',
  },
  {
    id: 'pricing',
    category: 'Scope & pricing',
    question: 'How is pricing decided?',
    answer:
      'Every project is scoped individually. We do not display fixed prices on this website because the right fee depends on the deliverables, complexity, timeline and the level of support you need. After an initial conversation, you receive a written proposal with the scope, assumptions, timeline and fee before any work begins. There is no obligation to proceed.',
  },
  {
    id: 'start-a-project',
    category: 'Working with us',
    question: 'How do I start a project?',
    answer:
      'Send us a short enquiry using the contact form, email, Telegram or WhatsApp. Tell us which service you are interested in, what you are trying to achieve and any deadline you have. We will reply with a few clarifying questions and, if it looks like a good fit, a written proposal. The enquiry form on this site prepares a summary you can copy and send — it does not store or transmit your details.',
  },
  {
    id: 'international',
    category: 'Working with us',
    question: 'Do you work with clients outside your time zone?',
    answer:
      'Yes. We are online-first and work asynchronously by default, with scheduled calls where they are useful. We agree a communication rhythm at the start of a project so expectations are clear on both sides, wherever you are based.',
  },
  {
    id: 'who-will-i-work-with',
    category: 'Working with us',
    question: 'Who will I work with?',
    answer:
      'You will have one named point of contact for the project, supported by the specialists the work needs. The team is being built around approximately 30 members across design, engineering, marketing, content, video and client operations. We do not publish individual team profiles until they are confirmed and the person has agreed to be listed.',
  },
  {
    id: 'existing-site',
    category: 'Working with us',
    question: 'Can you work with our existing website or brand?',
    answer:
      'Yes. We start with a short review of what already exists and look for the smallest sensible intervention. Sometimes that is a focused improvement; sometimes a rebuild is the better long-term decision. We will explain the trade-offs rather than defaulting to starting over.',
  },
  {
    id: 'timelines',
    category: 'Delivery',
    question: 'How long does a project take?',
    answer:
      'Indicative timelines are shown on each service page — for example, a landing page is usually one to two weeks, while a web application may take six to ten weeks. These are planning estimates, not guarantees. Your proposal confirms the timeline for your specific scope, and we flag dependencies such as content, feedback and third-party approvals that can affect it.',
  },
  {
    id: 'what-we-need',
    category: 'Delivery',
    question: 'What do you need from us?',
    answer:
      'A clear goal, a decision-maker who can approve work, access to any existing brand assets or systems, and feedback within agreed review windows. You do not need a finished brief — a plain description of the problem and the outcome you want is enough to start the conversation.',
  },
  {
    id: 'revisions',
    category: 'Delivery',
    question: 'How do revisions and feedback work?',
    answer:
      'Each proposal states the number of review rounds included. Feedback is collected in one place, ideally from one decision-maker, so changes are clear and consistent. If the direction changes materially after approval, we will scope the additional work and agree it with you before proceeding.',
  },
  {
    id: 'ongoing-support',
    category: 'Delivery',
    question: 'Do you offer ongoing support?',
    answer:
      'Yes. Website care, marketing retainers, content production and virtual assistance can continue after a project. We also hand over documentation and files so you are never dependent on us. There is no lock-in: ongoing support is optional and reviewed regularly.',
  },
  {
    id: 'portfolio',
    category: 'Working with us',
    question: 'Are the portfolio projects real client work?',
    answer:
      'The current portfolio pieces are clearly labelled self-initiated demo concepts, not client engagements. We do not invent client names, partnerships or testimonials. As real projects are completed and approved by the client, they will be added to the portfolio with accurate context and credit.',
  },
  {
    id: 'feedback-complaints',
    category: 'Contact',
    question: 'How do I send feedback or make a complaint?',
    answer:
      'Email vidhushan2026@gmail.com with the subject “Feedback” or “Complaint”, or use the contact form and choose the relevant subject. Include as much detail as you are comfortable sharing. We read every message and aim to respond within two working days. If something has gone wrong, we would rather hear about it directly and put it right.',
  },
]

export const homeFaqIds = ['what-is-100-dollar-services', 'pricing', 'start-a-project', 'timelines', 'portfolio']
