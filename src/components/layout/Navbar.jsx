import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Rings', to: '/collections/rings' },
  { label: 'Necklaces', to: '/collections/necklaces' },
  { label: 'Bracelets', to: '/collections/bracelets' },
  { label: 'Earrings', to: '/collections/earrings' },
  { label: 'Premium', to: '/collections/premium' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [searchOpen]);

  // Close mobile menu on nav
  const handleMobileNav = (to) => {
    setMobileOpen(false);
    navigate(to);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
        aria-label="Main navigation"
      >
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-24">

            {/* Logo */}
            <Link
              to="/"
              className="font-display text-2xl lg:text-3xl font-light tracking-[0.2em] text-obsidian hover:text-champagne transition-colors duration-300"
              aria-label="JewelHub home"
            >
              JEWELHUB
            </Link>

            {/* Desktop Nav Links */}
            <nav className="hidden lg:flex items-center gap-8" aria-label="Collections navigation">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.label}
                  to={link.to}
                  className={({ isActive }) =>
                    `nav-link text-xs tracking-[0.2em] text-obsidian hover:text-champagne transition-colors duration-300 ${isActive ? 'text-champagne active' : ''}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-5">
              {/* Search */}
              <button
                id="search-toggle"
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-1 text-obsidian hover:text-champagne transition-colors duration-300"
                aria-label="Toggle search"
              >
                <Search size={18} />
              </button>

              {/* Wishlist */}
              <button
                id="wishlist-btn"
                className="p-1 text-obsidian hover:text-champagne transition-colors duration-300 hidden sm:block"
                aria-label="Wishlist"
              >
                <Heart size={18} />
              </button>

              {/* Cart */}
              <button
                id="cart-btn"
                className="relative p-1 text-obsidian hover:text-champagne transition-colors duration-300"
                aria-label="Shopping cart, 0 items"
              >
                <ShoppingBag size={18} />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-champagne text-white text-[9px] font-body font-semibold rounded-full flex items-center justify-center">
                  0
                </span>
              </button>

              {/* Mobile Menu */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-1 text-obsidian hover:text-champagne transition-colors duration-300"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <AnimatePresence>
            {searchOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                className="overflow-hidden border-t border-graphite/10"
              >
                <div className="py-4 flex items-center gap-4">
                  <Search size={16} className="text-pewter flex-shrink-0" />
                  <input
                    ref={searchRef}
                    type="search"
                    placeholder="Search rings, necklaces, bracelets…"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent font-body text-sm text-obsidian placeholder-silver outline-none"
                    aria-label="Search products"
                  />
                  <button
                    onClick={() => setSearchOpen(false)}
                    className="text-pewter hover:text-champagne transition-colors"
                    aria-label="Close search"
                  >
                    <X size={16} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Gold bottom line when not scrolled */}
          {!scrolled && <div className="gold-line opacity-20" />}
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-obsidian/60 z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.32, 0, 0.67, 0] }}
              className="fixed top-0 right-0 h-full w-80 bg-cream z-50 flex flex-col lg:hidden shadow-2xl"
              aria-label="Mobile navigation"
            >
              <div className="flex items-center justify-between px-8 h-20">
                <span className="font-display text-xl tracking-[0.2em]">MENU</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1 text-obsidian hover:text-champagne transition-colors"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="gold-line mx-8 opacity-30" />

              <ul className="flex flex-col px-8 py-10 gap-1">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 + 0.1 }}
                  >
                    <button
                      onClick={() => handleMobileNav(link.to)}
                      className="w-full text-left font-display text-2xl font-light text-obsidian hover:text-champagne transition-colors duration-300 py-3 border-b border-graphite/10"
                    >
                      {link.label}
                    </button>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto px-8 pb-10">
                <div className="gold-line mb-8 opacity-30" />
                <div className="flex gap-6">
                  <button className="flex items-center gap-2 text-sm font-body text-pewter hover:text-champagne transition-colors">
                    <Heart size={16} />
                    Wishlist
                  </button>
                  <button className="flex items-center gap-2 text-sm font-body text-pewter hover:text-champagne transition-colors">
                    <ShoppingBag size={16} />
                    Cart (0)
                  </button>
                </div>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
