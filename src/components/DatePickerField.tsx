import { useEffect, useRef, useState } from 'react';

interface DatePickerFieldProps {
  value: Date;
  onChange: (date: Date) => void;
  onPopoverOpenChange?: (isOpen: boolean) => void;
}

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

const MONTHS_NOMINATIVE = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];

function stripTime(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function formatRussianDayMonth(date: Date): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
  }).format(date);
}

export function DatePickerField({
  value,
  onChange,
  onPopoverOpenChange,
}: DatePickerFieldProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [viewMonth, setViewMonth] = useState<Date>(
    () => new Date(value.getFullYear(), value.getMonth(), 1)
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const today = stripTime(new Date());

  const setOpenState = (next: boolean) => {
    setIsOpen(next);
    onPopoverOpenChange?.(next);
  };

  useEffect(() => {
    setViewMonth(new Date(value.getFullYear(), value.getMonth(), 1));
  }, [value]);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpenState(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setOpenState(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown, true);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [isOpen]);

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDayOfMonth = new Date(year, month, 1);
  // Convert Sunday=0..Saturday=6 to Monday=0..Sunday=6
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const canGoPrev =
    year > today.getFullYear() ||
    (year === today.getFullYear() && month > today.getMonth());

  const calendarCells: (Date | null)[] = [];
  for (let i = 0; i < startOffset; i += 1) {
    calendarCells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    calendarCells.push(new Date(year, month, day));
  }

  return (
    <div ref={containerRef} className="relative flex flex-col gap-gutter-xs">
      <span className="font-label text-label-sm text-on-surface-variant">
        Дата визита
      </span>
      <button
        id="booking-date-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setOpenState(!isOpen)}
        className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest text-on-surface border border-outline-variant hover:border-primary/70 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary flex items-center justify-between gap-gutter-sm font-body text-body-md cursor-pointer transition-colors duration-state-change"
      >
        <span className="flex items-center gap-gutter-sm truncate">
          <span
            className="material-symbols-outlined text-title-md text-outline shrink-0"
            aria-hidden="true"
          >
            calendar_month
          </span>
          <span className="truncate tabular-nums">
            {formatRussianDayMonth(value)}
          </span>
        </span>
        <span
          className={`material-symbols-outlined text-title-md text-outline shrink-0 transition-transform duration-state-change ${
            isOpen ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Выбор даты визита"
          className="absolute left-0 top-full mt-gutter-xs z-20 w-72 p-gutter-md rounded-lg bg-surface-container-lowest border border-outline-variant shadow-2xl flex flex-col gap-gutter-sm"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <button
              type="button"
              disabled={!canGoPrev}
              aria-label="Предыдущий месяц"
              onClick={() => setViewMonth(new Date(year, month - 1, 1))}
              className={`inline-flex items-center justify-center w-8 h-8 rounded border border-outline-variant transition-colors duration-state-change ${
                canGoPrev
                  ? 'bg-surface-container-low text-on-surface hover:bg-surface-container-high cursor-pointer'
                  : 'bg-surface-container-lowest text-outline/40 cursor-not-allowed'
              }`}
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                chevron_left
              </span>
            </button>

            <span className="font-title text-label-lg text-on-surface tabular-nums">
              {MONTHS_NOMINATIVE[month]} {year}
            </span>

            <button
              type="button"
              aria-label="Следующий месяц"
              onClick={() => setViewMonth(new Date(year, month + 1, 1))}
              className="inline-flex items-center justify-center w-8 h-8 rounded bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container-high cursor-pointer transition-colors duration-state-change"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((dayName) => (
              <span
                key={dayName}
                className="py-1 font-label text-label-sm text-outline"
              >
                {dayName}
              </span>
            ))}

            {calendarCells.map((cellDate, idx) => {
              if (!cellDate) {
                return <span key={`empty-${idx}`} aria-hidden="true" />;
              }

              const isPast = cellDate < today;
              const isSelected = isSameDay(cellDate, value);
              const isToday = isSameDay(cellDate, today);

              return (
                <button
                  key={cellDate.toISOString()}
                  type="button"
                  disabled={isPast}
                  aria-label={formatRussianDayMonth(cellDate)}
                  aria-pressed={isSelected}
                  onClick={() => {
                    onChange(cellDate);
                    setOpenState(false);
                  }}
                  className={`h-8 rounded font-mono text-body-sm tabular-nums transition-colors duration-state-change ${
                    isPast
                      ? 'text-outline/30 cursor-not-allowed'
                      : isSelected
                        ? 'bg-primary-container text-on-primary-container font-semibold cursor-pointer'
                        : isToday
                          ? 'bg-surface-container-high text-secondary border border-secondary/50 hover:border-primary cursor-pointer'
                          : 'text-on-surface hover:bg-surface-container-high cursor-pointer'
                  }`}
                >
                  {cellDate.getDate()}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
