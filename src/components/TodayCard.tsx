import { ArrowUpRight, Download } from 'lucide-react';
import { formatCurrentClockIST, type PanjikaDetails } from '../utils/panjika';
import type { PanjikaLocation } from '../utils/locations';
import { MoonOrb, SkyArcBanner, SunOrb, SunriseSvg, SunsetSvg } from './CelestialVisuals';
import { LocationPicker } from './LocationPicker';
import { MoonPhaseIcon } from './ZodiacGlyph';

interface TodayCardProps {
  todayPanjika: PanjikaDetails;
  now: Date;
  location: PanjikaLocation;
  onChangeLocation: (next: PanjikaLocation) => void;
  onInspectToday: () => void;
  onOpenRashifal: () => void;
  onOpenExport: () => void;
}

export function TodayCard({
  todayPanjika,
  now,
  location,
  onChangeLocation,
  onInspectToday,
  onOpenRashifal,
  onOpenExport,
}: TodayCardProps) {
  const {
    bengali,
    englishDate,
    weekdayName,
    sun,
    paksha,
    tithiName,
    specialTithi,
    rahuKal,
    moonPhaseRatio,
    events,
  } = todayPanjika;

  const specialLabel =
    specialTithi === 'purnima'
      ? 'পূর্ণিমা'
      : specialTithi === 'amavasya'
        ? 'অমাবস্যা'
        : specialTithi === 'ekadashi'
          ? 'একাদশী'
          : null;

  return (
    <section
      aria-labelledby="today-card-heading"
      className="bg-surface border border-hairline rounded-xl shadow-[0_10px_30px_-16px_rgba(92,42,20,0.2)] overflow-visible animate-fade-soft relative z-20"
    >
      {/* Top Warm Ribbon */}
      <div className="px-5 sm:px-7 py-2.5 rounded-t-xl bg-gradient-to-r from-[#fef3c7] via-[#fff7ed] to-[#e9f0ff] border-b border-hairline flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-xs">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-ink-muted">
          <h2 id="today-card-heading" className="font-bold text-sindur">
            আজকের পঞ্জিকা ও দিনপঞ্জি
          </h2>
          <span aria-hidden="true" className="text-hairline-strong">·</span>
          <LocationPicker location={location} onChange={onChangeLocation} />
          <span aria-hidden="true" className="text-hairline-strong">·</span>
          <span className="font-semibold text-brass">{bengali.season} কাল</span>
        </div>
        <div className="bn-num font-semibold text-indigo-deep">
          এখন {formatCurrentClockIST(now)}
        </div>
      </div>

      <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
        {/* Left: Primary Today Date Anchor + Metrics */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="bn-num text-4xl sm:text-5xl font-extrabold text-sindur leading-[1.15] text-balance tracking-tight">
                  {bengali.formatted}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base text-ink-muted">
                  <span className="font-bold text-ink">{weekdayName}</span>
                  <span aria-hidden="true" className="text-hairline-strong">·</span>
                  <span className="font-serif-en text-sm sm:text-base text-indigo-deep font-semibold">
                    {englishDate}
                  </span>
                </div>
              </div>

              <div className="hidden sm:flex items-center -space-x-2 shrink-0 pt-1">
                <SunOrb size={46} />
                <MoonOrb phaseRatio={moonPhaseRatio} size={44} withOrbit />
              </div>
            </div>

            {events.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                {events.map((ev) => (
                  <span
                    key={`${ev.date}-${ev.displayName}`}
                    className={
                      ev.type === 'observance'
                        ? 'font-semibold text-indigo-day'
                        : 'font-semibold text-sindur'
                    }
                  >
                    {ev.displayName}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onInspectToday}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-lg bg-gradient-to-r from-[#991b1b] to-[#b91c1c] text-white hover:from-[#7f1d1d] hover:to-[#991b1b] shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                আজকের বিস্তারিত পঞ্জিকা
              </button>
              <button
                type="button"
                onClick={onOpenRashifal}
                className="inline-flex items-center gap-1 text-sm font-semibold text-indigo-deep underline underline-offset-4 decoration-indigo-300 hover:decoration-indigo-700 transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                আজকের রাশিফল
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenExport}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brass hover:text-sindur transition-colors cursor-pointer whitespace-nowrap min-h-[40px]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                HTML ডাউনলোড
              </button>
            </div>
          </div>

          {/* 4-cell Colorful Metrics Strip */}
          <dl className="grid grid-cols-2 sm:grid-cols-4 border border-hairline rounded-lg overflow-hidden">
            <div className="p-3 bg-amber-50/80 border-r border-b sm:border-b-0 border-hairline">
              <div className="flex items-center justify-between gap-1">
                <dt className="text-[11px] font-semibold text-brass">সূর্যোদয়</dt>
                <SunriseSvg size={22} />
              </div>
              <dd className="mt-1 text-sm sm:text-base font-bold text-ink tabular-nums">
                {sun.sunriseText}
              </dd>
            </div>
            <div className="p-3 bg-orange-50/80 sm:border-r border-b sm:border-b-0 border-hairline">
              <div className="flex items-center justify-between gap-1">
                <dt className="text-[11px] font-semibold text-[#c2410c]">সূর্যাস্ত</dt>
                <SunsetSvg size={22} />
              </div>
              <dd className="mt-1 text-sm sm:text-base font-bold text-ink tabular-nums">
                {sun.sunsetText}
              </dd>
            </div>
            <div className="p-3 bg-indigo-soft/75 border-r border-hairline">
              <dt className="text-[11px] font-semibold text-indigo-day">তিথি ও পক্ষ</dt>
              <dd className="mt-1 text-sm font-bold text-ink flex items-center gap-1 flex-wrap">
                {specialTithi && <MoonPhaseIcon phase={specialTithi} className="w-3 h-3 shrink-0" />}
                <span>{tithiName}</span>
                {specialLabel && (
                  <span className="text-[11px] font-semibold text-brass">· {specialLabel}</span>
                )}
              </dd>
              <dd className="text-[11px] font-medium text-ink-muted">{paksha}</dd>
            </div>
            <div className="p-3 bg-sindur-soft/80">
              <dt className="text-[11px] font-semibold text-sindur">রাহু কাল</dt>
              <dd className="mt-1 text-xs sm:text-sm font-bold text-sindur tabular-nums leading-snug">
                {rahuKal}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right: Animated Live Sun & Moon Sky Arc */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <SkyArcBanner
            now={now}
            sunriseMin={sun.sunriseMin}
            sunsetMin={sun.sunsetMin}
            sunriseText={sun.sunriseText}
            sunsetText={sun.sunsetText}
            moonPhaseRatio={moonPhaseRatio}
            tithiName={tithiName}
            paksha={paksha}
          />
        </div>
      </div>
    </section>
  );
}
