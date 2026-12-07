import { FileText, ShieldCheck } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { site, whatsappLink } from '@/config/site'
import { breadcrumbLd } from '@/lib/seo'
import { Seo } from '@/components/seo/Seo'
import { PageHero } from '@/components/sections/PageHero'

const LAST_UPDATED = '7 December 2026'

function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <section className="bg-white pb-24">
      <div className="container-x">
        <article className="prose-legal mx-auto max-w-3xl">
          <p className="rounded-2xl bg-surface px-5 py-4 text-sm">Last updated: {LAST_UPDATED}</p>
          {children}
        </article>
      </div>
    </section>
  )
}

function ContactBlock() {
  return (
    <ul>
      <li>
        Email: <a href={`mailto:${site.email}`}>{site.email}</a>
      </li>
      <li>
        Phone / WhatsApp: <a href={site.phoneHref}>{site.phone}</a>
      </li>
    </ul>
  )
}

export function PrivacyPolicy() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
  ]
  return (
    <>
      <Seo
        title="Privacy Policy"
        description="How GSR Technocraft collects, uses and protects personal information submitted through this website, including contact form enquiries and WhatsApp communication."
        path="/privacy-policy"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero
        eyebrow="Legal"
        icon={ShieldCheck}
        title="Privacy Policy"
        description="We respect your privacy. This policy explains what information we collect through this website, why we collect it and how we protect it."
        breadcrumbs={crumbs}
      />
      <LegalLayout>
        <h2>1. Who we are</h2>
        <p>
          This website is operated by {site.name} (“we”, “us”, “our”). We provide IT services, software development,
          artificial intelligence and digital transformation solutions. For any privacy-related question you can contact
          us using the details at the end of this policy.
        </p>

        <h2>2. Information we collect</h2>
        <h3>Information you provide</h3>
        <p>When you submit our enquiry form, we collect:</p>
        <ul>
          <li>your name, email address and phone number;</li>
          <li>your company name (optional);</li>
          <li>the service you are interested in and the project details you choose to share.</li>
        </ul>
        <p>
          If you contact us by email, phone or WhatsApp, we receive the information contained in that communication,
          such as your name, number and message content.
        </p>
        <h3>Information collected automatically</h3>
        <p>
          Like most websites, our servers and hosting providers process technical data such as your IP address, browser
          type and the pages requested. We use this data to deliver the website, keep it secure, prevent spam and abuse
          (for example, by limiting the number of form submissions from one network) and diagnose technical problems.
        </p>
        <p>
          This website does not use advertising or analytics cookies. If analytics are introduced in the future, this
          policy will be updated and, where required, your consent will be requested.
        </p>

        <h2>3. How we use your information</h2>
        <ul>
          <li>to respond to your enquiry and discuss your project requirements;</li>
          <li>to prepare proposals, estimates and project communication you have requested;</li>
          <li>to maintain the security of our website and protect against spam and misuse;</li>
          <li>to comply with applicable legal obligations.</li>
        </ul>
        <p>
          We do not sell your personal information, and we do not use it for unrelated marketing without your consent.
        </p>

        <h2>4. Legal basis and consent</h2>
        <p>
          We process the information you submit on the basis of your consent and in order to respond to your request,
          in line with applicable Indian law, including the Digital Personal Data Protection Act, 2023 and the
          Information Technology Act, 2000. You may withdraw your consent at any time by contacting us.
        </p>

        <h2>5. Sharing of information</h2>
        <p>We share personal information only with service providers who help us operate the website and respond to you, such as:</p>
        <ul>
          <li>website and server hosting providers;</li>
          <li>email service providers used to deliver enquiry notifications to our team;</li>
          <li>security services used to block automated spam, where enabled.</li>
        </ul>
        <p>
          These providers process data on our behalf and only for these purposes. We may also disclose information where
          required by law or to protect our legal rights.
        </p>

        <h2>6. Third-party services</h2>
        <p>
          Our website links to third-party services such as WhatsApp and Google Maps. The interactive map on our contact
          pages loads from Google only after you choose to show it. When you use these services, their own privacy
          policies apply. We encourage you to review them.
        </p>

        <h2>7. Data retention</h2>
        <p>
          We retain enquiry information for as long as necessary to respond to you and manage any resulting business
          relationship, and thereafter only as long as required for legal, accounting or legitimate business purposes.
        </p>

        <h2>8. Data security</h2>
        <p>
          We use reasonable technical and organisational measures to protect personal information, including encrypted
          (HTTPS) connections, server-side validation and restricted access. No method of transmission over the internet
          is completely secure, but we work to protect your information.
        </p>

        <h2>9. Your rights</h2>
        <p>
          Subject to applicable law, you may request access to, correction of, or deletion of your personal information,
          withdraw consent, or raise a grievance about how your data is handled. To exercise these rights, contact us
          using the details below and we will respond within a reasonable time.
        </p>

        <h2>10. Children’s privacy</h2>
        <p>
          This website is intended for businesses and adults. We do not knowingly collect personal information from
          children.
        </p>

        <h2>11. Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The “Last updated” date at the top shows when it was last
          revised.
        </p>

        <h2>12. Contact us</h2>
        <p>For privacy questions or requests, please contact {site.name}:</p>
        <ContactBlock />
      </LegalLayout>
    </>
  )
}

