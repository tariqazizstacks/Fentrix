import { site } from '@/config/site'
import { LegalLayout } from './LegalLayout'

export default function TermsPage() {
  return (
    <LegalLayout title="Terms & Conditions" path="/terms" description={`Terms governing the use of the ${site.name} website.`}>
      <section><h2>1. Acceptance</h2><p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p></section>
      <section><h2>2. Use of the website</h2><p>You agree to use the site lawfully and not to interfere with its operation, attempt unauthorised access, or misuse its content.</p></section>
      <section><h2>3. Intellectual property</h2><p>The content, design and branding on this site belong to {site.name} or its licensors and may not be copied or reused without permission.</p></section>
      <section><h2>4. Services</h2><p>Information on this website is general and does not form a contract. Any services are provided under a separate written agreement.</p></section>
      <section><h2>5. Third-party links</h2><p>We are not responsible for the content or practices of external websites we link to.</p></section>
      <section><h2>6. Disclaimer and liability</h2><p>The website is provided “as is”. To the extent permitted by law, {site.name} is not liable for losses arising from its use.</p></section>
      <section><h2>7. Governing law</h2><p>These terms are governed by the laws of the jurisdiction in which {site.name} is established, as set out in your service agreement.</p></section>
      <section><h2>8. Contact</h2><p>Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.</p></section>
    </LegalLayout>
  )
}
