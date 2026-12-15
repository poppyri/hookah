import { useEffect, useRef, useState } from 'react';

interface FloatingHeaderProps {
  onOpenBooking: (zone?: string) => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'Меню и карта' },
  { href: '#zones', label: 'Залы' },
  { href: '#promos', label: 'Акции' },
  { href: '#faq', label: 'Вопросы и ответы' },
  { href: '#location', label: 'Как добраться' },
];

export function FloatingHeader({ onOpenBooking }: FloatingHeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-gutter-md lg:px-page-margin pointer-events-none">
      <div
        ref={containerRef}
        className="max-w-7xl mx-auto relative pointer-events-auto"
      >
        <div className="px-gutter-lg py-3 rounded-lg bg-surface-container-lowest/90 backdrop-blur-md border border-outline-variant flex items-center justify-between gap-gutter-md">
          <a
            href="#top"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-gutter-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded whitespace-nowrap shrink-0"
          >
            <span
              className="w-2.5 h-2.5 rounded-full bg-primary-container"
              aria-hidden="true"
            />
            <span className="font-display text-headline-md text-on-surface tracking-wide">
              ПЕПЕЛ
            </span>
          </a>

          <button
            id="menu-toggle"
            type="button"
            aria-label={isOpen ? 'Закрыть меню навигации' : 'Открыть меню навигации'}
            aria-expanded={isOpen}
            aria-controls="island-nav"
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container-high focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              {isOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>

        {isOpen && (
          <nav
            id="island-nav"
            aria-label="Основная навигация"
            className="mt-gutter-sm ml-auto w-full sm:w-72 p-gutter-md rounded-lg bg-surface-container-lowest/95 backdrop-blur-md border border-outline-variant flex flex-col gap-gutter-xs"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-gutter-md py-2 rounded font-label text-label-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors duration-state-change whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenBooking();
              }}
              className="mt-gutter-xs w-full inline-flex items-center justify-center px-gutter-md py-2.5 rounded bg-primary-container text-on-primary-container hover:opacity-90 font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap"
            >
              Забронировать стол
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
