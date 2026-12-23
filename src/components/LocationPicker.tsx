import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, LocateFixed, MapPin, Search } from 'lucide-react';
import {
  PRESET_LOCATIONS,
  formatCoordsBengali,
  resolveLocationFromCoords,
  type PanjikaLocation,
} from '../utils/locations';
import { toBengaliDigits } from '../utils/panjika';

interface LocationPickerProps {
  location: PanjikaLocation;
  onChange: (next: PanjikaLocation) => void;
}

export function LocationPicker({ location, onChange }: LocationPickerProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [gpsStatus, setGpsStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [gpsMsg, setGpsMsg] = useState('');
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRESET_LOCATIONS;
    return PRESET_LOCATIONS.filter(
      (c) => c.name.includes(q) || c.region.includes(q) || c.id.includes(q)
    );
  }, [query]);

  const handleUseGps = () => {
    if (!('geolocation' in navigator)) {
      setGpsStatus('error');
      setGpsMsg('এই ব্রাউজারে লোকেশন সুবিধা চালু নেই। নিচ থেকে শহর বেছে নিন।');
      return;
    }
    setGpsStatus('loading');
    setGpsMsg('আপনার অবস্থান খোঁজা হচ্ছে...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const resolved = resolveLocationFromCoords(pos.coords.latitude, pos.coords.longitude);
        onChange(resolved);
        setGpsStatus('idle');
        setGpsMsg('');
        setOpen(false);
      },
      () => {
        setGpsStatus('error');
        setGpsMsg('লোকেশন অনুমতি মেলেনি। নিচের তালিকা থেকে শহর বেছে নিন।');
      },
      { enableHighAccuracy: false, timeout: 9000, maximumAge: 300_000 }
    );
  };

  return (
    <div className="relative inline-block" ref={wrapRef}>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          setGpsStatus('idle');
          setGpsMsg('');
        }}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/80 hover:bg-white border border-amber-200/80 text-indigo-deep font-semibold text-xs transition-colors cursor-pointer"
        title="লোকেশন পরিবর্তন করুন"
      >
        <MapPin className="w-3.5 h-3.5 text-sindur shrink-0" aria-hidden="true" />
        <span>
          {location.name}, {location.region}
        </span>
        <ChevronDown
          className={`w-3 h-3 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="অবস্থান নির্বাচন করুন"
          className="absolute left-0 sm:left-auto sm:right-0 top-[calc(100%+8px)] z-50 w-[min(92vw,330px)] bg-surface border-2 border-amber-300 rounded-xl shadow-[0_20px_48px_-14px_rgba(43,29,20,0.35)] p-3.5 animate-modal-pop text-ink"
        >
          <p className="text-xs font-bold text-sindur mb-2">
            আপনার শহর বা অবস্থান বেছে নিন
          </p>

          <button
            type="button"
            onClick={handleUseGps}
            disabled={gpsStatus === 'loading'}
            className="w-full min-h-[40px] px-3 py-2 rounded-lg bg-gradient-to-r from-[#1e295d] to-[#1d4ed8] text-white text-xs font-semibold hover:from-[#172047] hover:to-[#1e40af] disabled:opacity-60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LocateFixed className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            {gpsStatus === 'loading' ? 'লোকেশন খোঁজা হচ্ছে...' : 'বর্তমান লোকেশন নিন (GPS)'}
          </button>

          {gpsMsg && (
            <p
              className={`mt-1.5 text-[11px] leading-snug ${
                gpsStatus === 'error' ? 'text-sindur font-medium' : 'text-ink-muted'
              }`}
            >
              {gpsMsg}
            </p>
          )}

          <div className="relative mt-3">
            <Search
              className="w-3.5 h-3.5 text-ink-faint absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="শহর খুঁজুন (যেমন: শিলিগুড়ি, ঢাকা)..."
              aria-label="শহর খুঁজুন"
              className="w-full min-h-[36px] pl-8 pr-2.5 text-xs bg-white border border-hairline-strong rounded-lg text-ink placeholder:text-ink-faint focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            />
          </div>

          <div className="mt-2.5 max-h-52 overflow-y-auto grid grid-cols-2 gap-1.5 pr-0.5">
            {filtered.map((city) => {
              const isSelected = city.id === location.id;
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => {
                    onChange(city);
                    setOpen(false);
                  }}
                  className={`px-2.5 py-2 rounded-lg text-left border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#991b1b] to-[#b45309] text-white border-amber-400'
                      : 'bg-surface border-hairline hover:bg-amber-50 hover:border-amber-300 text-ink'
                  }`}
                >
                  <span className="block text-xs font-bold leading-tight">{city.name}</span>
                  <span
                    className={`block text-[10px] mt-0.5 ${
                      isSelected ? 'text-amber-100' : 'text-ink-faint'
                    }`}
                  >
                    {city.region}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="mt-2.5 pt-2 border-t border-hairline text-[10px] text-ink-faint bn-num">
            নির্বাচিত: {location.name} ({formatCoordsBengali(location.lat, location.lng, toBengaliDigits)},{' '}
            {location.tzLabel})
          </p>
        </div>
      )}
    </div>
  );
}
