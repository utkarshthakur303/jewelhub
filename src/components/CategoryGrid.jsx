import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/products';

// Asymmetric grid layout: first 2 items are tall (row-span-2), last 3 are normal
// Grid: [large | large]
//       [sm sm sm]

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

function CategoryCard({ category, index, tall }) {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      variants={cardVariants}
      className={`relative overflow-hidden group cursor-pointer ${tall ? 'min-h-[420px]' : 'min-h-[260px]'}`}
    >
      <Link
        to={`/collections/${category.slug}`}
        aria-label={`Explore ${category.label}`}
        className="block w-full h-full"
      >
        {/* Image */}
        <img
          src={category.image}
          alt={category.label}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          style={{ minHeight: tall ? '420px' : '260px' }}
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent
                        transition-opacity duration-500 group-hover:from-obsidian/90" />

        {/* Label */}
        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
          <p className="font-body text-[10px] tracking-[0.35em] text-champagne uppercase mb-2 transition-transform duration-300 group-hover:-translate-y-1">
            Collection
          </p>
          <h3 className="font-display text-2xl lg:text-3xl font-light text-ivory mb-4 transition-transform duration-300 group-hover:-translate-y-1">
            {category.label}
          </h3>
          <div
            className="flex items-center gap-2 text-champagne font-body text-xs tracking-[0.2em] uppercase
                        opacity-0 translate-y-3 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
          >
            <span>Explore</span>
            <ArrowRight size={12} />
          </div>
        </div>

        {/* Shimmer on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, transparent 60%, rgba(201,169,110,0.08) 100%)',
          }}
          aria-hidden="true"
        />
      </Link>
    </motion.div>
  );
}

export default function CategoryGrid() {
  const [r, n, b, e, p] = CATEGORIES;

  return (
    <section className="py-24 lg:py-32 bg-cream" aria-label="Shop by category">
      <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 lg:mb-20"
        >
          <p className="font-body text-xs tracking-[0.4em] text-champagne uppercase mb-4">
            Discover
          </p>
          <h2 className="font-display text-4xl lg:text-5xl font-light text-obsidian">
            Shop by Collection
          </h2>
          <div className="gold-line w-20 mx-auto mt-6" />
        </motion.div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Row 1: Two tall cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="row-span-1">
              <CategoryCard category={r} index={0} tall />
            </div>
            <div className="row-span-1">
              <CategoryCard category={n} index={1} tall />
            </div>
          </div>

          {/* Right column: stacked small cards */}
          <div className="flex flex-col gap-4">
            <CategoryCard category={b} index={2} tall={false} />
            <CategoryCard category={e} index={3} tall={false} />
          </div>

          {/* Full-width bottom */}
          <div className="sm:col-span-2 lg:col-span-3">
            <motion.div
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
              className="relative overflow-hidden group cursor-pointer min-h-[220px] lg:min-h-[280px]"
            >
              <Link to="/collections/premium" aria-label="Explore Premium Collections">
                <img
                  src={p.image}
                  alt={p.label}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  style={{ minHeight: '220px' }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/40 to-transparent" />
                <div className="absolute inset-0 flex items-center px-10 lg:px-16">
                  <div>
                    <p className="font-body text-[10px] tracking-[0.4em] text-champagne uppercase mb-3">
                      Exclusive
                    </p>
                    <h3 className="font-display text-3xl lg:text-5xl font-light text-ivory mb-4">
                      Premium Collections
                    </h3>
                    <p className="font-body text-sm text-ivory/60 max-w-sm mb-6">
                      Extraordinary pieces for singular occasions. Numbered, certified, and utterly unique.
                    </p>
                    <div className="inline-flex items-center gap-3 bg-champagne text-obsidian font-body text-xs font-semibold tracking-[0.2em] uppercase px-8 py-4
                                    transition-all duration-300 group-hover:bg-champagne-light">
                      Discover Now
                      <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
