import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  BOOKING_GUEST_OPTIONS,
  BOOKING_TIMES,
  ZONES,
} from '../data/loungeData';
import { DatePickerField, formatRussianDayMonth } from './DatePickerField';

export interface BookingDetails {
  zone: string;
  dateLabel: string;
  time: string;
  guests: string;
  phone: string;
}

interface BookingModalProps {
  isOpen: boolean;
  initialZone?: string;
  initialTime?: string;
  onClose: () => void;
}

function getTodayDate(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

export function BookingModal({
  isOpen,
  initialZone,
  initialTime,
  onClose,
}: BookingModalProps) {
  const [zone, setZone] = useState(ZONES[0].bookingName);
  const [visitDate, setVisitDate] = useState<Date>(() => getTodayDate());
  const [time, setTime] = useState('20:30');
  const [guests, setGuests] = useState(BOOKING_GUEST_OPTIONS[0]);
  const [phone, setPhone] = useState('');
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<BookingDetails | null>(null);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);

  const phoneInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (initialZone) setZone(initialZone);
    if (initialTime) {
      setTime(initialTime);
    } else {
      setTime('20:30');
    }
    setVisitDate(getTodayDate());
    setPhoneError(null);
    setConfirmed(null);
    setIsCalendarOpen(false);

    const focusTimer = window.setTimeout(() => {
      phoneInputRef.current?.focus();
    }, 50);

    return () => {
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, initialZone, initialTime]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !isCalendarOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isCalendarOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setPhoneError('Укажите корректный номер телефона (минимум 10 цифр).');
      phoneInputRef.current?.focus();
      return;
    }

    setPhoneError(null);
    const trimmedPhone = phone.trim();
    const details: BookingDetails = {
      zone,
      dateLabel: formatRussianDayMonth(visitDate),
      time,
      guests,
      phone: trimmedPhone,
    };
    setConfirmed(details);
  };

  const handleReset = () => {
    setConfirmed(null);
    window.setTimeout(() => {
      phoneInputRef.current?.focus();
    }, 0);
  };

  return (
    <div
      id="booking-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 bg-scrim/75 flex items-center justify-center p-gutter-md"
    >
      <div className="w-full max-w-lg p-gutter-xl rounded-lg bg-surface-container border border-outline-variant flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <h2
              id="booking-modal-title"
              className="font-headline text-headline-md text-on-surface"
            >
              Бронирование стола
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant mt-gutter-xs">
              Закрепим стол и подтвердим бронь за 5 минут.
            </p>
          </div>
          <button
            id="booking-modal-close"
            type="button"
            aria-label="Закрыть окно"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-surface-container-low text-on-surface border border-outline-variant hover:bg-surface-container-high cursor-pointer shrink-0"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              close
            </span>
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                Зона посадки
              </span>
              <select
                id="booking-zone"
                value={zone}
                onChange={(e) => setZone(e.target.value)}
                className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-body text-body-md"
              >
                {ZONES.map((z) => (
                  <option key={z.id} value={z.bookingName}>
                    {z.bookingName}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                Гости
              </span>
              <select
                id="booking-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-body text-body-md"
              >
                {BOOKING_GUEST_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <DatePickerField
              value={visitDate}
              onChange={(date) => setVisitDate(date)}
              onPopoverOpenChange={setIsCalendarOpen}
            />

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant">
                Время визита
              </span>
              <select
                id="booking-time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-gutter-md py-3 rounded bg-surface-container-lowest text-on-surface border border-outline-variant focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary font-mono text-mono-md tabular-nums"
              >
                {BOOKING_TIMES.map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">
              Телефон
            </span>
            <div className="relative flex items-center">
              <span
                aria-hidden="true"
                className="material-symbols-outlined text-title-md text-outline absolute left-3 pointer-events-none"
              >
                call
              </span>
              <input
                ref={phoneInputRef}
                id="booking-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (phoneError) setPhoneError(null);
                }}
                placeholder="+7 (999) 123-45-67"
                inputMode="tel"
                aria-invalid={Boolean(phoneError)}
                className={`w-full pl-10 pr-gutter-md py-3 rounded bg-surface-container-lowest text-on-surface placeholder:text-outline border focus:outline-none focus:ring-1 font-mono text-mono-md tabular-nums ${
                  phoneError
                    ? 'border-error focus:border-error focus:ring-error'
                    : 'border-outline-variant focus:border-primary focus:ring-primary'
                }`}
              />
            </div>
            {phoneError && (
              <span className="font-body text-body-sm text-error">
                {phoneError}
              </span>
            )}
          </label>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container hover:opacity-90 font-label text-label-lg cursor-pointer transition-opacity duration-state-change"
          >
            Закрепить стол
          </button>
        </form>

        {confirmed && (
          <div
            id="booking-confirmation"
            role="status"
            className="p-gutter-md rounded bg-surface-container-high border border-secondary/50 flex items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-sm">
              <span
                className="material-symbols-outlined text-title-md text-secondary shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <p className="font-body text-body-md text-on-surface">
                Заявка принята: {confirmed.zone}, {confirmed.dateLabel} в{' '}
                {confirmed.time}, {confirmed.guests}. Подтвердим по номеру{' '}
                {confirmed.phone} в течение 5 минут.
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="font-label text-label-sm text-primary hover:underline cursor-pointer shrink-0"
            >
              Изменить
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
