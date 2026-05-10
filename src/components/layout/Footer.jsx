import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const COLLECTION_LINKS = [
  { label: 'Rings', to: '/collections/rings' },
  { label: 'Necklaces', to: '/collections/necklaces' },
  { label: 'Bracelets', to: '/collections/bracelets' },
  { label: 'Earrings', to: '/collections/earrings' },
  { label: 'Premium Collections', to: '/collections/premium' },
];

const CARE_LINKS = [
  { label: 'Ring Sizing Guide', to: '#' },
  { label: 'Jewelry Care', to: '#' },
  { label: 'Gemstone Guide', to: '#' },
  { label: 'Returns & Exchanges', to: '#' },
  { label: 'FAQs', to: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-obsidian text-ivory" aria-label="Site footer">
      {/* Newsletter Section */}
      <div className="border-b border-graphite">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-14 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <p className="font-body text-xs tracking-[0.3em] text-champagne uppercase mb-3">
                Join the Atelier
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-light text-ivory leading-tight">
                Receive exclusive access to new collections & private events
              </h2>
            </div>
            <div>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="flex gap-0"
                aria-label="Newsletter signup"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Your email address"
                  className="flex-1 bg-charcoal border border-graphite text-ivory font-body text-sm px-5 py-4 placeholder-pewter outline-none focus:border-champagne transition-colors duration-300"
                  required
                />
                <button
                  type="submit"
                  className="bg-champagne hover:bg-champagne-light text-obsidian font-body text-xs font-semibold tracking-[0.2em] uppercase px-8 py-4 transition-all duration-300"
                >
                  Subscribe
                </button>
              </form>
              <p className="font-body text-xs text-pewter mt-3">
                No spam. Unsubscribe at any time. Privacy guaranteed.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="font-display text-2xl tracking-[0.25em] text-ivory hover:text-champagne transition-colors duration-300 block mb-6"
            >
              JEWELHUB
            </Link>
            <p className="font-body text-sm text-pewter leading-relaxed mb-8">
              Crafting timeless jewelry since 1924. Each piece is a testament to the patience,
              skill, and passion of our master artisans.
            </p>
            {/* Social Links */}
            <div className="flex gap-4" role="list" aria-label="Social media links">
              {[
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  className="w-9 h-9 border border-graphite flex items-center justify-center text-pewter hover:border-champagne hover:text-champagne transition-all duration-300"
                  aria-label={label}
                  role="listitem"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="font-body text-xs tracking-[0.25em] uppercase text-champagne mb-6">
              Collections
            </h3>
            <ul className="flex flex-col gap-3">
              {COLLECTION_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-pewter hover:text-ivory transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="font-body text-xs tracking-[0.25em] uppercase text-champagne mb-6">
              Customer Care
            </h3>
            <ul className="flex flex-col gap-3">
              {CARE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="font-body text-sm text-pewter hover:text-ivory transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-body text-xs tracking-[0.25em] uppercase text-champagne mb-6">
              Visit Us
            </h3>
            <ul className="flex flex-col gap-4">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-champagne flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-pewter leading-relaxed">
                  42 Rue de la Paix<br />75002 Paris, France
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-champagne flex-shrink-0" />
                <a href="tel:+33123456789" className="font-body text-sm text-pewter hover:text-ivory transition-colors">
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-champagne flex-shrink-0" />
                <a href="mailto:atelier@jewelhub.com" className="font-body text-sm text-pewter hover:text-ivory transition-colors">
                  atelier@jewelhub.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-graphite">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-pewter">
            © {new Date().getFullYear()} JewelHub. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="font-body text-xs text-pewter hover:text-champagne transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
