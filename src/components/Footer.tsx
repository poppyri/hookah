interface FooterProps {
  onOpenBooking: (zone?: string) => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer
      id="contacts"
      className="bg-surface-container-lowest py-12 border-t border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col md:flex-row justify-between gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm max-w-sm">
          <span className="font-display text-headline-md text-on-surface">
            ПЕПЕЛ
          </span>
          <p className="font-body text-body-sm text-on-surface-variant text-balance">
            Москва, ул. Большая Никитская, 24/1, цокольный этаж. Вход со двора.
          </p>
          <span className="font-label text-label-sm text-outline pt-gutter-xs">
            Строго 18+ • При себе иметь оригинал паспорта
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-outline">
              График работы
            </span>
            <span className="font-mono text-mono-md text-on-surface tabular-nums">
              Пн–Вс: 16:00 – 03:00
            </span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-outline">
              Бронь по телефону
            </span>
            <a
              href="tel:+74957421890"
              className="font-mono text-mono-md text-on-surface hover:text-primary tabular-nums transition-colors duration-state-change whitespace-nowrap"
            >
              +7 (495) 742-18-90
            </a>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-outline">Связь</span>
            <div className="flex items-center gap-gutter-md">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors duration-state-change"
              >
                Telegram
              </button>
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface cursor-pointer transition-colors duration-state-change"
              >
                ВКонтакте
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
