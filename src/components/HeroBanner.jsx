import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { heroBanner } from '../data/products';

const HEADLINE_WORDS = ['Where', 'Every', 'Gem', 'Tells', 'a', 'Story'];

export default function HeroBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[700px] flex items-center overflow-hidden"
      aria-label="Hero banner"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 scale-110"
        aria-hidden="true"
      >
        <img
          src={heroBanner}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        {/* Dark overlay gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/50 to-obsidian/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
      </motion.div>

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-10 max-w-screen-xl mx-auto px-6 lg:px-12 w-full"
      >
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-xs tracking-[0.4em] text-champagne uppercase mb-6"
          >
            Maison JewelHub · Est. 1924
          </motion.p>

          {/* Headline — staggered words */}
          <h1 className="font-display font-light text-ivory mb-8 leading-[1.05]"
              style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)' }}>
            {HEADLINE_WORDS.map((word, i) => (
              <motion.span
                key={word + i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: 0.4 + i * 0.1,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="inline-block mr-[0.3em]"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          {/* Gold divider line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 1.0, ease: 'easeOut' }}
            className="w-24 h-px bg-champagne mb-8 origin-left"
            aria-hidden="true"
          />

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="font-body text-base text-ivory/70 font-light leading-relaxed mb-10 max-w-sm"
          >
            Handcrafted heirlooms for the discerning few. Each piece forged in precious metals and set with ethically sourced gems.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              id="hero-shop-cta"
              to="/collections"
              className="group inline-flex items-center justify-center gap-3 bg-champagne hover:bg-champagne-light text-obsidian font-body text-xs font-semibold tracking-[0.25em] uppercase px-10 py-5 transition-all duration-300"
              aria-label="Shop the collection"
            >
              Shop the Collection
              <ArrowRight
                size={14}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              id="hero-premium-cta"
              to="/collections/premium"
              className="inline-flex items-center justify-center gap-2 bg-transparent border border-ivory/40 hover:border-champagne text-ivory hover:text-champagne font-body text-xs font-medium tracking-[0.25em] uppercase px-10 py-5 transition-all duration-300"
              aria-label="Explore premium collections"
            >
              Premium Collections
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="font-body text-[10px] tracking-[0.3em] text-ivory/50 uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-champagne to-transparent"
        />
      </motion.div>
    </section>
  );
}
