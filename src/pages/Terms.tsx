import { Link } from 'react-router-dom'
import { LegalPage } from '../components/LegalPage'
import { site } from '../config/site'

export default function Terms() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms"
      seoTitle="Website Terms | 100 Dollar Services"
      description="The terms that apply to using the 100 Dollar Services website. Service engagements are governed by a separate written proposal or agreement."
      path="/terms"
      updated="29 November 2026"
      intro="The ground rules for using this website, and a clear note on how service engagements actually work."
      sections={[
        {
          heading: 'About these terms',
          body: [
            'These terms apply to your use of the 100 Dollar Services website. By using the site, you agree to them. If you do not agree, please do not use the site.',
            'The site is operated by 100 Dollar Services, an emerging online-first digital services company. You can contact us at the email address below.',
          ],
        },
        {
          heading: 'Services and proposals',
          body: [
            'Service descriptions on this website are informational. They are not a binding offer, a fixed quote or a guarantee of availability.',
            'Every engagement is scoped individually. Work begins only after you and 100 Dollar Services have agreed a written proposal or agreement covering deliverables, assumptions, timeline and fee. That document takes precedence over anything on this website.',
          ],
        },
        {
          heading: 'Enquiries and automatic sending',
          body: [
            'The enquiry builder and contact form run in your browser. They prepare a summary or draft message for you to review and send through a channel you choose.',
            'Nothing is transmitted to 100 Dollar Services automatically. No contract is formed merely by preparing a summary or sending an enquiry. We are not responsible for messages that are shortened, blocked or altered by a third-party email, Telegram or WhatsApp client.',
          ],
        },
        {
          heading: 'No payments on this site',
          body: [
            'This website does not collect payments, card details or bank information. Any payment terms are agreed separately in writing as part of a service engagement.',
          ],
        },
        {
          heading: 'Intellectual property',
          body: [
            'The content, design, branding and code of this website belong to 100 Dollar Services unless otherwise stated. You may view and share links to the site, but you may not copy or republish substantial parts of it without permission.',
            'The portfolio section includes self-initiated demo concepts. They are shown for illustration and remain the intellectual property of 100 Dollar Services. Ownership of client work is set out in the relevant written agreement.',
          ],
        },
        {
          heading: 'Acceptable use',
          body: [
            'Please do not misuse this website. That includes attempting to disrupt it, scraping it at scale, introducing malicious code, or using it to send unlawful, misleading or harmful material.',
          ],
        },
        {
          heading: 'Third-party links',
          body: [
            'The site links to external services such as Gmail, Telegram and WhatsApp. Those services are not controlled by us and are governed by their own terms and privacy policies. We are not responsible for their content or availability.',
          ],
        },
        {
          heading: 'Disclaimers',
          body: [
            'The website is provided on an “as is” basis. We aim for accuracy, but service descriptions, timelines and general information may change and may not be complete or current at all times.',
            'Indicative timelines are planning estimates, not guarantees. Any specific commitments will be stated in a written proposal or agreement.',
          ],
        },
        {
          heading: 'Liability',
          body: [
            'To the extent permitted by law, 100 Dollar Services is not liable for indirect or consequential loss arising from use of this website or reliance on its general content.',
            'Nothing in these terms excludes or limits liability that cannot lawfully be excluded or limited.',
          ],
        },
        {
          heading: 'Changes',
          body: [
            'We may update these terms from time to time. The current version will be published on this page with a new date. Continued use of the site after a change means you accept the updated terms.',
          ],
        },
        {
          heading: 'Contact',
          body: [
            <>
              Questions about these terms? Email{' '}
              <a
                href={`mailto:${site.email}?subject=Terms`}
                className="font-medium text-ink underline decoration-gold/40 underline-offset-4 hover:text-gold-deep"
              >
                {site.email}
              </a>
              . See also our{' '}
              <Link to="/privacy" className="font-medium text-ink underline decoration-gold/40 underline-offset-4 hover:text-gold-deep">
                privacy policy
              </Link>
              .
            </>,
          ],
        },
      ]}
    />
  )
}
