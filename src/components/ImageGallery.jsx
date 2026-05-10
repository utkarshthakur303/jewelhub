import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ImageGallery({ images, productName }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (idx) => {
    setDirection(idx > activeIdx ? 1 : -1);
    setActiveIdx(idx);
  };

  const goPrev = () => {
    const newIdx = (activeIdx - 1 + images.length) % images.length;
    goTo(newIdx);
  };

  const goNext = () => {
    const newIdx = (activeIdx + 1) % images.length;
    goTo(newIdx);
  };

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
  };

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-4 h-full" aria-label="Product image gallery">
      {/* Thumbnail Strip */}
      <div
        className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-y-auto lg:max-h-[600px] pb-1 lg:pb-0 lg:pr-1"
        role="listbox"
        aria-label="Product image thumbnails"
      >
        {images.map((img, i) => (
          <button
            key={i}
            id={`thumb-${i}`}
            onClick={() => goTo(i)}
            role="option"
            aria-selected={activeIdx === i}
            aria-label={`View image ${i + 1} of ${images.length}`}
            className={`
              flex-shrink-0 w-16 h-16 lg:w-20 lg:h-20 overflow-hidden border-2 transition-all duration-300
              ${activeIdx === i ? 'border-champagne' : 'border-transparent hover:border-graphite/40'}
            `}
          >
            <img
              src={img}
              alt={`${productName} view ${i + 1}`}
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 relative overflow-hidden bg-ivory aspect-square lg:aspect-auto lg:min-h-[520px]">
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={activeIdx}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="absolute inset-0"
          >
            <img
              src={images[activeIdx]}
              alt={`${productName} — view ${activeIdx + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            />
          </motion.div>
        </AnimatePresence>

        {/* Nav Arrows */}
        {images.length > 1 && (
          <>
            <button
              id="gallery-prev"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm
                         flex items-center justify-center hover:bg-white hover:text-champagne
                         transition-all duration-300 shadow-md"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              id="gallery-next"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm
                         flex items-center justify-center hover:bg-white hover:text-champagne
                         transition-all duration-300 shadow-md"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {/* Dot indicators */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2" aria-hidden="true">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                activeIdx === i ? 'bg-champagne w-4' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
