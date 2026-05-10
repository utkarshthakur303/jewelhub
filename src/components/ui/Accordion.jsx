import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <div className="divide-y divide-graphite/20" role="list" aria-label="Product details accordion">
      {items.map((item, idx) => (
        <div key={item.title} role="listitem">
          <button
            id={`accordion-btn-${idx}`}
            onClick={() => toggle(idx)}
            aria-expanded={openIndex === idx}
            aria-controls={`accordion-content-${idx}`}
            className="w-full flex items-center justify-between py-5 text-left group"
          >
            <span className="font-body text-sm tracking-[0.15em] uppercase text-obsidian group-hover:text-champagne transition-colors duration-300">
              {item.title}
            </span>
            <motion.span
              animate={{ rotate: openIndex === idx ? 45 : 0 }}
              transition={{ duration: 0.25 }}
              className="text-pewter group-hover:text-champagne transition-colors duration-300 flex-shrink-0 ml-4"
            >
              <Plus size={16} />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {openIndex === idx && (
              <motion.div
                id={`accordion-content-${idx}`}
                role="region"
                aria-labelledby={`accordion-btn-${idx}`}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                className="overflow-hidden"
              >
                <p className="pb-6 font-body text-sm text-pewter leading-relaxed">
                  {item.content}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
