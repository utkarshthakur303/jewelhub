import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import StarRating from './StarRating';

export default function ProductCard({ product, index = 0 }) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imgIdx, setImgIdx] = useState(0);

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(product.price);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, delay: index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="group"
      aria-label={`${product.name}, ${formattedPrice}`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-ivory aspect-square mb-4">
        <Link to={`/product/${product.id}`} tabIndex={-1} aria-hidden="true">
          {/* Primary image */}
          <img
            src={product.images[imgIdx]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Hover: subtle dark overlay */}
          <div className="absolute inset-0 bg-obsidian/0 group-hover:bg-obsidian/10 transition-all duration-500" />
        </Link>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <span className="font-body text-[10px] font-semibold tracking-[0.2em] uppercase bg-champagne text-obsidian px-3 py-1.5">
              {product.badge}
            </span>
          </div>
        )}

        {/* Wishlist button */}
        <button
          id={`wishlist-${product.id}`}
          onClick={(e) => { e.preventDefault(); setIsWishlisted(!isWishlisted); }}
          aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={isWishlisted}
          className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm flex items-center justify-center
                     opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0
                     transition-all duration-300 hover:bg-white"
        >
          <Heart
            size={15}
            className={isWishlisted ? 'fill-rose-gold text-rose-gold' : 'text-obsidian'}
          />
        </button>

        {/* Quick view on mobile */}
        <Link
          to={`/product/${product.id}`}
          id={`quick-view-${product.id}`}
          className="absolute bottom-0 left-0 right-0 bg-obsidian/90 text-ivory font-body text-xs tracking-[0.2em] uppercase
                     py-4 text-center opacity-0 translate-y-full group-hover:opacity-100 group-hover:translate-y-0
                     transition-all duration-400 hover:bg-champagne hover:text-obsidian"
          aria-label={`Quick view ${product.name}`}
        >
          View Details
        </Link>
      </div>

      {/* Product Info */}
      <div className="px-1">
        {/* Category tag */}
        <p className="font-body text-[10px] tracking-[0.3em] text-champagne uppercase mb-1.5 capitalize">
          {product.category === 'premium' ? 'Premium' : product.category}
        </p>

        {/* Name */}
        <h3 className="font-display text-lg lg:text-xl font-light text-obsidian mb-1 leading-snug">
          <Link
            to={`/product/${product.id}`}
            className="hover:text-champagne transition-colors duration-300"
          >
            {product.name}
          </Link>
        </h3>

        {/* Material */}
        <p className="font-body text-xs text-pewter mb-2">{product.material}</p>

        {/* Rating */}
        <div className="mb-3">
          <StarRating rating={product.rating} reviewCount={product.reviewCount} size={12} />
        </div>

        {/* Price */}
        <p className="font-body text-base font-medium text-obsidian tracking-wide">
          {formattedPrice}
        </p>
      </div>
    </motion.article>
  );
}