export function TermsAndConditions() {
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Terms and Conditions', path: '/terms-and-conditions' },
  ]
  return (
    <>
      <Seo
        title="Terms and Conditions"
        description="Terms and conditions for using the GSR Technocraft website, including acceptable use, intellectual property, project engagements and limitation of liability."
        path="/terms-and-conditions"
        jsonLd={[breadcrumbLd(crumbs)]}
      />
      <PageHero
        eyebrow="Legal"
        icon={FileText}
        title="Terms and Conditions"
        description="Please read these terms carefully before using our website."
        breadcrumbs={crumbs}
      />
      <LegalLayout>
        <h2>1. Acceptance of terms</h2>
        <p>
          By accessing or using this website, you agree to these Terms and Conditions and to our{' '}
          <Link to="/privacy-policy">Privacy Policy</Link>. If you do not agree, please do not use the website.
        </p>

        <h2>2. About this website</h2>
        <p>
          This website provides information about {site.name} and the IT, software, artificial intelligence, automation,
          cybersecurity and surveillance services we offer. Content is provided for general information only and may be
          updated or changed without notice.
        </p>

        <h2>3. No offer or binding commitment</h2>
        <p>
          Information on this website, including service descriptions and examples, does not constitute an offer,
          quotation or guarantee of specific results. Any project or service engagement is governed by a separate written
          proposal or agreement setting out the scope, timelines, fees and terms applicable to that engagement.
        </p>

        <h2>4. Acceptable use</h2>
        <p>When using this website you agree not to:</p>
        <ul>
          <li>submit false, misleading or unlawful information through our forms;</li>
          <li>send spam or automated submissions, or attempt to overload or disrupt the website;</li>
          <li>attempt to gain unauthorised access to the website, its servers or related systems;</li>
          <li>use the website in any way that violates applicable laws or the rights of others.</li>
        </ul>

        <h2>5. Intellectual property</h2>
        <p>
          The {site.name} name, logo, website design, text and graphics are the property of {site.name} or used with
          permission, and are protected by applicable intellectual property laws. You may view and print pages for
          personal, non-commercial reference, but you may not copy, reproduce or distribute content without our prior
          written permission. Third-party names and technologies mentioned on this site belong to their respective
          owners and are referenced for descriptive purposes only.
        </p>

        <h2>6. Security services</h2>
        <p>
          Any cybersecurity assessment or testing service is performed only under a written agreement with, and with
          explicit authorisation from, the owner of the systems concerned, and only within the agreed scope.
        </p>

        <h2>7. Third-party links</h2>
        <p>
          This website contains links to third-party websites and services, such as WhatsApp and Google Maps. We are not
          responsible for the content, policies or practices of those third parties.
        </p>

        <h2>8. Disclaimer</h2>
        <p>
          We make reasonable efforts to keep the information on this website accurate and up to date, but it is provided
          “as is” without warranties of any kind. We do not guarantee that the website will be uninterrupted or
          error-free.
        </p>

        <h2>9. Limitation of liability</h2>
        <p>
          To the extent permitted by law, {site.name} will not be liable for any indirect, incidental or consequential
          loss arising from your use of, or inability to use, this website or reliance on its content.
        </p>

        <h2>10. Governing law</h2>
        <p>
          These terms are governed by the laws of India. Any disputes relating to this website will be subject to the
          jurisdiction of the competent courts in India.
        </p>

        <h2>11. Changes to these terms</h2>
        <p>
          We may revise these terms at any time. Continued use of the website after changes are published constitutes
          acceptance of the updated terms.
        </p>

        <h2>12. Contact</h2>
        <p>
          Questions about these terms can be sent to us by email or{' '}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          :
        </p>
        <ContactBlock />
      </LegalLayout>
    </>
  )
}
