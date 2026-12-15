import { useEffect, useState } from 'react';
import { METRO_STATIONS } from '../data/loungeData';

const FULL_ADDRESS = 'Москва, ул. Большая Никитская, 24/1';

export function LocationSection() {
  const [copied, setCopied] = useState(false);
  const [selectedStationId, setSelectedStationId] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(FULL_ADDRESS);
      }
      setCopied(true);
    } catch {
      setCopied(true);
    }
  };

  const selectedStation = METRO_STATIONS.find(
    (station) => station.id === selectedStationId
  );

  return (
    <section
      id="location"
      className="py-16 lg:py-section border-b border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        <div className="lg:col-span-5 p-gutter-xl rounded bg-surface-container-low border border-outline-variant flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm text-secondary">
              Локация на Яндекс Картах
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface text-balance">
              Большая Никитская, 24/1
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Цокольный этаж во внутреннем дворе за чугунными воротами. Рядом
              есть городская парковка.
            </p>

            <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-variant">
              {METRO_STATIONS.map((station) => {
                const isActive = selectedStationId === station.id;
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() =>
                      setSelectedStationId(isActive ? null : station.id)
                    }
                    className={`flex items-center justify-between px-2 py-1.5 -mx-2 rounded font-body text-body-sm transition-colors duration-state-change cursor-pointer ${
                      isActive
                        ? 'bg-surface-container-high text-on-surface'
                        : 'hover:bg-surface-container text-on-surface'
                    }`}
                  >
                    <span className="flex items-center gap-gutter-sm">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: station.color }}
                        aria-hidden="true"
                      />
                      <span>{station.name}</span>
                    </span>
                    <span className="font-mono text-mono-md text-on-surface-variant tabular-nums">
                      {station.walkTime}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-gutter-md pt-gutter-sm">
            <a
              href="https://yandex.ru/maps/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D0%91%D0%BE%D0%BB%D1%8C%D1%88%D0%B0%D1%8F%20%D0%9D%D0%B8%D0%BA%D0%B8%D1%82%D1%81%D0%BA%D0%B0%D1%8F%2C%2024%2F1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container hover:opacity-90 font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                directions
              </span>
              <span>Построить маршрут</span>
            </a>
            <button
              id="copy-address"
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:bg-surface-container-highest font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              {copied ? 'Адрес скопирован' : 'Скопировать адрес'}
            </button>
          </div>
        </div>

        {/* Dark Yandex Maps Interactive Widget */}
        <div className="lg:col-span-7 relative min-h-96 rounded overflow-hidden border border-outline-variant bg-surface-container-lowest">
          <svg
            viewBox="0 0 800 460"
            className="w-full h-full object-cover"
            role="img"
            aria-label="Схема проезда к кальянной ПЕПЕЛ на Яндекс Картах"
          >
            <rect width="800" height="460" fill="#110D0D" />
            {/* City blocks */}
            <rect x="40" y="40" width="190" height="120" rx="4" fill="#1F1A1A" />
            <rect x="270" y="30" width="210" height="130" rx="4" fill="#1F1A1A" />
            <rect x="520" y="40" width="240" height="120" rx="4" fill="#1F1A1A" />
            <rect x="40" y="200" width="180" height="210" rx="4" fill="#1F1A1A" />
            <rect
              x="270"
              y="200"
              width="220"
              height="110"
              rx="4"
              fill="#231E1E"
              stroke="#4A4455"
              strokeWidth="1"
            />
            <rect x="530" y="200" width="230" height="210" rx="4" fill="#1F1A1A" />
            <rect x="270" y="340" width="220" height="80" rx="4" fill="#1F1A1A" />

            {/* Streets */}
            <path d="M0 180 L800 180" stroke="#2E2929" strokeWidth="18" />
            <path d="M250 0 L250 460" stroke="#2E2929" strokeWidth="14" />
            <path d="M505 0 L505 460" stroke="#2E2929" strokeWidth="12" />
            <path d="M0 325 L505 325" stroke="#2E2929" strokeWidth="10" />

            {/* Optional walking route line when a metro station is selected */}
            {selectedStation && (
              <path
                d={`M ${selectedStation.cx} ${selectedStation.cy} L ${selectedStation.cx} 180 L 385 180 L 385 245`}
                fill="none"
                stroke={selectedStation.color}
                strokeWidth="3"
                strokeDasharray="6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Street Labels */}
            <text
              x="80"
              y="185"
              fill="#958DA1"
              fontFamily="Rubik, sans-serif"
              fontSize="13"
              fontWeight="700"
            >
              ул. Большая Никитская
            </text>
            <text
              x="545"
              y="185"
              fill="#958DA1"
              fontFamily="Rubik, sans-serif"
              fontSize="12"
            >
              Газетный пер.
            </text>
            <text
              x="260"
              y="85"
              fill="#958DA1"
              fontFamily="Rubik, sans-serif"
              fontSize="12"
              transform="rotate(-90 260 85)"
            >
              Тверской б-р
            </text>

            {/* Metro markers */}
            <g
              className="cursor-pointer"
              onClick={() =>
                setSelectedStationId(
                  selectedStationId === 'okhotny-ryad' ? null : 'okhotny-ryad'
                )
              }
            >
              <circle cx="670" cy="110" r="8" fill="#7C3AED" />
              <text
                x="686"
                y="114"
                fill="#EAE0E0"
                fontFamily="Rubik, sans-serif"
                fontSize="12"
                fontWeight="700"
              >
                М Охотный Ряд
              </text>
            </g>

            <g
              className="cursor-pointer"
              onClick={() =>
                setSelectedStationId(
                  selectedStationId === 'arbatskaya' ? null : 'arbatskaya'
                )
              }
            >
              <circle cx="110" cy="370" r="8" fill="#FFB95F" />
              <text
                x="126"
                y="374"
                fill="#EAE0E0"
                fontFamily="Rubik, sans-serif"
                fontSize="12"
                fontWeight="700"
              >
                М Арбатская
              </text>
            </g>

            <g
              className="cursor-pointer"
              onClick={() =>
                setSelectedStationId(
                  selectedStationId === 'tverskaya' ? null : 'tverskaya'
                )
              }
            >
              <circle cx="385" cy="60" r="8" fill="#74D8BD" />
              <text
                x="401"
                y="64"
                fill="#EAE0E0"
                fontFamily="Rubik, sans-serif"
                fontSize="12"
                fontWeight="700"
              >
                М Тверская
              </text>
            </g>

            {/* Lounge Pin */}
            <circle cx="385" cy="245" r="28" fill="#7C3AED" fillOpacity="0.22" />
            <circle
              cx="385"
              cy="245"
              r="10"
              fill="#7C3AED"
              stroke="#EDE0FF"
              strokeWidth="2.5"
            />
          </svg>

          {/* Yandex Maps UI Overlay */}
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded bg-surface-container/95 border border-outline-variant flex items-center gap-gutter-sm">
            <span
              className="w-2 h-2 rounded-full bg-primary-container"
              aria-hidden="true"
            />
            <span className="font-label text-label-sm text-on-surface">
              Яндекс Карты
              {selectedStation ? ` · ${selectedStation.walkTime}` : ''}
            </span>
          </div>

          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 p-gutter-md rounded bg-surface-container-low/95 border border-outline-variant flex items-center justify-between gap-gutter-md">
            <div>
              <p className="font-title text-title-md text-on-surface">
                Кальянная ПЕПЕЛ
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Большая Никитская, 24/1 • Вход со двора
              </p>
            </div>
            <span className="font-mono text-mono-md text-secondary tabular-nums shrink-0">
              16:00–03:00
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
