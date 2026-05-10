import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, ChevronLeft, Share2, Check } from 'lucide-react';
import ImageGallery from '../components/ImageGallery';
import StarRating from '../components/StarRating';
import Accordion from '../components/ui/Accordion';
import Button from '../components/ui/Button';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.3 } },
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);

  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream pt-24">
        <div className="text-center">
          <p className="font-display text-3xl text-pewter font-light mb-4">Piece not found</p>
          <Link to="/collections" className="font-body text-sm text-champagne underline">
            Return to Collections
          </Link>
        </div>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(product.price);

  const accordionItems = [
    { title: 'Description', content: product.description },
    { title: 'Materials & Care', content: product.materialsCare },
    { title: 'Shipping & Returns', content: product.shipping },
  ];

  // Related products (same category, different id)
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="bg-cream"
    >
      {/* Breadcrumb */}
      <div className="pt-24 lg:pt-28 pb-0 border-b border-graphite/10">
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12 py-5">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-body text-xs text-pewter">
              <li>
                <Link to="/" className="hover:text-champagne transition-colors">Home</Link>
              </li>
              <li aria-hidden="true"><span className="text-silver">/</span></li>
              <li>
                <Link
                  to={`/collections/${product.category}`}
                  className="hover:text-champagne transition-colors capitalize"
                >
                  {product.category}
                </Link>
              </li>
              <li aria-hidden="true"><span className="text-silver">/</span></li>
              <li className="text-obsidian truncate max-w-[200px]">{product.name}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Main PDP Layout */}
      <section className="max-w-screen-xl mx-auto px-6 lg:px-12 py-12 lg:py-20" aria-label="Product details">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* LEFT — Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="lg:sticky lg:top-28"
          >
            <ImageGallery images={product.images} productName={product.name} />
          </motion.div>

          {/* RIGHT — Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Category + Badge */}
            <div className="flex items-center gap-3 mb-4">
              <p className="font-body text-xs tracking-[0.3em] text-champagne uppercase capitalize">
                {product.category}
              </p>
              {product.badge && (
                <span className="font-body text-[10px] font-semibold tracking-[0.2em] uppercase bg-champagne text-obsidian px-2.5 py-1">
                  {product.badge}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="font-display text-3xl lg:text-4xl font-light text-obsidian leading-snug mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mb-5">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} size={15} />
            </div>

            {/* Gold line */}
            <div className="gold-line mb-6" />

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6">
              <p className="font-body text-3xl font-light text-obsidian tracking-wide">
                {formattedPrice}
              </p>
              <p className="font-body text-xs text-pewter">Incl. taxes · Free shipping</p>
            </div>

            {/* Short description */}
            <p className="font-body text-sm text-pewter leading-[1.9] mb-8">
              {product.shortDescription}
            </p>

            {/* Size Selector */}
            {product.sizes && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="font-body text-xs tracking-[0.2em] uppercase text-obsidian">
                    Select Size
                  </p>
                  <button className="font-body text-xs text-champagne hover:underline">
                    Size Guide
                  </button>
                </div>
                <div
                  className="flex flex-wrap gap-2"
                  role="group"
                  aria-label="Select ring size"
                >
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      id={`size-${size}`}
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selectedSize === size}
                      aria-label={`Size ${size}`}
                      className={`
                        w-12 h-12 font-body text-sm transition-all duration-200 border
                        ${selectedSize === size
                          ? 'bg-obsidian text-ivory border-obsidian'
                          : 'bg-transparent text-obsidian border-graphite/30 hover:border-champagne hover:text-champagne'
                        }
                      `}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <p className="font-body text-xs tracking-[0.2em] uppercase text-obsidian mb-3">
                Quantity
              </p>
              <div
                className="inline-flex items-center border border-graphite/30"
                role="group"
                aria-label="Quantity selector"
              >
                <button
                  id="qty-minus"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-12 h-12 flex items-center justify-center text-obsidian hover:text-champagne hover:bg-champagne/5 transition-colors"
                >
                  −
                </button>
                <span
                  className="w-14 text-center font-body text-sm text-obsidian"
                  aria-live="polite"
                  aria-label={`Quantity: ${quantity}`}
                >
                  {quantity}
                </span>
                <button
                  id="qty-plus"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-12 h-12 flex items-center justify-center text-obsidian hover:text-champagne hover:bg-champagne/5 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <Button
                id="add-to-cart"
                variant="primary"
                size="lg"
                fullWidth
                onClick={handleAddToCart}
                ariaLabel={addedToCart ? 'Added to cart' : 'Add to cart'}
                className="flex-1"
              >
                {addedToCart ? (
                  <>
                    <Check size={16} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} />
                    Add to Cart
                  </>
                )}
              </Button>

              <button
                id="add-to-wishlist"
                onClick={() => setIsWishlisted(!isWishlisted)}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={isWishlisted}
                className={`
                  flex items-center justify-center gap-2 px-6 py-4 border font-body text-xs tracking-[0.15em] uppercase
                  transition-all duration-300
                  ${isWishlisted
                    ? 'border-rose-gold text-rose-gold bg-rose-gold/5'
                    : 'border-graphite/30 text-obsidian hover:border-rose-gold hover:text-rose-gold'
                  }
                `}
              >
                <Heart size={16} className={isWishlisted ? 'fill-rose-gold' : ''} />
                {isWishlisted ? 'Wishlisted' : 'Wishlist'}
              </button>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 py-6 border-y border-graphite/10 mb-8">
              {[
                { icon: '✦', text: 'GIA Certified' },
                { icon: '◈', text: 'Free Shipping' },
                { icon: '⟳', text: 'Free Returns' },
              ].map(({ icon, text }) => (
                <div key={text} className="flex flex-col items-center gap-1.5 text-center">
                  <span className="text-champagne text-lg" aria-hidden="true">{icon}</span>
                  <span className="font-body text-[10px] tracking-[0.15em] uppercase text-pewter">{text}</span>
                </div>
              ))}
            </div>

            {/* Share */}
            <button
              id="share-product"
              className="flex items-center gap-2 font-body text-xs text-pewter hover:text-champagne transition-colors mb-8"
              aria-label="Share this product"
            >
              <Share2 size={14} />
              Share this piece
            </button>

            {/* Accordion Details */}
            <Accordion items={accordionItems} />
          </motion.div>
        </div>
      </section>

      {/* You May Also Like */}
      {related.length > 0 && (
        <section className="bg-white py-20 lg:py-28" aria-label="Related products">
          <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <p className="font-body text-xs tracking-[0.4em] text-champagne uppercase mb-4">
                Complete Your Collection
              </p>
              <h2 className="font-display text-3xl lg:text-4xl font-light text-obsidian">
                You May Also Like
              </h2>
              <div className="gold-line w-16 mx-auto mt-5" />
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </motion.div>
  );
}
