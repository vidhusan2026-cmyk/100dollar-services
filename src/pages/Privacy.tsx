import { Link } from 'react-router-dom'
import { LegalPage } from '../components/LegalPage'
import { site } from '../config/site'

export default function Privacy() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy"
      seoTitle="Privacy Policy | 100 Dollar Services"
      description="How 100 Dollar Services handles information on this static website. The enquiry forms prepare messages in your browser and do not store or transmit your details automatically."
      path="/privacy"
      updated="29 November 2026"
      intro="A short, plain-English explanation of what this website does and does not do with your information."
      sections={[
        {
          heading: 'Overview',
          body: [
            'This is a static informational website for 100 Dollar Services. It does not create accounts, process payments, track orders or run a database of customer information.',
            'The enquiry and contact forms on this site run entirely in your browser. They prepare a summary that you can copy or send through your own email app, Gmail, Telegram or WhatsApp. Nothing is submitted to this website automatically.',
          ],
        },
        {
          heading: 'Information you choose to send',
          body: [
            'If you contact us by email or another channel, you choose what to share. That will usually include your name, email address and the details of your message or project.',
            'Messages sent by email are handled by your email provider and by Gmail, which is the mailbox we use. Messages sent through Telegram or WhatsApp are handled by those services under their own terms and privacy policies.',
          ],
        },
        {
          heading: 'Cookies and analytics',
          body: [
            'This website does not set advertising or analytics cookies, and we do not use third-party tracking scripts.',
            'Depending on the hosting provider used to publish the site, standard technical logs may be generated for security and reliability — for example, an IP address and the requested page. Those logs are controlled by the hosting provider and are not used by us to build a profile of individual visitors.',
          ],
        },
        {
          heading: 'How we use information',
          body: ['If you contact us, we use the information you provide to:'],
          bullets: [
            'Reply to your enquiry, feedback, complaint or suggestion.',
            'Prepare a proposal or deliver a service you have asked about.',
            'Keep reasonable business records if we enter into an agreement.',
            'Meet any legal or accounting obligations that apply.',
          ],
        },
        {
          heading: 'Retention',
          body: [
            'We keep correspondence only for as long as it is useful for responding, delivering an agreed service or maintaining reasonable business records. If you would like us to delete a message or correct your details, email us and we will do what we reasonably can.',
          ],
        },
        {
          heading: 'Your choices',
          body: [
            'You can ask what information we hold about you, request a correction, or ask us to delete it. Email us with the subject “Privacy request”. We may need to verify that the request comes from you before acting on it.',
            'You can also choose not to use the forms on this site. Email, Telegram and WhatsApp are all optional channels — use whichever you are comfortable with.',
          ],
        },
        {
          heading: 'Third-party services',
          body: [
            'This site links to Gmail, Telegram and WhatsApp so you can send a message. Those services are independent of 100 Dollar Services and have their own privacy policies and terms. We do not control how they handle your data.',
            'The site is built as a static website and may be hosted by a third-party provider. The hosting provider processes the technical data needed to serve the pages.',
          ],
        },
        {
          heading: 'Children',
          body: [
            'This website is intended for businesses and adults. It is not directed at children under 16, and we do not knowingly collect their information.',
          ],
        },
        {
          heading: 'Changes',
          body: [
            'If this policy changes, the updated version will be published on this page with a new date. The current version is dated 29 November 2026.',
          ],
        },
        {
          heading: 'Contact',
          body: [
            <>
              For any privacy question, email{' '}
              <a
                href={`mailto:${site.email}?subject=Privacy`}
                className="font-medium text-ink underline decoration-gold/40 underline-offset-4 hover:text-gold-deep"
              >
                {site.email}
              </a>
              . You can also read our{' '}
              <Link to="/terms" className="font-medium text-ink underline decoration-gold/40 underline-offset-4 hover:text-gold-deep">
                terms
              </Link>
              .
            </>,
          ],
        },
      ]}
    />
  )
}
