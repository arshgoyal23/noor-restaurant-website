import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import {
  CATEGORY_PREAMBLES,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
} from '../data/restaurantData';

interface InteractiveMenuProps {
  selectedCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
}

export function InteractiveMenu({
  selectedCategory,
  onSelectCategory,
}: InteractiveMenuProps) {
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesDietary = !vegetarianOnly || item.isVegetarian;
      if (!matchesDietary) return false;

      if (isSearching) {
        return (
          item.name.toLowerCase().includes(trimmedQuery) ||
          item.description.toLowerCase().includes(trimmedQuery) ||
          item.notes.toLowerCase().includes(trimmedQuery) ||
          item.category.toLowerCase().includes(trimmedQuery)
        );
      }
      return item.category === selectedCategory;
    });
  }, [selectedCategory, vegetarianOnly, isSearching, trimmedQuery]);

  const panelKey = `${isSearching ? 'search' : selectedCategory}-${vegetarianOnly ? 'veg' : 'all'}`;

  return (
    <section id="menu" className="scroll-mt-20 bg-[#F8F3EC] py-20 text-[#332E2B] lg:py-32">
      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {/* Header & Controls */}
        <div className="flex flex-col justify-between gap-8 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-[11px] font-medium tracking-[0.18em] uppercase text-[#C17A60]">
              Daytime Café &amp; Evening Kitchen
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.5rem,5vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.03em] text-[#332E2B]">
              The <span className="italic text-[#344B3C]">Menu.</span>
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {/* Search Input */}
            <div className="relative flex items-center border-b border-[#344B3C]/30 bg-transparent focus-within:border-[#C17A60] sm:w-64">
              <Search
                className="h-4 w-4 shrink-0 text-[#665E59]"
                aria-hidden="true"
              />
              <label htmlFor="menu-search" className="sr-only">
                Search menu dishes or ingredients
              </label>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search dish or ingredient..."
                className="w-full bg-transparent px-3 py-2.5 text-xs text-[#332E2B] placeholder:text-[#665E59]/80 focus:outline-none"
              />
              {isSearching && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear menu search"
                  className="inline-flex h-7 w-7 items-center justify-center text-[#665E59] hover:text-[#332E2B]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Dietary Filter Control */}
            <div
              role="group"
              aria-label="Filter menu by dietary preference"
              className="inline-flex self-start border border-[#344B3C]/22 bg-[#A8B5A0]/18 p-0.5 sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setVegetarianOnly(false)}
                aria-pressed={!vegetarianOnly}
                className={`min-h-[36px] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  !vegetarianOnly
                    ? 'bg-[#344B3C] text-[#F8F3EC]'
                    : 'text-[#665E59] hover:text-[#332E2B]'
                }`}
              >
                All
              </button>
              <button
                type="button"
                onClick={() => setVegetarianOnly(true)}
                aria-pressed={vegetarianOnly}
                className={`min-h-[36px] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  vegetarianOnly
                    ? 'bg-[#A8B5A0] text-[#332E2B]'
                    : 'text-[#665E59] hover:text-[#332E2B]'
                }`}
              >
                Vegetarian
              </button>
            </div>
          </div>
        </div>

        {/* Category Navigation Rail */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="-mx-6 flex gap-6 overflow-x-auto border-y border-[#344B3C]/18 px-6 sm:mx-0 sm:flex-wrap sm:gap-10 sm:px-0"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = !isSearching && category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`menu-panel-${category.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => {
                  setSearchQuery('');
                  onSelectCategory(category);
                }}
                className={`relative flex min-h-[50px] items-center py-3 text-xs font-medium tracking-[0.1em] uppercase whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isSelected
                    ? 'text-[#344B3C]'
                    : 'text-[#665E59] hover:text-[#332E2B]'
                }`}
              >
                <span>{category}</span>
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#C17A60]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Menu Ledger */}
        <div
          id={`menu-panel-${selectedCategory.toLowerCase().replace(/\s+/g, '-')}`}
          role="tabpanel"
          className="mt-12"
        >
          <div className="mb-8 flex flex-col justify-between gap-2 border-b border-[#344B3C]/16 pb-5 sm:flex-row sm:items-baseline">
            <div>
              <h3 className="font-editorial text-3xl font-normal text-[#332E2B] lg:text-4xl">
                {isSearching ? `Results for “${searchQuery.trim()}”` : selectedCategory}
              </h3>
              <p className="mt-1.5 text-sm text-[#665E59]">
                {isSearching
                  ? 'Showing matching dishes and drinks across our seasonal menu.'
                  : CATEGORY_PREAMBLES[selectedCategory]}
              </p>
            </div>
            <span className="text-[11px] tabular-nums tracking-[0.1em] uppercase text-[#665E59] shrink-0">
              {filteredItems.length} {filteredItems.length === 1 ? 'Selection' : 'Selections'}
            </span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={panelKey}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {filteredItems.length > 0 ? (
                <div className="grid grid-cols-1 gap-x-16 gap-y-2 md:grid-cols-2">
                  {filteredItems.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between border-b border-[#344B3C]/12 py-6"
                    >
                      <div>
                        <div className="flex items-baseline justify-between gap-6">
                          <h4 className="font-editorial text-2xl font-normal text-[#332E2B]">
                            {item.name}
                          </h4>
                          <span className="font-editorial text-xl tabular-nums text-[#344B3C] shrink-0">
                            ₹{item.priceInr.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <p className="mt-2.5 text-[14px] leading-relaxed text-[#665E59]">
                          {item.description}
                        </p>
                      </div>
                      <p className="mt-3 text-[11px] tracking-[0.08em] uppercase text-[#C17A60]">
                        {isSearching ? `${item.category} · ${item.notes}` : item.notes}
                      </p>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="border border-[#344B3C]/16 bg-[#D5AAA5]/18 px-6 py-12 text-center">
                  <p className="font-editorial text-2xl text-[#332E2B]">
                    No dishes match your current filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setVegetarianOnly(false);
                      setSearchQuery('');
                    }}
                    className="mt-4 inline-flex min-h-[42px] items-center justify-center border border-[#344B3C] px-5 py-2 text-xs font-medium tracking-[0.08em] uppercase text-[#344B3C] transition-colors hover:bg-[#344B3C] hover:text-[#F8F3EC]"
                  >
                    Reset Filters
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <p className="mt-10 text-[11px] leading-relaxed tracking-[0.06em] uppercase text-[#665E59]">
            Prices in Indian Rupees (INR), exclusive of applicable taxes · Vegan and Jain preparations available upon request
          </p>
        </div>
      </div>
    </section>
  );
}
