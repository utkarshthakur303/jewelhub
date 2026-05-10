import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { craftsmanshipImg } from '../data/products';
import { Link } from 'react-router-dom';

const PILLARS = [
  { title: 'Heritage Craft', desc: 'Over a century of goldsmithing tradition, passed from master to apprentice.' },
  { title: 'Ethical Sourcing', desc: 'Every stone is conflict-free, traced to its origin, certified by leading gem laboratories.' },
  { title: 'Lifetime Guarantee', desc: 'We stand behind every piece with complimentary repairs and annual cleaning for life.' },
];

export default function CraftsmanshipSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="py-24 lg:py-36 bg-obsidian relative overflow-hidden"
      aria-label="Our craftsmanship"
    >
      {/* Subtle grain overlay */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.06'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-screen-xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* Image — Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="relative overflow-hidden">
              <img
                src={craftsmanshipImg}
                alt="Artisan jeweler working on a piece of fine jewelry"
                className="w-full h-[500px] lg:h-[620px] object-cover object-center"
              />
              {/* Gold frame accent */}
              <div
                className="absolute -bottom-4 -right-4 w-full h-full border border-champagne/30 pointer-events-none"
                aria-hidden="true"
              />
            </div>

            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute -bottom-8 -right-6 lg:right-auto lg:-left-8 bg-charcoal border border-graphite p-8 shadow-2xl"
            >
              <p className="font-display text-5xl font-light text-champagne mb-1">100+</p>
              <p className="font-body text-xs tracking-[0.2em] text-silver uppercase">
                Years of Mastery
              </p>
            </motion.div>
          </motion.div>

          {/* Text — Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="pt-10 lg:pt-0"
          >
            <p className="font-body text-xs tracking-[0.4em] text-champagne uppercase mb-5">
              The Atelier
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-light text-ivory leading-tight mb-6">
              Crafted With Patience.<br />
              <em className="italic">Worn Forever.</em>
            </h2>

            <div className="gold-line w-16 mb-8" />

            <p className="font-body text-sm text-silver leading-[1.9] mb-8">
              At JewelHub, we believe jewelry is not merely an accessory — it is an
              heirloom in the making. Every ring, necklace, and bracelet passes through
              the hands of at least seven master craftsmen before it is deemed worthy
              of our signature. We use only recycled precious metals and certified stones,
              because beauty should not come at the Earth's expense.
            </p>

            <p className="font-body text-sm text-silver leading-[1.9] mb-12">
              Our ateliers in Paris and Florence operate much as they did a century ago —
              with hand tools, trained eyes, and an obsessive attention to detail that
              no machine can replicate.
            </p>

            {/* Pillars */}
            <div className="flex flex-col gap-6 mb-12">
              {PILLARS.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.15 }}
                  className="flex gap-5 items-start"
                >
                  <div className="w-px h-12 bg-champagne flex-shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="font-body text-xs tracking-[0.2em] uppercase text-champagne mb-1">
                      {pillar.title}
                    </h3>
                    <p className="font-body text-sm text-silver leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link
              id="craftsmanship-cta"
              to="/collections"
              className="inline-flex items-center gap-3 font-body text-xs tracking-[0.25em] uppercase text-ivory border-b border-champagne pb-1 hover:text-champagne transition-colors duration-300 group"
              aria-label="Explore our collections"
            >
              Explore Our Collections
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
