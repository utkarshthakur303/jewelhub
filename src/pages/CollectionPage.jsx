import { useState, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import FilterBar from '../components/FilterBar';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

const CATEGORY_TITLES = {
  rings: 'The Ring Collection',
  necklaces: 'The Necklace Collection',
  bracelets: 'The Bracelet Collection',
  earrings: 'The Earring Collection',
  premium: 'Premium Collections',
  all: 'All Collections',
};

const CATEGORY_SUBTITLES = {
  rings: 'Symbols of devotion, crafted to last a lifetime.',
  necklaces: 'Statement pieces that define your silhouette.',
  bracelets: 'Elegance that moves with you.',
  earrings: 'Frame your face with pure brilliance.',
  premium: 'Our most extraordinary creations, for those who seek perfection.',
  all: 'Every piece in our curated catalog.',
};

const pageVariants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
};

export default function CollectionPage() {
  const { category: urlCategory } = useParams();
  const [category, setCategory] = useState(urlCategory || 'all');
  const [material, setMaterial] = useState('All Materials');
  const [sort, setSort] = useState('default');

  // Sync URL param → filter state
  useEffect(() => {
    setCategory(urlCategory || 'all');
  }, [urlCategory]);

  const filtered = useMemo(() => {
    let result = [...products];

    // Filter by category
    if (category !== 'all') {
      result = result.filter((p) => p.category === category);
    }

    // Filter by material
    if (material !== 'All Materials') {
      result = result.filter((p) => p.material === material);
    }

    // Sort
    if (sort === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [category, material, sort]);

  const pageTitle = CATEGORY_TITLES[category] || CATEGORY_TITLES['all'];
  const pageSubtitle = CATEGORY_SUBTITLES[category] || CATEGORY_SUBTITLES['all'];

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {/* Header */}
      <header className="bg-cream pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-graphite/10" aria-label="Collection header">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-body text-xs tracking-[0.4em] text-champagne uppercase mb-4">
              {category === 'all' ? 'Full Catalog' : `${category.charAt(0).toUpperCase() + category.slice(1)} Collection`}
            </p>
            <h1 className="font-display text-4xl lg:text-6xl font-light text-obsidian mb-5">
              {pageTitle}
            </h1>
            <div className="gold-line w-20 mb-6" />
            <p className="font-body text-sm text-pewter max-w-lg leading-relaxed">
              {pageSubtitle}
            </p>
          </motion.div>
        </div>
      </header>

      {/* Main Catalog */}
      <main className="bg-white py-14 lg:py-20" aria-label="Product catalog">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          {/* Filter Bar */}
          <FilterBar
            category={category}
            setCategory={setCategory}
            material={material}
            setMaterial={setMaterial}
            sort={sort}
            setSort={setSort}
            resultCount={filtered.length}
          />

          {/* Product Grid */}
          {filtered.length > 0 ? (
            <div
              className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-14"
              aria-label="Products grid"
            >
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-32 text-center"
              role="status"
              aria-live="polite"
            >
              <p className="font-display text-3xl text-pewter font-light mb-4">
                No pieces found
              </p>
              <p className="font-body text-sm text-silver mb-8">
                Try adjusting your filters to discover our collection.
              </p>
              <button
                onClick={() => { setCategory('all'); setMaterial('All Materials'); }}
                className="font-body text-xs tracking-[0.2em] uppercase text-champagne border-b border-champagne pb-1 hover:text-champagne-dark transition-colors"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </div>
      </main>
    </motion.div>
  );
}
