import { useState } from 'react';
import { FAQ_ITEMS } from '../data/loungeData';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    'advance-booking': true,
  });

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="faq"
      className="py-16 lg:py-section bg-surface-container-lowest border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
            Частые вопросы
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Короткие ответы о бронировании, правилах посещения и выборе табака.
          </p>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-gutter-md">
          {FAQ_ITEMS.map((item) => {
            const isExpanded = Boolean(openIds[item.id]);
            return (
              <div
                key={item.id}
                className="rounded bg-surface-container-low border border-outline-variant"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={`faq-answer-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full p-gutter-lg flex items-center justify-between gap-gutter-md text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded"
                >
                  <span className="font-title text-title-md text-on-surface">
                    {item.question}
                  </span>
                  <span
                    className={`material-symbols-outlined text-title-md shrink-0 transition-transform duration-state-change ${
                      isExpanded
                        ? 'text-secondary rotate-180'
                        : 'text-outline'
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {isExpanded && (
                  <div
                    id={`faq-answer-${item.id}`}
                    className="px-gutter-lg pb-gutter-lg"
                  >
                    <p className="font-body text-body-md text-on-surface-variant">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
