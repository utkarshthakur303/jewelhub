import { motion } from 'framer-motion';
import HeroBanner from '../components/HeroBanner';
import CategoryGrid from '../components/CategoryGrid';
import CraftsmanshipSection from '../components/CraftsmanshipSection';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import products from '../data/products';

// Featured products — top rated from each category
const FEATURED = [
  products.find(p => p.id === 'r1'),
  products.find(p => p.id === 'n1'),
  products.find(p => p.id === 'b1'),
  products.find(p => p.id === 'e1'),
].filter(Boolean);

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

export default function HomePage() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {/* 1. Hero */}
      <HeroBanner />

      {/* 2. Category Grid */}
      <CategoryGrid />

      {/* 3. Featured Pieces */}
      <section className="py-24 lg:py-32 bg-white" aria-label="Featured jewelry pieces">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14 lg:mb-20"
          >
            <p className="font-body text-xs tracking-[0.4em] text-champagne uppercase mb-4">
              Curated for You
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-light text-obsidian">
              Signature Pieces
            </h2>
            <div className="gold-line w-20 mx-auto mt-6" />
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-14">
            {FEATURED.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="text-center">
            <Link
              id="view-all-cta"
              to="/collections"
              className="inline-flex items-center gap-3 font-body text-xs tracking-[0.3em] uppercase text-obsidian
                         border border-obsidian hover:border-champagne hover:text-champagne px-10 py-4
                         transition-all duration-300 group"
              aria-label="View all jewelry collections"
            >
              View All Collections
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Craftsmanship */}
      <CraftsmanshipSection />

      {/* 5. Trust bar */}
      <section className="py-16 bg-cream border-t border-graphite/10" aria-label="Brand promises">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { icon: '✦', title: 'GIA Certified', desc: 'Every diamond verified by the Gemological Institute of America' },
              { icon: '◈', title: 'Ethical Sourcing', desc: 'Conflict-free stones traced to their origins' },
              { icon: '⟳', title: 'Lifetime Guarantee', desc: 'Complimentary repairs and cleaning forever' },
              { icon: '⌗', title: 'Free Shipping', desc: 'Complimentary insured worldwide delivery' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center gap-3"
              >
                <span className="text-champagne text-2xl" aria-hidden="true">{item.icon}</span>
                <h3 className="font-body text-xs tracking-[0.2em] uppercase text-obsidian font-semibold">
                  {item.title}
                </h3>
                <p className="font-body text-xs text-pewter leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
