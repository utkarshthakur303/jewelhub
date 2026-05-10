import { motion } from 'framer-motion';

const VARIANTS = {
  primary: `bg-obsidian text-ivory hover:bg-charcoal border border-obsidian 
             hover:border-champagne relative overflow-hidden group`,
  secondary: `bg-transparent text-obsidian border border-obsidian 
               hover:border-champagne hover:text-champagne`,
  ghost: `bg-transparent text-pewter hover:text-champagne border border-transparent
           hover:border-champagne/30`,
  gold: `bg-champagne text-obsidian hover:bg-champagne-light border border-champagne`,
};

const SIZES = {
  sm: 'px-5 py-2.5 text-xs tracking-[0.2em]',
  md: 'px-8 py-3.5 text-xs tracking-[0.2em]',
  lg: 'px-12 py-5 text-sm tracking-[0.2em]',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false,
  id,
  ariaLabel,
}) {
  return (
    <motion.button
      id={id}
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileTap={{ scale: 0.98 }}
      className={`
        inline-flex items-center justify-center gap-2
        font-body font-medium uppercase transition-all duration-300
        focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2
        disabled:opacity-40 disabled:cursor-not-allowed
        ${VARIANTS[variant]}
        ${SIZES[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {/* Shimmer overlay for primary */}
      {variant === 'primary' && (
        <span
          className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-champagne/10 to-transparent
                     -translate-x-full group-hover:translate-x-full transition-transform duration-700"
          aria-hidden="true"
        />
      )}
      <span className="relative">{children}</span>
    </motion.button>
  );
}
