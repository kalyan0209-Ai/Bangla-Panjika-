import { ArrowUpRight, X } from 'lucide-react';
import { toBengaliDigits, type PanjikaDetails } from '../utils/panjika';
import {
  DEFAULT_LOCATION,
  formatCoordsBengali,
  type PanjikaLocation,
} from '../utils/locations';
import { MoonOrb, SunriseSvg, SunsetSvg, YogaIndicatorSvg } from './CelestialVisuals';
import { MoonPhaseIcon } from './ZodiacGlyph';

interface PanjikaPanelProps {
  details: PanjikaDetails;
  isToday: boolean;
  location?: PanjikaLocation;
  onOpenRashifalForDate: (dateKey: string) => void;
  onClose?: () => void;
  isSheet?: boolean;
}

export function PanjikaPanel({
  details,
  isToday,
  location = DEFAULT_LOCATION,
  onOpenRashifalForDate,
  onClose,
  isSheet = false,
}: PanjikaPanelProps) {
  const {
    dateKey,
    englishDate,
    weekdayName,
    bengali,
    sun,
    paksha,
    tithiName,
    specialTithi,
    tithiProgressPercent,
    nakshatra,
    yoga,
    karana,
    brahmaMuhurta,
    abhijitMuhurta,
    abhijitNote,
    rahuKal,
    amritYoga,
    mahendraYoga,
    moonPhaseRatio,
    events,
  } = details;

  const illuminationPct = Math.round(((1 - Math.cos(moonPhaseRatio * 2 * Math.PI)) / 2) * 100);

  const specialText =
    specialTithi === 'purnima'
      ? 'পূর্ণিমা তিথি'
      : specialTithi === 'amavasya'
        ? 'অমাবস্যা তিথি'
        : specialTithi === 'ekadashi'
          ? 'একাদশী ব্রত'
          : null;

  return (
    <article
      key={dateKey}
      className={`bg-surface animate-fade-soft overflow-hidden ${
        isSheet ? 'w-full' : 'border border-hairline rounded-xl shadow-[0_10px_30px_-16px_rgba(30,41,93,0.22)]'
      }`}
    >
      {/* Rich Twilight-to-Crimson Celestial Header with orbiting Moon & twinkling stars */}
      <div className="px-5 py-4 bg-gradient-to-br from-[#7f1d1d] via-[#4c1d4b] to-[#1e295d] text-white flex items-start justify-between gap-3 relative overflow-hidden">
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 320 110"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <circle cx="48" cy="22" r="1.2" fill="#fef3c7" className="animate-star-twinkle" />
          <circle cx="132" cy="18" r="1" fill="#e0e7ff" className="animate-star-twinkle-delay" />
          <circle cx="204" cy="30" r="1.3" fill="#fde68a" className="animate-star-twinkle" />
          <circle cx="276" cy="16" r="1.1" fill="#ffffff" className="animate-star-twinkle-delay" />
        </svg>

        <div className="relative z-10">
          <p className="text-[11px] font-medium text-amber-200/95">
            {isToday ? 'আজকের পঞ্জিকা' : 'পঞ্জিকার বিবরণ'} · {location.name} ({location.tzLabel})
          </p>
          <h3 className="bn-num text-2xl sm:text-[28px] font-extrabold text-white mt-1 leading-tight">
            {bengali.formatted}
          </h3>
          <p className="text-xs sm:text-sm text-indigo-100 mt-1 flex flex-wrap items-center gap-x-2">
            <span className="font-semibold text-white">{weekdayName}</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span className="font-serif-en text-xs sm:text-sm text-amber-100">{englishDate}</span>
            <span aria-hidden="true" className="text-white/40">·</span>
            <span>{bengali.season}</span>
          </p>
        </div>

        <div className="relative z-10 flex items-center gap-1 shrink-0">
          <MoonOrb phaseRatio={moonPhaseRatio} size={56} withOrbit />
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="পঞ্জিকা বন্ধ করুন"
              className="min-w-[38px] min-h-[38px] flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer shrink-0 -mr-2"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Events & Festivals for selected date */}
        {events.length > 0 && (
          <div className="p-3 bg-gradient-to-r from-sindur-soft to-amber-50 border border-amber-200/70 space-y-1.5">
            <p className="text-[11px] font-semibold text-brass">এই দিনের উৎসব ও বিশেষ দিন</p>
            {events.map((ev) => (
              <div
                key={`${ev.date}-${ev.displayName}`}
                className="flex items-baseline justify-between gap-3 text-sm"
              >
                <span
                  className={
                    ev.type === 'observance'
                      ? 'font-bold text-indigo-day'
                      : 'font-bold text-sindur'
                  }
                >
                  {ev.displayName}
                </span>
                <span className="text-xs font-medium text-ink-muted shrink-0">
                  {ev.type === 'holiday'
                    ? 'ছুটি'
                    : ev.type === 'festival'
                      ? 'উৎসব'
                      : 'বিশেষ দিন'}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Animated Sunrise & Sunset Cards */}
        <div className="grid grid-cols-2 gap-3 pb-4 border-b border-hairline">
          <div className="p-3 rounded-lg bg-gradient-to-br from-amber-50 to-orange-50/60 border border-amber-200/70">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-brass">সূর্যোদয়</span>
              <SunriseSvg size={32} />
            </div>
            <p className="text-base font-bold text-ink mt-1 bn-num">
              {sun.sunriseText}
            </p>
            <p className="text-[11px] font-medium text-ink-muted mt-0.5 bn-num">
              দিনমান · {sun.dayLengthText}
            </p>
          </div>

          <div className="p-3 rounded-lg bg-gradient-to-br from-indigo-soft/90 to-rose-50/50 border border-indigo-200/70">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-indigo-deep">সূর্যাস্ত</span>
              <SunsetSvg size={32} />
            </div>
            <p className="text-base font-bold text-ink mt-1 bn-num">
              {sun.sunsetText}
            </p>
            <p className="text-[11px] font-medium text-ink-muted mt-0.5 bn-num">
              রাত্রি · {sun.nightLengthText}
            </p>
          </div>
        </div>

        {/* Tithi, Paksha, Nakshatra, Yoga, Karana */}
        <dl className="divide-y divide-hairline border-b border-hairline text-sm">
          <div className="py-2.5">
            <div className="flex items-baseline justify-between gap-4">
              <dt className="text-ink-muted font-semibold shrink-0">তিথি ও পক্ষ</dt>
              <dd className="text-right font-bold text-indigo-deep">
                <span className="inline-flex items-center gap-1.5 justify-end flex-wrap">
                  {specialTithi && (
                    <MoonPhaseIcon phase={specialTithi} className="w-3.5 h-3.5" />
                  )}
                  <span>{tithiName}</span>
                  <span className="font-medium text-ink-muted">({paksha})</span>
                </span>
                {specialText && (
                  <span className="block text-xs font-semibold text-brass mt-0.5">
                    বিশেষ তিথি · {specialText} · আলো {toBengaliDigits(illuminationPct)}%
                  </span>
                )}
              </dd>
            </div>
            {/* Animated shimmering Tithi progress track */}
            <div className="mt-2 h-2 w-full bg-indigo-soft overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-indigo-day via-purple-600 to-amber-500 transition-all duration-500 relative overflow-hidden"
                style={{ width: `${Math.max(8, tithiProgressPercent)}%` }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/55 to-transparent animate-shimmer-slide"
                />
              </div>
            </div>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-ink-muted font-semibold shrink-0">নক্ষত্র</dt>
            <dd className="font-bold text-ink">{nakshatra}</dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-ink-muted font-semibold shrink-0">যোগ</dt>
            <dd className="font-bold text-ink">{yoga}</dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-ink-muted font-semibold shrink-0">করণ</dt>
            <dd className="font-bold text-ink">{karana}</dd>
          </div>
        </dl>

        {/* Auspicious & Inauspicious Windows with Animated Yoga SVGs */}
        <div>
          <p className="text-xs font-bold text-ink mb-2">শুভ ও অশুভ সময়</p>
          <dl className="divide-y divide-hairline text-sm">
            <div className="py-2 flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-emerald-ausp shrink-0 font-semibold">
                <YogaIndicatorSvg kind="brahma" size={20} />
                ব্রাহ্ম মুহূর্ত
              </dt>
              <dd className="text-right font-bold text-ink tabular-nums">
                {brahmaMuhurta}
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-emerald-ausp shrink-0 font-semibold">
                <YogaIndicatorSvg kind="abhijit" size={20} />
                অভিজিৎ মুহূর্ত
              </dt>
              <dd className="text-right font-bold text-ink tabular-nums">
                {abhijitMuhurta}
                {abhijitNote && (
                  <span className="block text-[11px] font-medium text-ink-faint">
                    {abhijitNote}
                  </span>
                )}
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-brass shrink-0 font-semibold">
                <YogaIndicatorSvg kind="amrit" size={20} />
                অমৃতযোগ
              </dt>
              <dd className="text-right font-bold text-brass tabular-nums">
                {amritYoga}
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-indigo-day shrink-0 font-semibold">
                <YogaIndicatorSvg kind="mahendra" size={20} />
                মাহেন্দ্রযোগ
              </dt>
              <dd className="text-right font-bold text-ink tabular-nums">
                {mahendraYoga}
              </dd>
            </div>
            <div className="py-2 flex items-center justify-between gap-3">
              <dt className="flex items-center gap-2 text-sindur shrink-0 font-bold">
                <YogaIndicatorSvg kind="rahu" size={20} />
                রাহু কাল (অশুভ)
              </dt>
              <dd className="text-right font-bold text-sindur tabular-nums">
                {rahuKal}
              </dd>
            </div>
          </dl>
        </div>

        <button
          type="button"
          onClick={() => onOpenRashifalForDate(dateKey)}
          className="w-full min-h-[44px] px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#1e295d] to-[#1d4ed8] text-white text-sm font-semibold hover:from-[#172047] hover:to-[#1e40af] transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
        >
          এই দিনের রাশিফল দেখুন
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>

        <p className="text-[11px] leading-relaxed text-ink-faint bn-num">
          {location.name} ({formatCoordsBengali(location.lat, location.lng, toBengaliDigits)},{' '}
          {location.tzLabel}) অক্ষাংশ-দ্রাঘিমাংশ অনুযায়ী সূর্যোদয় ও তিথির আনুমানিক গাণিতিক হিসাব।
        </p>
      </div>
    </article>
  );
}
