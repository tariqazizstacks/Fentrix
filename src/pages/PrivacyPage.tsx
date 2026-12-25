import { site } from '@/config/site'
import { LegalLayout } from './LegalLayout'

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" path="/privacy" description={`How ${site.name} collects, uses and protects personal information.`}>
      <section><h2>1. Who we are</h2><p>{site.name} operates this website. Questions about this policy can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.</p></section>
      <section><h2>2. Information we collect</h2><p>We collect the details you give us when you contact us or apply for a position, such as your name, email address and message. We may also receive basic technical data (for example browser type and pages visited) through our hosting provider.</p></section>
      <section><h2>3. How we use it</h2><p>We use your information to respond to enquiries, review applications, operate and secure the website, and meet legal obligations. We do not sell personal information.</p></section>
      <section><h2>4. Cookies and local storage</h2><p>This website stores your theme preference in your browser’s local storage. It does not set advertising cookies. If analytics are added in future, this policy will be updated.</p></section>
      <section><h2>5. Sharing</h2><p>We share information only with service providers that help us run the website or process messages, and where the law requires it.</p></section>
      <section><h2>6. Retention and security</h2><p>We keep enquiries and applications only as long as needed for the purpose they were provided, and we use reasonable technical measures to protect them.</p></section>
      <section><h2>7. Your rights</h2><p>Depending on where you live, you may have the right to access, correct or delete your personal information. Contact us using the email above to make a request.</p></section>
      <section><h2>8. Changes</h2><p>We may update this policy from time to time. The date above shows when it was last revised.</p></section>
    </LegalLayout>
  )
}
