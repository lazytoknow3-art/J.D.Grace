import { useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { useProductStore } from '@/store';
import { productCategories } from '@/data/seedData';
import { cn } from '@/utils';

const stockOptions = [
  { label: 'All', value: '' },
  { label: 'In Stock', value: 'in_stock' },
  { label: 'Sold Out', value: 'sold_out' },
];

export default function ProductFilters() {
  const filters = useProductStore((s) => s.filters);
  const setFilters = useProductStore((s) => s.setFilters);
  const categories = useProductStore((s) => s.categories);

  // Use fetched categories if available, else fallback to seed
  const categoryList = categories?.length > 0 ? categories : productCategories;

  const handleSearch = useCallback(
    (e) => {
      setFilters({ search: e.target.value });
    },
    [setFilters]
  );

  const clearSearch = useCallback(() => {
    setFilters({ search: '' });
  }, [setFilters]);

  const handleCategory = useCallback(
    (category) => {
      setFilters({ category: filters.category === category ? '' : category });
    },
    [setFilters, filters.category]
  );

  const handleStock = useCallback(
    (value) => {
      setFilters({ stockStatus: value });
    },
    [setFilters]
  );

  return (
    <div className="space-y-5 mb-8">
      {/* Search input */}
      <div className="relative max-w-md">
        <Search
          size={18}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-steel-400 pointer-events-none"
          aria-hidden="true"
        />
        <input
          type="text"
          value={filters.search}
          onChange={handleSearch}
          placeholder="Search products..."
          aria-label="Search products"
          className="input-field pl-10 pr-10"
        />
        {filters.search && (
          <button
            onClick={clearSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-steel-400 hover:text-navy-500 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Category pills */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-steel-500 uppercase tracking-wide">
          Category
        </span>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-1 px-1">
          <button
            onClick={() => setFilters({ category: '' })}
            className={cn(
              'shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 min-h-[44px]',
              !filters.category
                ? 'bg-aqua-500 text-white shadow-md shadow-aqua-500/25'
                : 'bg-steel-50 text-steel-600 hover:bg-steel-100'
            )}
            aria-pressed={!filters.category}
            aria-label="Show all categories"
          >
            All
          </button>
          {categoryList.map((cat) => {
            const catName = typeof cat === 'string' ? cat : cat.name;
            return (
              <button
                key={catName}
                onClick={() => handleCategory(catName)}
                className={cn(
                  'shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap min-h-[44px]',
                  filters.category === catName
                    ? 'bg-aqua-500 text-white shadow-md shadow-aqua-500/25'
                    : 'bg-steel-50 text-steel-600 hover:bg-steel-100'
                )}
                aria-pressed={filters.category === catName}
                aria-label={`Filter by ${catName}`}
              >
                {catName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stock filter */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-steel-500 uppercase tracking-wide">
          Availability
        </span>
        <div className="flex gap-2">
          {stockOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => handleStock(opt.value)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 min-h-[44px]',
                filters.stockStatus === opt.value
                  ? 'bg-navy-500 text-white shadow-md shadow-navy-500/25'
                  : 'bg-steel-50 text-steel-600 hover:bg-steel-100'
              )}
              aria-pressed={filters.stockStatus === opt.value}
              aria-label={`Filter by ${opt.label}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
