import { useMemo, useState } from 'react';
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

  return (
    <section id="menu" className="bg-[#FAF7F2] py-24 text-[#191715] lg:py-32">
      <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Header & Search/Dietary Controls */}
        <div className="flex flex-col justify-between gap-8 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#555D45]">
              Seasonal Menu · Autumn / Winter
            </p>
            <h2 className="font-editorial text-balance text-[clamp(2.1rem,3.6vw,3.15rem)] font-normal leading-[1.12] text-[#191715]">
              Crafted for the table.
            </h2>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {/* Search Input */}
            <div className="relative flex items-center border border-[#191715]/18 bg-transparent focus-within:border-[#B0673E] sm:w-64">
              <Search
                className="ml-3.5 h-4 w-4 shrink-0 text-[#635D56]"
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
                placeholder="Search dishes or spice..."
                className="w-full bg-transparent px-3 py-2.5 text-xs text-[#191715] placeholder:text-[#635D56]/75 focus:outline-none"
              />
              {isSearching && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear menu search"
                  className="mr-2 inline-flex h-7 w-7 items-center justify-center text-[#635D56] hover:text-[#191715]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Dietary Filter Control */}
            <div
              role="group"
              aria-label="Filter menu by dietary preference"
              className="inline-flex self-start border border-[#191715]/15 bg-[#F2ECE1]/65 p-1 sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setVegetarianOnly(false)}
                aria-pressed={!vegetarianOnly}
                className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  !vegetarianOnly
                    ? 'bg-[#191715] text-[#FAF7F2]'
                    : 'text-[#635D56] hover:text-[#191715]'
                }`}
              >
                All Dishes
              </button>
              <button
                type="button"
                onClick={() => setVegetarianOnly(true)}
                aria-pressed={vegetarianOnly}
                className={`min-h-[36px] px-3.5 py-1.5 text-xs font-medium tracking-[0.05em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  vegetarianOnly
                    ? 'bg-[#555D45] text-[#FAF7F2]'
                    : 'text-[#635D56] hover:text-[#191715]'
                }`}
              >
                Vegetarian
              </button>
            </div>
          </div>
        </div>

        {/* Category Navigation Tabs (Horizontally scrollable on narrow mobile) */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="-mx-6 flex gap-2 overflow-x-auto border-y border-[#191715]/12 px-6 py-4 sm:mx-0 sm:flex-wrap sm:px-0"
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
                className={`min-h-[42px] px-5 py-2 text-[13px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isSelected
                    ? 'bg-[#191715] text-[#FAF7F2]'
                    : 'bg-transparent text-[#635D56] hover:bg-[#F2ECE1] hover:text-[#191715]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Broadsheet Content */}
        <div
          id={`menu-panel-${selectedCategory.toLowerCase().replace(/\s+/g, '-')}`}
          role="tabpanel"
          className="mt-10"
        >
          <div className="mb-8 flex flex-col justify-between gap-2 border-b border-[#191715]/12 pb-5 sm:flex-row sm:items-baseline">
            <div>
              <h3 className="font-editorial text-3xl font-normal text-[#191715]">
                {isSearching ? `Results for “${searchQuery.trim()}”` : selectedCategory}
              </h3>
              <p className="mt-1.5 text-sm text-[#635D56]">
                {isSearching
                  ? 'Showing matching courses across the seasonal menu.'
                  : CATEGORY_PREAMBLES[selectedCategory]}
              </p>
            </div>
            <span className="text-xs tabular-nums tracking-[0.06em] text-[#635D56] shrink-0">
              {filteredItems.length} {filteredItems.length === 1 ? 'selection' : 'selections'}
            </span>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-16 gap-y-2 md:grid-cols-2">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border-b border-[#191715]/10 py-6"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-6">
                      <h4 className="font-editorial text-2xl font-normal text-[#191715]">
                        {item.name}
                      </h4>
                      <span className="font-editorial text-xl tabular-nums text-[#191715] shrink-0">
                        ₹{item.priceInr.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-[#635D56]">
                      {item.description}
                    </p>
                  </div>
                  <p className="mt-3 text-xs tracking-[0.06em] text-[#555D45]">
                    {isSearching ? `${item.category} · ${item.notes}` : item.notes}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <div className="border border-[#191715]/12 bg-[#F2ECE1]/50 px-6 py-12 text-center">
              <p className="font-editorial text-2xl text-[#191715]">
                No dishes match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setVegetarianOnly(false);
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex min-h-[42px] items-center justify-center border border-[#191715]/25 px-5 py-2 text-xs font-medium tracking-[0.06em] text-[#191715] transition-colors hover:bg-[#191715] hover:text-[#FAF7F2]"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Menu Footnote */}
          <p className="mt-10 text-xs leading-relaxed tracking-[0.04em] text-[#635D56]">
            Prices in Indian Rupees (INR), exclusive of applicable taxes. Vegan, Jain, and
            gluten-sensitive preparations available with advance notice (sample portfolio menu).
          </p>
        </div>
      </div>
    </section>
  );
}
