import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Instagram, Facebook, Twitter, Youtube } from './icons/Social.jsx'
import { CATEGORIES } from '../data/products.js'

const COMPANY = ['Our Story', 'Sustainability', 'Careers', 'Press', 'Stores']
const HELP = ['Shipping & Returns', 'Size Guide', 'Track Order', 'Contact Us', 'FAQs']
const SOCIALS = [
  { Icon: Instagram, label: 'Instagram' },
  { Icon: Facebook, label: 'Facebook' },
  { Icon: Twitter, label: 'Twitter' },
  { Icon: Youtube, label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-ink text-cream">
      <div className="container-px py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" className="font-display text-3xl font-semibold tracking-tight">
              Lumiere<span className="text-brand-400">.</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
              A modern fashion boutique for the considered wardrobe. Curated pieces, made to last,
              designed to move with you.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {SOCIALS.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/20 text-cream/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-400 hover:text-brand-300"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <FooterColumn title="Shop">
            {CATEGORIES.map((c) => (
              <FooterLink key={c} to={`/shop?category=${encodeURIComponent(c)}`}>
                {c}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Company">
            {COMPANY.map((c) => (
              <FooterLink key={c} to="/shop">
                {c}
              </FooterLink>
            ))}
          </FooterColumn>

          <div>
            <h4 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cream/50">
              Newsletter
            </h4>
            <p className="mt-5 text-sm leading-relaxed text-cream/70">
              Join the list for early access to new arrivals and private sales.
            </p>
            <form
              className="mt-5 flex items-center gap-2 border-b border-cream/25 pb-2 focus-within:border-brand-400"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="Email address"
                className="w-full bg-transparent text-sm text-cream placeholder:text-cream/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream text-ink transition-transform duration-300 hover:scale-105"
              >
                <ArrowUpRight size={16} />
              </button>
            </form>
            <ul className="mt-7 space-y-2">
              {HELP.slice(0, 3).map((h) => (
                <li key={h}>
                  <FooterLink to="/shop">{h}</FooterLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-8 text-xs text-cream/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Lumiere Atelier. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="link-underline hover:text-cream">
              Privacy
            </a>
            <a href="#" className="link-underline hover:text-cream">
              Terms
            </a>
            <span>Crafted for demonstration</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }) {
  return (
    <div>
      <h4 className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-cream/50">{title}</h4>
      <ul className="mt-5 space-y-2.5">
        {Array.isArray(children)
          ? children.map((child, i) => <li key={i}>{child}</li>)
          : children}
      </ul>
    </div>
  )
}

function FooterLink({ to, children }) {
  return (
    <Link
      to={to}
      className="link-underline text-sm text-cream/70 transition-colors hover:text-cream"
    >
      {children}
    </Link>
  )
}
