export type ProcessStep = {
  number: string
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell us what you need',
    description:
      'Send a short enquiry with the service, your goal and any deadline. No polished brief required — a clear description of the problem is enough.',
  },
  {
    number: '02',
    title: 'Get a clear scope',
    description:
      'We ask a few useful questions, then send a written proposal covering deliverables, timeline, assumptions and fee. You decide whether to proceed.',
  },
  {
    number: '03',
    title: 'We do the work',
    description:
      'Work happens in visible milestones with agreed review points. You always know what is in progress, what is next and what we need from you.',
  },
  {
    number: '04',
    title: 'Review and hand over',
    description:
      'We test, refine and hand over the files, access and documentation you need. Ongoing care is optional, never a condition of working together.',
  },
]

export const principles = [
  {
    title: 'Scope in writing',
    description:
      'Deliverables, assumptions, timeline and fee are agreed before work starts. Changes are discussed, not quietly absorbed or invoiced.',
  },
  {
    title: 'Senior attention',
    description:
      'A small, accountable team does the work. You are not passed through layers of account management to reach the people making decisions.',
  },
  {
    title: 'Async by default',
    description:
      'Clear written updates and considered review points, with calls when a conversation is genuinely faster than a document.',
  },
  {
    title: 'You own the work',
    description:
      'Final files, accounts and documentation are handed over at the end of a project. No hostage tactics, no unnecessary lock-in.',
  },
]
