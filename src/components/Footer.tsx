
import { Link } from 'react-router-dom'
import { Mail, Phone, MessageCircle } from 'lucide-react'
import { navItems, site } from '@/config/site'
import { Logo } from './Logo'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const email = 'fentrixtechnologies@gmail.com'
  const phone = '+923303066363'

  return (
    <footer className="mt-10 border-t border-[rgb(var(--line)/0.08)] bg-card/60">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-muted">
            {site.tagline} AI, software, security, data and cloud engineering.
          </p>
          <SocialLinks
            className="mt-5"
            label="Fentrix Technologies"
            linkedin={site.socials.linkedin}
            github={site.socials.github}
            x={site.socials.x}
          />
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Explore</h3>
          <ul className="grid gap-2 text-sm text-muted">
            {navItems
              .filter((n) =>
                ['about', 'services', 'projects', 'founder', 'careers'].includes(n.id)
              )
              .map((n) => (
                <li key={n.id}>
                  <Link to={`/#${n.id}`} className="hover:text-ember-soft">
                    {n.label}
                  </Link>
                </li>
              ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Company</h3>
          <ul className="grid gap-2 text-sm text-muted">
            <li><Link to="/#contact" className="hover:text-ember-soft">Contact</Link></li>
            <li><Link to="/#faq" className="hover:text-ember-soft">FAQ</Link></li>
            <li><Link to="/privacy" className="hover:text-ember-soft">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-ember-soft">Terms &amp; Conditions</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold">Reach us</h3>

          <ul className="grid gap-3 text-sm text-muted">
            <li>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 hover:text-ember-soft"
              >
                <Mail size={16} />
                {email}
              </a>
            </li>

            <li>
              <a
                href={`tel:${phone}`}
                className="inline-flex items-center gap-2 hover:text-ember-soft"
              >
                <Phone size={16} />
                {phone}
              </a>
            </li>

            <li>
              <a
                href="https://wa.me/923303066363"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-ember-soft"
              >
                <MessageCircle size={16} />
                WhatsApp Us
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[rgb(var(--line)/0.08)] py-6 text-center text-sm text-muted">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  )
}
