import { ChevronDown } from 'lucide-react';

const SORT_OPTIONS = [
  { value: 'default', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

const MATERIAL_OPTIONS = ['All Materials', 'Gold', 'Silver', 'Platinum', 'Diamond'];
const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All Categories' },
  { value: 'rings', label: 'Rings' },
  { value: 'necklaces', label: 'Necklaces' },
  { value: 'bracelets', label: 'Bracelets' },
  { value: 'earrings', label: 'Earrings' },
  { value: 'premium', label: 'Premium Collections' },
];

function SelectFilter({ id, label, value, onChange, options }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="sr-only">{label}</label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="appearance-none bg-transparent border border-graphite/30 text-obsidian font-body text-xs tracking-[0.15em]
                     pl-4 pr-10 py-3 cursor-pointer outline-none focus:border-champagne
                     hover:border-champagne transition-colors duration-300 min-w-[160px]"
          aria-label={label}
        >
          {options.map((opt) => (
            <option
              key={typeof opt === 'string' ? opt : opt.value}
              value={typeof opt === 'string' ? opt : opt.value}
            >
              {typeof opt === 'string' ? opt : opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={14}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-pewter pointer-events-none"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function FilterBar({
  category, setCategory,
  material, setMaterial,
  sort, setSort,
  resultCount,
}) {
  return (
    <div className="border-b border-graphite/15 pb-6 mb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Left: Filters */}
        <div className="flex flex-wrap items-center gap-3" role="group" aria-label="Filter products">
          <span className="font-body text-xs tracking-[0.2em] text-pewter uppercase">Filter:</span>

          <SelectFilter
            id="filter-category"
            label="Category"
            value={category}
            onChange={setCategory}
            options={CATEGORY_OPTIONS}
          />

          <SelectFilter
            id="filter-material"
            label="Material"
            value={material}
            onChange={setMaterial}
            options={MATERIAL_OPTIONS}
          />
        </div>

        {/* Right: Sort + count */}
        <div className="flex items-center gap-5">
          <p className="font-body text-xs text-pewter tracking-wide hidden sm:block">
            {resultCount} {resultCount === 1 ? 'piece' : 'pieces'}
          </p>
          <SelectFilter
            id="filter-sort"
            label="Sort by"
            value={sort}
            onChange={setSort}
            options={SORT_OPTIONS}
          />
        </div>
      </div>

      {/* Active filter chips */}
      <div className="flex flex-wrap gap-2 mt-4" aria-label="Active filters">
        {category !== 'all' && (
          <button
            onClick={() => setCategory('all')}
            className="inline-flex items-center gap-2 bg-champagne/10 border border-champagne/30 text-champagne
                       font-body text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 hover:bg-champagne/20 transition-colors"
            aria-label={`Remove ${category} filter`}
          >
            {CATEGORY_OPTIONS.find(o => o.value === category)?.label}
            <span aria-hidden="true">×</span>
          </button>
        )}
        {material !== 'All Materials' && (
          <button
            onClick={() => setMaterial('All Materials')}
            className="inline-flex items-center gap-2 bg-champagne/10 border border-champagne/30 text-champagne
                       font-body text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 hover:bg-champagne/20 transition-colors"
            aria-label={`Remove ${material} filter`}
          >
            {material}
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>
    </div>
  );
}
