import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download } from 'lucide-react';
import { AdSlot } from './components/AdSlot';
import { CalendarGrid } from './components/CalendarGrid';
import { HeaderCelestialEmblem } from './components/CelestialVisuals';
import { EventsView } from './components/EventsView';
import { MonthEventsList } from './components/MonthEventsList';
import { PanjikaPanel } from './components/PanjikaPanel';
import { RashifalView } from './components/RashifalView';
import { TodayCard } from './components/TodayCard';
import { ExportModal } from './components/ExportModal';
import {
  getBengaliMonthIndexForDate,
  getCalendarBengaliMonths,
  getPanjikaDetails,
  getTodayLocal,
  toBengaliDigits,
  toDateKey,
} from './utils/panjika';
import {
  loadSavedLocation,
  saveLocation,
  type PanjikaLocation,
} from './utils/locations';

type ActiveTab = 'calendar' | 'rashifal' | 'events';

const NAV_TABS: ReadonlyArray<{ id: ActiveTab; label: string }> = [
  { id: 'calendar', label: 'মাসিক ক্যালেন্ডার' },
  { id: 'rashifal', label: 'দৈনিক রাশিফল' },
  { id: 'events', label: 'উৎসব তালিকা' },
];

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [todayKey, setTodayKey] = useState<string>(() => toDateKey(getTodayLocal()));

  const currentYear = Number(todayKey.slice(0, 4)) || new Date().getFullYear();
  const [activeYear, setActiveYear] = useState<number>(currentYear);
  const [monthIndex, setMonthIndex] = useState<number>(() =>
    getBengaliMonthIndexForDate(todayKey, currentYear)
  );
  const [activeTab, setActiveTab] = useState<ActiveTab>('calendar');
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);
  const [rashifalDateKey, setRashifalDateKey] = useState<string>(todayKey);
  const [mobileSheetOpen, setMobileSheetOpen] = useState<boolean>(false);
  const [exportModalOpen, setExportModalOpen] = useState<boolean>(false);
  const [showStickyAd, setShowStickyAd] = useState<boolean>(true);
  const [location, setLocation] = useState<PanjikaLocation>(() => loadSavedLocation());

  const handleChangeLocation = useCallback((next: PanjikaLocation) => {
    setLocation(next);
    saveLocation(next);
  }, []);

  const calendarSectionRef = useRef<HTMLDivElement | null>(null);
  const todayKeyRef = useRef<string>(todayKey);
  todayKeyRef.current = todayKey;

  // Keep clock fresh & automatically roll over at local midnight without page reload
  useEffect(() => {
    let midnightTimer: number | undefined;

    const syncIfRolledOver = () => {
      const current = new Date();
      setNow(current);
      const nextKey = toDateKey(getTodayLocal());
      if (nextKey !== todayKeyRef.current) {
        const previousKey = todayKeyRef.current;
        const nextYear = Number(nextKey.slice(0, 4)) || current.getFullYear();
        setTodayKey(nextKey);
        setActiveYear((prev) => (prev === Number(previousKey.slice(0, 4)) ? nextYear : prev));
        setMonthIndex(getBengaliMonthIndexForDate(nextKey, nextYear));
        setSelectedDateKey((prev) => (prev === previousKey ? nextKey : prev));
        setRashifalDateKey((prev) => (prev === previousKey ? nextKey : prev));
      }
    };

    const scheduleNextMidnight = () => {
      const current = new Date();
      const nextMidnight = new Date(
        current.getFullYear(),
        current.getMonth(),
        current.getDate() + 1,
        0,
        0,
        0,
        250
      );
      const msUntilMidnight = Math.max(1000, nextMidnight.getTime() - current.getTime());
      midnightTimer = window.setTimeout(() => {
        syncIfRolledOver();
        scheduleNextMidnight();
      }, msUntilMidnight);
    };

    scheduleNextMidnight();
    const clockInterval = window.setInterval(syncIfRolledOver, 60_000);

    return () => {
      if (midnightTimer !== undefined) window.clearTimeout(midnightTimer);
      window.clearInterval(clockInterval);
    };
  }, []);

  // Escape closes mobile panjika bottom sheet
  useEffect(() => {
    if (!mobileSheetOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileSheetOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileSheetOpen]);

  const bengaliMonths = useMemo(() => getCalendarBengaliMonths(activeYear), [activeYear]);
  const todayPanjika = useMemo(() => getPanjikaDetails(todayKey, location), [todayKey, location]);
  const selectedPanjika = useMemo(
    () => getPanjikaDetails(selectedDateKey, location),
    [selectedDateKey, location]
  );
  const activeBengaliMonth = bengaliMonths[monthIndex] ?? bengaliMonths[0];

  const handleChangeMonth = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0) {
        // Stepping back from Poush (prev Bangabda) crosses seamlessly to Agrahayan of previous year
        setActiveYear((y) => y - 1);
        setMonthIndex(11);
      } else if (nextIndex >= bengaliMonths.length) {
        // Stepping forward from Poush (new Bangabda) crosses seamlessly to Magh of next year
        setActiveYear((y) => y + 1);
        setMonthIndex(1);
      } else {
        setMonthIndex(nextIndex);
      }
    },
    [bengaliMonths.length]
  );

  const handleChangeYear = useCallback((nextYear: number) => {
    const clamped = Math.max(1950, Math.min(2100, nextYear));
    setActiveYear(clamped);
    setMonthIndex((prev) => Math.max(0, Math.min(12, prev)));
  }, []);

  const handleSelectDate = useCallback((dateKey: string) => {
    setSelectedDateKey(dateKey);
    if (window.innerWidth < 1024) {
      setMobileSheetOpen(true);
    }
  }, []);

  const handleJumpToToday = useCallback(() => {
    const freshKey = toDateKey(getTodayLocal());
    const freshYear = Number(freshKey.slice(0, 4)) || new Date().getFullYear();
    setTodayKey(freshKey);
    setSelectedDateKey(freshKey);
    setRashifalDateKey(freshKey);
    setActiveYear(freshYear);
    setMonthIndex(getBengaliMonthIndexForDate(freshKey, freshYear));
    setActiveTab('calendar');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleInspectToday = useCallback(() => {
    const tYear = Number(todayKey.slice(0, 4)) || new Date().getFullYear();
    setSelectedDateKey(todayKey);
    setActiveYear(tYear);
    setMonthIndex(getBengaliMonthIndexForDate(todayKey, tYear));
    setActiveTab('calendar');
    if (window.innerWidth < 1024) {
      setMobileSheetOpen(true);
    } else {
      calendarSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [todayKey]);

  const handleOpenRashifalForDate = useCallback((dateKey: string) => {
    setRashifalDateKey(dateKey);
    setMobileSheetOpen(false);
    setActiveTab('rashifal');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectEventInCalendar = useCallback((dateKey: string) => {
    const eYear = Number(dateKey.slice(0, 4)) || new Date().getFullYear();
    setSelectedDateKey(dateKey);
    setActiveYear(eYear);
    setMonthIndex(getBengaliMonthIndexForDate(dateKey, eYear));
    setActiveTab('calendar');
    window.setTimeout(() => {
      calendarSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  }, []);

  const footerBnSpan = `${toBengaliDigits(activeYear - 594)}–${toBengaliDigits(activeYear - 593)}`;

  return (
    <div className={`min-h-screen text-ink ${showStickyAd ? 'pb-16' : 'pb-6'}`}>
      {/* Top Bar — 3-Zone Contract in vibrant Bengal alta-sindur & gold */}
      <header className="sticky top-0 z-30 bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#b45309] text-white border-b-2 border-amber-400 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('calendar');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl text-amber-50 tracking-tight whitespace-nowrap shrink-0 hover:text-amber-200 transition-colors"
          >
            <HeaderCelestialEmblem size={30} />
            <span>বাংলা পঞ্জিকা</span>
          </a>

          <nav
            aria-label="প্রধান নেভিগেশন"
            className="hidden md:flex items-center gap-7 text-sm font-semibold"
          >
            {NAV_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-1.5 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-amber-200 border-amber-300'
                      : 'text-white/85 border-transparent hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleJumpToToday}
            className="px-4 py-1.5 rounded-lg text-sm font-bold bg-amber-300 text-[#2b1d14] hover:bg-amber-200 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
          >
            আজ
          </button>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7">
        {/* Today's Real-Time Panjika Card */}
        <TodayCard
          todayPanjika={todayPanjika}
          now={now}
          location={location}
          onChangeLocation={handleChangeLocation}
          onInspectToday={handleInspectToday}
          onOpenRashifal={() => handleOpenRashifalForDate(todayKey)}
          onOpenExport={() => setExportModalOpen(true)}
        />

        {/* Top Banner Ad Slot */}
        <AdSlot variant="top" />

        {/* Mobile inline view tabs (keeps sticky height well under 15% cap) */}
        <div
          role="tablist"
          aria-label="বিভাগ নির্বাচন করুন"
          className="md:hidden mb-5 grid grid-cols-3 border border-hairline rounded-xl bg-surface-subtle p-1 gap-1"
        >
          {NAV_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] px-2 rounded-lg text-xs font-semibold whitespace-nowrap truncate transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-[#991b1b] to-[#b91c1c] text-white shadow-sm'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Main Workspace Tabs */}
        {activeTab === 'calendar' && (
          <div ref={calendarSectionRef} className="animate-fade-soft scroll-mt-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <div className="lg:col-span-7 xl:col-span-8">
                <CalendarGrid
                  months={bengaliMonths}
                  activeYear={activeYear}
                  monthIndex={monthIndex}
                  selectedDateKey={selectedDateKey}
                  todayKey={todayKey}
                  onChangeMonth={handleChangeMonth}
                  onChangeYear={handleChangeYear}
                  onSelectDate={handleSelectDate}
                />
              </div>

              <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-20">
                <PanjikaPanel
                  details={selectedPanjika}
                  isToday={selectedDateKey === todayKey}
                  location={location}
                  onOpenRashifalForDate={handleOpenRashifalForDate}
                />
              </div>
            </div>

            {/* In-Feed Native Ad Slot */}
            <AdSlot variant="infeed" />

            {/* Monthly Events List */}
            <MonthEventsList
              activeMonth={activeBengaliMonth}
              selectedDateKey={selectedDateKey}
              onSelectDate={handleSelectDate}
            />
          </div>
        )}

        {activeTab === 'rashifal' && (
          <RashifalView
            dateKey={rashifalDateKey}
            todayKey={todayKey}
            location={location}
            onChangeDate={setRashifalDateKey}
          />
        )}

        {activeTab === 'events' && (
          <EventsView
            activeYear={activeYear}
            onChangeYear={handleChangeYear}
            onSelectDateInCalendar={handleSelectEventInCalendar}
          />
        )}

        {/* Editorial Footer */}
        <footer className="mt-12 pt-6 border-t border-hairline flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-ink-faint">
          <div className="space-y-1 max-w-xl leading-relaxed">
            <p>
              {location.name}, {location.region} ({location.tzLabel}) ভিত্তিক সূর্য সিদ্ধান্ত অনুসারে স্বয়ংক্রিয় গাণিতিক পঞ্জিকা। মুদ্রিত পঞ্জিকার সাথে সংক্রান্তি ও তিথির ক্ষণে সামান্য পার্থক্য হতে পারে।
            </p>
            <p>
              © <span className="font-serif-en font-semibold">{activeYear}</span> বাংলা পঞ্জিকা · <span className="bn-num">{footerBnSpan}</span> বঙ্গাব্দ
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExportModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-hairline-strong bg-surface text-ink text-xs font-semibold hover:bg-surface-subtle transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[40px]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            HTML ফাইল ডাউনলোড
          </button>
        </footer>
      </main>

      <ExportModal open={exportModalOpen} onClose={() => setExportModalOpen(false)} />

      {/* Mobile Slide-Up Bottom Sheet Modal for Selected Date Panjika */}
      {mobileSheetOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex items-end"
          role="dialog"
          aria-modal="true"
          aria-label="নির্বাচিত তারিখের পঞ্জিকা বিবরণ"
        >
          <button
            type="button"
            aria-label="বন্ধ করুন"
            onClick={() => setMobileSheetOpen(false)}
            className="fixed inset-0 bg-ink/45 backdrop-blur-[1px]"
          />
          <div className="relative z-10 w-full max-h-[85vh] overflow-y-auto bg-surface border-t border-hairline rounded-t-2xl animate-sheet-up">
            <div className="w-10 h-1 bg-hairline-strong rounded-full mx-auto mt-2.5 mb-1" />
            <PanjikaPanel
              details={selectedPanjika}
              isToday={selectedDateKey === todayKey}
              location={location}
              onOpenRashifalForDate={handleOpenRashifalForDate}
              onClose={() => setMobileSheetOpen(false)}
              isSheet
            />
          </div>
        </div>
      )}

      {/* Sticky Bottom Banner Ad Slot (dismissible) */}
      {showStickyAd && (
        <AdSlot variant="sticky-bottom" onDismiss={() => setShowStickyAd(false)} />
      )}
    </div>
  );
}
