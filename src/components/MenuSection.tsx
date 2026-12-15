import { useState, type KeyboardEvent } from 'react';
import {
  HOOKAH_ITEMS,
  SNACK_ITEMS,
  TEA_BAR_ITEMS,
  TEA_IMAGE_URL,
  type MenuCategory,
  type StrengthFilter,
} from '../data/loungeData';
import { LoungeImage } from './LoungeImage';

const MENU_TABS: { id: MenuCategory; label: string }[] = [
  { id: 'hookah', label: 'Кальяны' },
  { id: 'tea', label: 'Чай и Бар' },
  { id: 'snacks', label: 'Закуски' },
];

const STRENGTH_FILTERS: { id: StrengthFilter; label: string }[] = [
  { id: 'all', label: 'Все миксы' },
  { id: 'light', label: 'Лёгкая' },
  { id: 'medium', label: 'Средняя' },
  { id: 'strong', label: 'Крепкая' },
];

export function MenuSection() {
  const [activeTab, setActiveTab] = useState<MenuCategory>('hookah');
  const [strengthFilter, setStrengthFilter] = useState<StrengthFilter>('all');

  const filteredHookahs =
    strengthFilter === 'all'
      ? HOOKAH_ITEMS
      : HOOKAH_ITEMS.filter((item) => item.strength === strengthFilter);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      const next = MENU_TABS[(index + 1) % MENU_TABS.length];
      setActiveTab(next.id);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      const prev = MENU_TABS[(index - 1 + MENU_TABS.length) % MENU_TABS.length];
      setActiveTab(prev.id);
    }
  };

  return (
    <section id="menu" className="py-16 lg:py-section border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Авторская карта и чайная церемония
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Подбираем крепость и профиль вкуса под ваше настроение: от мягких
              ягодных сочетаний до глубоких сигарных и хвойных блендов.
            </p>
          </div>

          <div className="self-start md:self-auto">
            <div
              role="tablist"
              aria-label="Категории меню"
              className="inline-flex flex-wrap gap-gutter-xs p-1 rounded bg-surface-container-lowest border border-outline-variant"
            >
              {MENU_TABS.map((tab, index) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    id={`tab-${tab.id}`}
                    type="button"
                    aria-selected={isSelected}
                    aria-controls={`panel-${tab.id}`}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                    className={`px-gutter-md py-2 rounded transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-primary-container text-on-primary-container'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                    }`}
                  >
                    <span className="font-label text-label-lg">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Panel 1: Hookahs */}
        {activeTab === 'hookah' && (
          <div
            role="tabpanel"
            id="panel-hookah"
            aria-labelledby="tab-hookah"
            tabIndex={0}
            className="flex flex-col gap-gutter-lg"
          >
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="group"
              aria-label="Фильтр по крепости"
            >
              <span className="font-label text-label-sm text-outline mr-gutter-xs">
                Крепость:
              </span>
              {STRENGTH_FILTERS.map((filter) => {
                const isActive = strengthFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setStrengthFilter(filter.id)}
                    className={`px-3 py-1.5 rounded-full font-label text-label-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-surface-container-high text-on-surface border border-primary'
                        : 'bg-surface-container-low text-on-surface-variant border border-outline-variant hover:text-on-surface'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>

            <div
              id="hookah-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch"
            >
              {filteredHookahs.map((item) => (
                <article
                  key={item.id}
                  className="h-full flex flex-col justify-between p-gutter-lg rounded bg-surface-container-low border border-outline-variant gap-gutter-md"
                >
                  <header className="flex items-start justify-between gap-gutter-md">
                    <div>
                      <h3 className="font-title text-headline-sm text-on-surface">
                        {item.name}
                      </h3>
                      <p className="font-body text-body-sm text-secondary mt-gutter-xs">
                        {item.strengthLabel} • {item.brands}
                      </p>
                    </div>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                      {item.price}
                    </span>
                  </header>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Panel 2: Tea & Bar */}
        {activeTab === 'tea' && (
          <div
            role="tabpanel"
            id="panel-tea"
            aria-labelledby="tab-tea"
            tabIndex={0}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-5 overflow-hidden rounded border border-outline-variant bg-surface-container-low">
              <LoungeImage
                src={TEA_IMAGE_URL}
                alt="Китайский чай улун в тёмной керамической посуде"
                className="w-full h-80 object-cover"
                fallbackLabel="Чайная церемония"
              />
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {TEA_BAR_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="p-gutter-lg rounded bg-surface-container-low border border-outline-variant flex flex-col justify-between gap-gutter-sm"
                >
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <h3 className="font-title text-headline-sm text-on-surface">
                      {item.name}
                    </h3>
                    <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                      {item.price}
                    </span>
                  </header>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Panel 3: Snacks */}
        {activeTab === 'snacks' && (
          <div
            role="tabpanel"
            id="panel-snacks"
            aria-labelledby="tab-snacks"
            tabIndex={0}
            className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg"
          >
            {SNACK_ITEMS.map((item) => (
              <article
                key={item.id}
                className="p-gutter-lg rounded bg-surface-container-low border border-outline-variant flex flex-col justify-between gap-gutter-sm"
              >
                <header className="flex items-start justify-between gap-gutter-sm">
                  <h3 className="font-title text-headline-sm text-on-surface">
                    {item.name}
                  </h3>
                  <span className="font-mono text-mono-md text-on-surface tabular-nums shrink-0">
                    {item.price}
                  </span>
                </header>
                <p className="font-body text-body-md text-on-surface-variant">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
