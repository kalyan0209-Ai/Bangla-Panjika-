import {
  BENGALI_MONTH_STARTS,
  BENGALI_WEEKDAYS_FULL,
  BENGALI_WEEKDAYS_SHORT,
  ENGLISH_MONTHS,
  EVENTS_2027,
  KARANA_MOVABLE,
  KOLKATA_COORDS,
  NAKSHATRA_NAMES,
  RASHI_LIST,
  TITHI_NAMES_KRISHNA,
  TITHI_NAMES_SHUKLA,
  YOGA_NAMES,
} from '../data/calendarData';
import { DEFAULT_LOCATION, PRESET_LOCATIONS } from './locations';

/**
 * Generates a single, genuinely self-contained HTML file with embedded CSS & JS
 * using the exact same lookup tables, astronomy formulas, events JSON, rashifal
 * generator, midnight auto-refresh, and clearly commented ad slots.
 */
export function buildStandaloneHtml(): string {
  const embeddedData = JSON.stringify(
    {
      coords: KOLKATA_COORDS,
      defaultLocation: DEFAULT_LOCATION,
      locations: PRESET_LOCATIONS,
      englishMonths: ENGLISH_MONTHS,
      weekdaysShort: BENGALI_WEEKDAYS_SHORT,
      weekdaysFull: BENGALI_WEEKDAYS_FULL,
      bengaliMonthStarts: BENGALI_MONTH_STARTS,
      tithiShukla: TITHI_NAMES_SHUKLA,
      tithiKrishna: TITHI_NAMES_KRISHNA,
      nakshatras: NAKSHATRA_NAMES,
      yogas: YOGA_NAMES,
      karanas: KARANA_MOVABLE,
      events: EVENTS_2027,
      rashis: RASHI_LIST,
    },
    null,
    2
  );

  return `<!doctype html>
<html lang="bn">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>বাংলা পঞ্জিকা · প্রতি বছরের বাংলা ক্যালেন্ডার ও দৈনিক রাশিফল</title>
<meta name="description" content="পশ্চিমবঙ্গ ও যেকোনো স্থানের জন্য স্বয়ংক্রিয় বাংলা পঞ্জিকা — প্রতি বছরের বাংলা তারিখ, সূর্যোদয়-সূর্যাস্ত, উৎসব তালিকা ও দৈনিক রাশিফল।" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;500;600;700;800&family=Noto+Serif+Bengali:wght@600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
<style>
  :root {
    --paper: #fbf5eb;
    --surface: #fffdf9;
    --subtle: #f7efe0;
    --line: #e5d8c3;
    --line-strong: #d1bfa3;
    --ink: #2b1d14;
    --muted: #5c4636;
    --faint: #7a6352;
    --sindur: #b91c1c;
    --sindur-soft: #fee8e5;
    --indigo: #1d4ed8;
    --indigo-deep: #1e295d;
    --indigo-soft: #e9f0ff;
    --brass: #b45309;
    --brass-soft: #fef2cc;
    --emerald: #047857;
    --font-display: "Noto Serif Bengali", "Noto Sans Bengali", Georgia, serif;
    --font-serif-en: "Plus Jakarta Sans", "Noto Sans Bengali", system-ui, sans-serif;
    --font-sans: "Noto Sans Bengali", "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  }
  @keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes orbitSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes orbitReverse { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
  @keyframes sunPulse { 0%,100% { transform: scale(1); opacity: 0.9; } 50% { transform: scale(1.1); opacity: 1; } }
  @keyframes moonFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
  @keyframes sunriseRise { 0%,100% { transform: translateY(3px); } 50% { transform: translateY(-1.5px); } }
  @keyframes sunsetSet { 0%,100% { transform: translateY(-1.5px); } 50% { transform: translateY(3px); } }
  @keyframes rippleOut { 0% { transform: scale(0.75); opacity: 0.65; } 70%,100% { transform: scale(1.28); opacity: 0; } }
  @keyframes lotusBloom { 0%,100% { transform: scale(0.92) rotate(0deg); } 50% { transform: scale(1.06) rotate(8deg); } }
  @keyframes eclipsePulse { 0%,100% { transform: scale(0.94); opacity: 0.6; } 50% { transform: scale(1.08); opacity: 0.95; } }
  @keyframes shimmerSlide { 0% { transform: translateX(-100%); } 100% { transform: translateX(200%); } }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes twinkle { 0%,100% { opacity: 0.3; } 50% { opacity: 1; } }
  .spin-slow { animation: spinSlow 24s linear infinite; transform-origin: center; transform-box: fill-box; }
  .orbit-slow { animation: orbitSlow 18s linear infinite; transform-origin: center; transform-box: fill-box; }
  .orbit-reverse { animation: orbitReverse 14s linear infinite; transform-origin: center; transform-box: fill-box; }
  .sun-pulse { animation: sunPulse 3.6s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
  .moon-float { animation: moonFloat 4.8s ease-in-out infinite; }
  .sunrise-rise { animation: sunriseRise 3.8s ease-in-out infinite; }
  .sunset-set { animation: sunsetSet 4.2s ease-in-out infinite; }
  .ripple-out { animation: rippleOut 2.8s ease-out infinite; transform-origin: center; transform-box: fill-box; }
  .lotus-bloom { animation: lotusBloom 4.6s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
  .eclipse-pulse { animation: eclipsePulse 3.4s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
  .shimmer-bar { position: relative; overflow: hidden; }
  .shimmer-bar::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.48), transparent); animation: shimmerSlide 2.6s ease-in-out infinite; }
  .fade-up { animation: fadeUp 0.28s ease-out; }
  .twinkle { animation: twinkle 2.8s ease-in-out infinite; }
  .twinkle-d { animation: twinkle 3.2s ease-in-out 1.2s infinite; }
  @media (prefers-reduced-motion: reduce) { .spin-slow,.orbit-slow,.orbit-reverse,.sun-pulse,.moon-float,.sunrise-rise,.sunset-set,.ripple-out,.lotus-bloom,.eclipse-pulse,.shimmer-bar::after,.fade-up,.twinkle,.twinkle-d { animation: none !important; } }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: radial-gradient(ellipse 90% 45% at 15% 0%, rgba(254,215,170,0.38), transparent 65%), radial-gradient(ellipse 75% 40% at 88% 4%, rgba(191,219,254,0.35), transparent 60%), linear-gradient(180deg, #fcf6ec 0%, #f8f1e4 55%, #f4ede1 100%); color: var(--ink); font-family: var(--font-sans); font-weight: 500; line-height: 1.5; padding-bottom: 72px; min-height: 100vh; font-variant-numeric: lining-nums tabular-nums; -webkit-font-smoothing: antialiased; }
  button, select, input { font-family: inherit; color: inherit; }
  .bn-num { font-family: "Noto Sans Bengali", system-ui, sans-serif; font-variant-numeric: lining-nums tabular-nums; }
  .en-num { font-family: var(--font-serif-en); font-variant-numeric: lining-nums tabular-nums; letter-spacing: -0.01em; }
  .container { max-width: 1180px; margin: 0 auto; padding: 0 16px; }
  .topbar { position: sticky; top: 0; z-index: 30; background: linear-gradient(90deg, #7f1d1d, #991b1b, #b45309); border-bottom: 2px solid #fbbf24; box-shadow: 0 2px 10px rgba(127,29,29,0.2); }
  .topbar-inner { max-width: 1180px; margin: 0 auto; padding: 0 16px; height: 58px; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
  .brand { font-family: var(--font-display); font-size: 22px; text-decoration: none; color: #fffbeb; white-space: nowrap; }
  .nav { display: flex; align-items: center; gap: 20px; }
  .nav button { background: none; border: none; border-bottom: 2px solid transparent; padding: 6px 2px; font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.88); cursor: pointer; white-space: nowrap; }
  .nav button.active { color: #fde68a; border-bottom-color: #fcd34d; }
  .btn-today { background: #fcd34d; color: #2b1d14; border: none; border-radius: 8px; padding: 8px 16px; font-size: 13px; font-weight: 700; cursor: pointer; white-space: nowrap; }
  .card { background: var(--surface); border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 10px 30px -16px rgba(92,42,20,0.2); overflow: hidden; }
  .today-card { margin-top: 20px; padding: 0; overflow: visible; position: relative; z-index: 20; }
  .today-meta { display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; padding: 10px 18px; background: linear-gradient(90deg, #fef3c7, #fff7ed, #e9f0ff); border-bottom: 1px solid var(--line); border-radius: 11px 11px 0 0; font-size: 12px; color: var(--muted); }
  .loc-wrap { position: relative; display: inline-flex; align-items: center; }
  .loc-btn { display: inline-flex; align-items: center; gap: 5px; background: rgba(255,253,249,0.92); border: 1px solid #d97706; border-radius: 7px; padding: 3px 9px; font-size: 12px; font-weight: 700; color: var(--ink); cursor: pointer; transition: background 0.15s ease, box-shadow 0.15s ease; }
  .loc-btn:hover { background: #fffbeb; box-shadow: 0 2px 6px rgba(180,83,9,0.16); }
  .loc-pop { position: absolute; left: 0; top: calc(100% + 8px); z-index: 60; width: min(92vw, 336px); background: var(--surface); border: 2px solid #fbbf24; border-radius: 12px; box-shadow: 0 20px 44px -12px rgba(43,29,20,0.38); overflow: hidden; color: var(--ink); }
  .loc-pop-head { padding: 12px; background: linear-gradient(90deg, #fffbeb, #fff7ed); border-bottom: 1px solid var(--line); display: flex; flex-direction: column; gap: 8px; }
  .loc-gps-btn { width: 100%; display: flex; align-items: center; justify-content: center; gap: 7px; padding: 8px 10px; border: none; border-radius: 8px; background: linear-gradient(90deg, #b91c1c, #ea580c); color: #fff; font-size: 12.5px; font-weight: 700; cursor: pointer; }
  .loc-gps-btn:disabled { opacity: 0.7; cursor: wait; }
  .loc-search { width: 100%; border: 1px solid var(--line-strong); border-radius: 8px; padding: 7px 10px; font-size: 12.5px; background: #fff; color: var(--ink); outline: none; }
  .loc-search:focus { border-color: #d97706; box-shadow: 0 0 0 2px rgba(245,158,11,0.22); }
  .loc-err { margin: 8px 12px 0; padding: 6px 9px; border-radius: 7px; background: #fef2f2; border: 1px solid #fecaca; color: #b91c1c; font-size: 11.5px; font-weight: 600; }
  .loc-grid { max-height: 228px; overflow-y: auto; padding: 8px; display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
  .loc-item { border: 1px solid transparent; border-radius: 8px; background: transparent; padding: 7px 9px; text-align: left; cursor: pointer; display: flex; flex-direction: column; transition: background 0.12s ease; }
  .loc-item:hover { background: #fffbeb; border-color: #fde68a; }
  .loc-item.active { background: var(--sindur-soft); border-color: #fca5a5; }
  .loc-item strong { font-size: 13px; color: var(--ink); line-height: 1.25; }
  .loc-item.active strong { color: var(--sindur); }
  .loc-item span { font-size: 10.5px; color: var(--faint); margin-top: 1px; }
  .loc-foot { padding: 7px 12px; background: var(--subtle); border-top: 1px solid var(--line); font-size: 10.5px; color: var(--muted); display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .today-grid { display: grid; grid-template-columns: 1fr; gap: 20px; padding: 20px; }
  @media (min-width: 900px) { .today-grid { grid-template-columns: 7fr 5fr; align-items: center; } }
  .today-bn { font-family: "Noto Sans Bengali", system-ui, sans-serif; font-weight: 800; font-size: clamp(32px, 5vw, 46px); line-height: 1.15; color: var(--sindur); font-variant-numeric: lining-nums tabular-nums; }
  .today-en { font-family: var(--font-serif-en); font-size: 15px; color: var(--indigo-deep); font-weight: 600; font-variant-numeric: lining-nums tabular-nums; }
  .sky-box { padding: 14px 16px; border-radius: 12px; color: #fff; background: linear-gradient(135deg, #0c4a6e, #1d4ed8, #c2410c); border: 1px solid rgba(251,191,36,0.4); }
  .sky-box.night { background: linear-gradient(135deg, #0f172a, #1e1b4b, #312e81); border-color: rgba(129,140,248,0.35); }
  .metrics { display: grid; grid-template-columns: 1fr 1fr; border: 1px solid var(--line); border-radius: 10px; overflow: hidden; margin-top: 14px; }
  .metric { padding: 10px 12px; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
  .metric.sun { background: #fffbeb; } .metric.sunset { background: #fff7ed; } .metric.moon { background: #eff6ff; } .metric.rahu { background: #fef2f2; }
  .metric dt { font-size: 11px; color: var(--muted); font-weight: 600; }
  .metric dd { font-size: 15px; font-weight: 700; margin-top: 2px; font-family: "Noto Sans Bengali", system-ui, sans-serif; }
  .ad-box { margin: 20px 0; border: 1px dashed var(--line-strong); border-radius: 10px; background: rgba(245,236,220,0.55); padding: 16px; text-align: center; font-size: 12px; color: var(--muted); }
  .ad-box small { display: block; color: var(--faint); font-size: 11px; margin-bottom: 2px; }
  .workspace { display: grid; grid-template-columns: 1fr; gap: 24px; }
  @media (min-width: 1024px) { .workspace { grid-template-columns: 7fr 5fr; align-items: start; } }
  .cal-head { padding: 16px 20px; background: linear-gradient(90deg, #881337, #991b1b, #b45309); color: #fff; border-bottom: 2px solid #fbbf24; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; border-radius: 11px 11px 0 0; }
  .cal-head.night { background: linear-gradient(90deg, #1e295d, #312e81, #6d28d9); }
  .cal-title { font-family: var(--font-display); font-size: 26px; font-weight: 700; line-height: 1.15; color: #fff; }
  .cal-controls { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
  .cal-controls button, .cal-controls select { height: 38px; padding: 0 10px; border: 1px solid rgba(255,255,255,0.3); border-radius: 8px; background: rgba(255,255,255,0.14); color: #fff; cursor: pointer; font-size: 14px; font-weight: 600; }
  .cal-controls select { background: #fff; color: var(--ink); border-color: #fcd34d; }
  .weekdays { display: grid; grid-template-columns: repeat(7, 1fr); background: linear-gradient(90deg, #fee8e5, #f5ecdc, #e9f0ff); border-bottom: 1px solid var(--line); }
  .weekdays div { padding: 9px 4px; text-align: center; font-size: 13px; font-weight: 700; color: var(--ink); }
  .weekdays div:first-child { color: var(--sindur); }
  .days { display: grid; grid-template-columns: repeat(7, 1fr); }
  .picker-wrap { position: relative; display: flex; gap: 6px; align-items: center; }
  .picker-btn { background: #fcd34d !important; color: #2b1d14 !important; font-weight: 700; border-color: #fbbf24 !important; padding: 0 14px !important; }
  .picker-pop { position: absolute; right: 0; top: calc(100% + 8px); z-index: 50; width: min(92vw, 380px); background: var(--surface); border: 2px solid #fcd34d; border-radius: 12px; box-shadow: 0 18px 42px -12px rgba(43,29,20,0.35); padding: 14px; color: var(--ink); }
  .picker-grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
  .picker-grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .mp-btn { border: 1px solid var(--line); border-radius: 8px; background: var(--surface); padding: 9px 6px; cursor: pointer; font-family: var(--font-display); font-size: 15px; font-weight: 700; color: var(--ink); text-align: center; }
  .mp-btn:hover { background: #fffbeb; border-color: #fcd34d; }
  .mp-btn.active { background: linear-gradient(135deg, #991b1b, #b45309); color: #fff; border-color: #fbbf24; }
  .day-cell { min-height: 70px; border: none; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); background: var(--surface); padding: 7px 6px; text-align: left; display: flex; flex-direction: column; justify-content: space-between; cursor: pointer; transition: background 0.15s ease; }
  @media (min-width: 640px) { .day-cell { min-height: 88px; padding: 9px; } }
  .day-cell:hover { background: #fffbeb; }
  .day-cell.blank { background: rgba(245,236,220,0.35); cursor: default; }
  .day-cell.holiday { background: rgba(254,232,229,0.7); }
  .day-cell.today { background: var(--brass-soft); box-shadow: inset 0 0 0 2px #f59e0b; }
  .day-cell.selected { background: linear-gradient(135deg, #e9f0ff, #fffdf9, #fef3c7); box-shadow: inset 0 0 0 2px #1e295d; }
  .day-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 4px; }
  .day-bn-big { font-family: "Noto Sans Bengali", system-ui, sans-serif; font-size: 24px; font-weight: 800; line-height: 1; color: var(--ink); font-variant-numeric: lining-nums tabular-nums; }
  @media (min-width: 640px) { .day-bn-big { font-size: 30px; } }
  .day-bn-big.red { color: var(--sindur); }
  .dot-obs { width: 7px; height: 7px; border-radius: 99px; background: var(--indigo); display: inline-block; }
  .day-bot { display: flex; justify-content: space-between; align-items: baseline; gap: 4px; margin-top: 4px; }
  .day-en-sm { font-family: var(--font-serif-en); font-size: 11px; font-weight: 600; color: var(--muted); font-variant-numeric: lining-nums tabular-nums; }
  .day-ev { display: none; font-size: 10px; font-weight: 600; color: var(--sindur); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-top: 2px; }
  @media (min-width: 640px) { .day-ev { display: block; } }
  .legend { padding: 10px 16px; border-radius: 0 0 11px 11px; font-size: 12px; font-weight: 600; color: var(--muted); display: flex; flex-wrap: wrap; gap: 14px; background: linear-gradient(90deg, #f5ecdc, #fffbeb, #e9f0ff); }
  .panjika-head { padding: 16px 20px; background: linear-gradient(135deg, #7f1d1d, #4c1d4b, #1e295d); color: #fff; display: flex; justify-content: space-between; align-items: center; gap: 12px; }
  .panjika-body { padding: 18px 20px; }
  .kv { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--line); font-size: 14px; }
  .kv:last-child { border-bottom: none; }
  .kv span:first-child { color: var(--muted); font-weight: 600; }
  .kv strong { text-align: right; font-weight: 700; font-family: "Noto Sans Bengali", system-ui, sans-serif; }
  .ev-month-hd { padding: 10px 20px; background: var(--subtle); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 8px; }
  .ev-month-hd h3 { font-family: "Noto Sans Bengali", system-ui, sans-serif; font-size: 17px; font-weight: 800; color: var(--sindur); }
  .ev-list { list-style: none; }
  .ev-list li { border-bottom: 1px solid rgba(229,216,195,0.75); }
  .ev-list li:last-child { border-bottom: none; }
  .ev-row { width: 100%; background: none; border: none; padding: 13px 20px; display: flex; align-items: center; gap: 16px; text-align: left; cursor: pointer; transition: background 0.15s ease; }
  .ev-row:hover { background: #fdf6ea; }
  .date-leaf { width: 60px; flex-shrink: 0; border-radius: 9px; border: 1px solid #fecdd3; background: #fff1f2; text-align: center; overflow: hidden; box-shadow: 0 2px 6px -4px rgba(43,29,20,0.2); }
  .date-leaf.obs { border-color: #c7d2fe; background: #eef2ff; }
  .date-leaf-m { font-size: 10px; font-weight: 700; color: #fff; background: var(--sindur); padding: 2px 0; line-height: 1.2; }
  .date-leaf.obs .date-leaf-m { background: var(--indigo); }
  .date-leaf-d { font-family: "Noto Sans Bengali", system-ui, sans-serif; font-size: 24px; font-weight: 800; color: var(--sindur); padding: 5px 0 6px; line-height: 1; font-variant-numeric: lining-nums tabular-nums; }
  .date-leaf.obs .date-leaf-d { color: var(--indigo-deep); }
  .ev-info { flex: 1; min-width: 0; }
  .ev-title { font-size: 15px; font-weight: 700; color: var(--ink); line-height: 1.35; }
  .ev-sub { font-size: 12px; color: var(--muted); margin-top: 2px; display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .ev-tag { flex-shrink: 0; font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 6px; background: var(--sindur-soft); border: 1px solid #fecdd3; color: var(--sindur); }
  .ev-tag.obs { background: var(--indigo-soft); border-color: #c7d2fe; color: var(--indigo); }
  .ev-filters { display: flex; gap: 4px; background: rgba(255,255,255,0.16); padding: 4px; border-radius: 9px; border: 1px solid rgba(255,255,255,0.24); }
  .ev-filters button { background: none; border: none; color: rgba(255,255,255,0.92); padding: 5px 11px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; white-space: nowrap; }
  .ev-filters button.active { background: #fcd34d; color: #2b1d14; font-weight: 700; }
  .rashi-grid { display: grid; grid-template-columns: repeat(3, 1fr); border-bottom: 1px solid var(--line); }
  @media (min-width: 640px) { .rashi-grid { grid-template-columns: repeat(6, 1fr); } }
  .rashi-btn { border: none; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); padding: 12px 6px 10px; background: var(--surface); cursor: pointer; font-size: 13.5px; font-weight: 700; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; transition: all 0.16s ease; }
  .rashi-btn:hover { background: #fffbeb; }
  .rashi-btn.active { background: linear-gradient(145deg, #991b1b, #ea580c); color: #fff; box-shadow: inset 0 0 0 1px rgba(254,240,138,0.45); }
  .rashi-med { display: inline-flex; flex-shrink: 0; filter: drop-shadow(0 2px 4px rgba(43,29,20,0.2)); transition: transform 0.2s ease; }
  .rashi-btn:hover .rashi-med { transform: scale(1.06); }
  .rashi-btn.active .rashi-med { transform: scale(1.08); }
  .rashi-hero { padding: 20px; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px; background: linear-gradient(90deg, #fffdf9, #fffbeb 65%, #eff6ff); }
  .rashi-hero-left { display: flex; align-items: center; gap: 14px; }
  .rashi-cards { display: grid; grid-template-columns: 1fr; gap: 14px; padding: 20px; }
  @media (min-width: 768px) { .rashi-cards { grid-template-columns: 1fr 1fr; } }
  .rc { padding: 14px; border: 1px solid var(--line); border-radius: 10px; }
  .hidden { display: none !important; }
  .sticky-ad { position: fixed; bottom: 0; left: 0; right: 0; z-index: 40; background: rgba(255,253,249,0.96); border-top: 1px solid var(--line); padding: 6px 12px; }
  .sticky-inner { max-width: 1080px; margin: 0 auto; display: flex; align-items: center; gap: 10px; height: 40px; }
  .sticky-placeholder { flex: 1; height: 100%; border: 1px dashed var(--line-strong); border-radius: 6px; background: rgba(245,236,220,0.65); display: flex; align-items: center; justify-content: center; font-size: 11px; color: var(--faint); }
  .sticky-close { border: none; background: none; font-size: 20px; color: var(--muted); cursor: pointer; width: 34px; height: 34px; }
  .mobile-nav { display: flex; gap: 6px; padding: 12px 0 0; overflow-x: auto; }
  @media (min-width: 768px) { .mobile-nav { display: none; } }
  .mobile-nav button { flex: 1; padding: 9px 10px; font-size: 13px; font-weight: 600; border: 1px solid var(--line); border-radius: 8px; background: var(--surface); white-space: nowrap; cursor: pointer; }
  .mobile-nav button.active { background: linear-gradient(90deg, #991b1b, #b91c1c); color: #fff; border-color: #991b1b; }
  @media (max-width: 767px) { .desktop-nav { display: none !important; } }
  footer { margin-top: 36px; padding: 22px 0 10px; border-top: 1px solid var(--line); font-size: 12px; color: var(--faint); text-align: center; }
</style>
</head>
<body>
  <header class="topbar">
    <div class="topbar-inner">
      <a class="brand" href="#" style="display:flex;align-items:center;gap:8px"><svg width="30" height="30" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16.5" fill="none" stroke="rgba(253,230,138,0.45)" stroke-width="1" stroke-dasharray="2.5 3" class="orbit-slow"/><circle cx="19" cy="20" r="8.5" fill="rgba(251,191,36,0.28)" class="sun-pulse"/><circle cx="19" cy="20" r="6.5" fill="#fbbf24"/><g class="orbit-reverse"><path d="M 33.5 14.5 A 4.2 4.2 0 1 0 33.5 22.1 A 3.4 3.4 0 1 1 33.5 14.5 Z" fill="#fef9c3"/></g></svg>বাংলা পঞ্জিকা</a>
      <nav class="nav desktop-nav" aria-label="প্রধান নেভিগেশন">
        <button data-tab="calendar" class="active">মাসিক ক্যালেন্ডার</button>
        <button data-tab="rashifal">দৈনিক রাশিফল</button>
        <button data-tab="events">উৎসব তালিকা</button>
      </nav>
      <button class="btn-today" id="btnTodayTop">আজ</button>
    </div>
  </header>

  <main class="container">
    <div class="mobile-nav" aria-label="মোবাইল নেভিগেশন">
      <button data-tab="calendar" class="active">ক্যালেন্ডার</button>
      <button data-tab="rashifal">রাশিফল</button>
      <button data-tab="events">উৎসব</button>
    </div>

    <!-- Today's Card -->
    <section class="card today-card" id="todayCard"></section>

    <!-- PASTE YOUR ADSENSE / CUSTOM AD CODE HERE (Top Banner Ad Slot - 320x50 / 728x90 Responsive) -->
    <aside class="ad-box" aria-label="বিজ্ঞাপন">
      <small>বিজ্ঞাপন</small>
      শীর্ষ ব্যানার বিজ্ঞাপনের জায়গা (৩২০×৫০ / রেসপন্সিভ)
    </aside>

    <!-- Calendar Tab -->
    <section id="tab-calendar">
      <div class="workspace">
        <div class="card" style="overflow:visible">
          <div class="cal-head">
            <div>
              <div class="cal-title" id="calTitle" style="font-family:var(--font-display)"></div>
              <div style="font-size:13px;color:#fde68a;font-family:var(--font-serif-en)" id="calEnSub"></div>
            </div>
            <div class="cal-controls picker-wrap">
              <button id="prevMonth" aria-label="পূর্ববর্তী মাস">‹</button>
              <button id="pickerToggle" class="picker-btn" aria-expanded="false"></button>
              <button id="nextMonth" aria-label="পরবর্তী মাস">›</button>
              <div id="pickerPop" class="picker-pop hidden"></div>
            </div>
          </div>
          <div class="weekdays" id="weekdays"></div>
          <div class="days" id="calendarDays"></div>
          <div class="legend">
            <span style="color:var(--sindur)">● ছুটি / উৎসব ও রবিবার</span>
            <span style="color:var(--indigo)">● বিশেষ দিন</span>
            <span>● পূর্ণিমা / অমাবস্যা / একাদশী</span>
          </div>
        </div>
        <aside class="card" id="panjikaPanel"></aside>
      </div>

      <!-- PASTE YOUR ADSENSE / CUSTOM AD CODE HERE (In-Feed Native Ad Slot) -->
      <aside class="ad-box" aria-label="বিজ্ঞাপন">
        <small>বিজ্ঞাপন</small>
        ক্যালেন্ডার ও উৎসব তালিকার মাঝখানের নেটিভ বিজ্ঞাপনের জায়গা
      </aside>

      <section class="card" id="monthEventsSection"></section>
    </section>

    <!-- Rashifal Tab -->
    <section id="tab-rashifal" class="hidden">
      <div class="card" id="rashifalCard"></div>
      <!-- PASTE YOUR ADSENSE / CUSTOM AD CODE HERE (Rashifal Ad Slot) -->
      <aside class="ad-box" aria-label="বিজ্ঞাপন">
        <small>বিজ্ঞাপন</small>
        দৈনিক রাশিফল বিভাগের বিজ্ঞাপনের জায়গা (রেসপন্সিভ)
      </aside>
    </section>

    <!-- Events Tab -->
    <section id="tab-events" class="hidden">
      <div class="card" id="allEventsCard"></div>
    </section>

    <footer id="footerText">
      স্বয়ংক্রিয় বাংলা পঞ্জিকা। মুদ্রিত পঞ্জিকার সাথে তিথি ও সংক্রান্তির ক্ষণে সামান্য পার্থক্য হতে পারে।
    </footer>
  </main>

  <!-- PASTE YOUR ADSENSE / CUSTOM AD CODE HERE (Sticky Bottom Banner Ad Slot - 320x50 Responsive) -->
  <div class="sticky-ad" id="stickyAd">
    <div class="sticky-inner">
      <div class="sticky-placeholder">বিজ্ঞাপন · নিচের স্টিকি ব্যানার (৩২০×৫০ / রেসপন্সিভ)</div>
      <button class="sticky-close" id="closeStickyAd" aria-label="বিজ্ঞাপন বন্ধ করুন">×</button>
    </div>
  </div>

<script>
const DATA = ${embeddedData};
const BN_DIGITS = ['০','১','২','৩','৪','৫','৬','৭','৮','৯'];
const bn = (v) => String(v).replace(/\\d/g, (d) => BN_DIGITS[Number(d)]);
const cleanName = (s) => s.replace(/~/g, '').replace(/\\s+/g, ' ').trim();
const toKey = (d) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const parseKey = (k) => { const [y,m,d] = k.split('-').map(Number); return new Date(y, m-1, d, 12, 0, 0); };
const diffDays = (a, b) => {
  const [ay,am,ad] = a.split('-').map(Number), [by,bm,bd] = b.split('-').map(Number);
  return Math.round((Date.UTC(by,bm-1,bd) - Date.UTC(ay,am-1,ad)) / 86400000);
};
const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return toKey(d); };
const enDate = (k) => { const [y,m,d] = k.split('-').map(Number); return DATA.englishMonths[m-1] + ' ' + d + ', ' + y; };
const deg2rad = (d) => d * Math.PI / 180, rad2deg = (r) => r * 180 / Math.PI;
const norm360 = (d) => ((d % 360) + 360) % 360;
const signedDiff = (a, b) => ((a - b + 540) % 360) - 180;
const pad2 = (n) => String(n).padStart(2, '0');
const fmtKey = (y, m, d) => y + '-' + pad2(m) + '-' + pad2(d);
const jdFromYmdUtc = (y, m, d, h) => {
  let yy = y, mm = m;
  if (mm <= 2) { yy--; mm += 12; }
  const A = Math.floor(yy / 100), B = 2 - A + Math.floor(A / 4);
  return Math.floor(365.25 * (yy + 4716)) + Math.floor(30.6001 * (mm + 1)) + d + (h || 0) / 24 + B - 1524.5;
};
const jdToIstKey = (jd) => {
  const z = Math.floor(jd + 5.5 / 24 + 0.5);
  const alpha = Math.floor((z - 1867216.25) / 36524.25);
  const A = z < 2299161 ? z : z + 1 + alpha - Math.floor(alpha / 4);
  const B = A + 1524;
  const C = Math.floor((B - 122.1) / 365.25);
  const D = Math.floor(365.25 * C);
  const E = Math.floor((B - D) / 30.6001);
  const day = B - D - Math.floor(30.6001 * E);
  const month = E < 14 ? E - 1 : E - 13;
  const year = month > 2 ? C - 4716 : C - 4715;
  return fmtKey(year, month, day);
};
const sunTropJd = (jd) => {
  const T = (jd - 2451545) / 36525;
  const L0 = norm360(280.46646 + 36000.76983 * T + 0.0003032 * T * T);
  const M = norm360(357.52911 + 35999.05029 * T - 0.0001537 * T * T);
  const Mr = deg2rad(M);
  return norm360(L0 + (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(Mr) + (0.019993 - 0.000101 * T) * Math.sin(2 * Mr) + 0.000289 * Math.sin(3 * Mr));
};
const moonTropJd = (jd) => {
  const T = (jd - 2451545) / 36525;
  const L = norm360(218.3164477 + 481267.88123421 * T - 0.0015786 * T * T);
  const D = norm360(297.8501921 + 445267.1114034 * T - 0.0018819 * T * T);
  const M = norm360(357.5291092 + 35999.0502909 * T - 0.0001536 * T * T);
  const Mp = norm360(134.9633964 + 477198.8675055 * T + 0.0087414 * T * T);
  const F = norm360(93.272095 + 483202.0175233 * T - 0.0036539 * T * T);
  const Dr = deg2rad(D), Mr = deg2rad(M), Mpr = deg2rad(Mp), Fr = deg2rad(F);
  return norm360(L + 6.288774*Math.sin(Mpr) + 1.274027*Math.sin(2*Dr-Mpr) + 0.658314*Math.sin(2*Dr) + 0.213618*Math.sin(2*Mpr) - 0.185116*Math.sin(Mr) - 0.114332*Math.sin(2*Fr) + 0.058793*Math.sin(2*Dr-2*Mpr) + 0.057066*Math.sin(2*Dr-Mr-Mpr) + 0.053322*Math.sin(2*Dr+Mpr) + 0.045758*Math.sin(2*Dr-Mr) - 0.040923*Math.sin(Mr-Mpr) - 0.03472*Math.sin(Dr) - 0.030383*Math.sin(Mr+Mpr));
};
const ayanJd = (jd) => 23.856 + ((jd - 2451545) / 365.25) * (50.290966 / 3600);
const sunSidJd = (jd) => norm360(sunTropJd(jd) - ayanJd(jd));
const MONTH_SPECS = [
  { month: 'মাঘ', season: 'শীত', m: 1, lon: 270, off: 594 },
  { month: 'ফাল্গুন', season: 'বসন্ত', m: 2, lon: 300, off: 594 },
  { month: 'চৈত্র', season: 'বসন্ত', m: 3, lon: 330, off: 594 },
  { month: 'বৈশাখ', season: 'গ্রীষ্ম', m: 4, lon: 0, off: 593 },
  { month: 'জ্যৈষ্ঠ', season: 'গ্রীষ্ম', m: 5, lon: 30, off: 593 },
  { month: 'আষাঢ়', season: 'বর্ষা', m: 6, lon: 60, off: 593 },
  { month: 'শ্রাবণ', season: 'বর্ষা', m: 7, lon: 90, off: 593 },
  { month: 'ভাদ্র', season: 'শরৎ', m: 8, lon: 120, off: 593 },
  { month: 'আশ্বিন', season: 'শরৎ', m: 9, lon: 150, off: 593 },
  { month: 'কার্তিক', season: 'হেমন্ত', m: 10, lon: 180, off: 593 },
  { month: 'অগ্রহায়ণ', season: 'হেমন্ত', m: 11, lon: 210, off: 593 },
  { month: 'পৌষ', season: 'শীত', m: 12, lon: 240, off: 593 }
];
const EXACT_OVERRIDES = {
  '2026-11':'2026-11-17','2026-12':'2026-12-16','2027-01':'2027-01-15','2027-02':'2027-02-14',
  '2027-03':'2027-03-16','2027-04':'2027-04-15','2027-05':'2027-05-16','2027-06':'2027-06-16',
  '2027-07':'2027-07-18','2027-08':'2027-08-18','2027-09':'2027-09-18','2027-10':'2027-10-18',
  '2027-11':'2027-11-17','2027-12':'2027-12-16','2028-01':'2028-01-15'
};
const _bCache = {};
const findSankrantiStart = (y, m, targetLon) => {
  const ok = y + '-' + pad2(m);
  if (EXACT_OVERRIDES[ok]) return EXACT_OVERRIDES[ok];
  let lo = jdFromYmdUtc(y, m, 1, 0), hi = lo + 32;
  let prev = signedDiff(sunSidJd(lo), targetLon);
  for (let i = 1; i <= 32; i++) {
    const cur = signedDiff(sunSidJd(lo + i), targetLon);
    if (prev <= 0 && cur >= 0) { hi = lo + i; lo = lo + i - 1; break; }
    prev = cur;
  }
  for (let k = 0; k < 28; k++) {
    const mid = (lo + hi) / 2;
    if (signedDiff(sunSidJd(mid), targetLon) < 0) lo = mid; else hi = mid;
  }
  return jdToIstKey((lo + hi) / 2 + 1);
};
const getBoundaries = (y) => {
  if (_bCache[y]) return _bCache[y];
  const res = [
    { start: findSankrantiStart(y - 1, 11, 210), month: 'অগ্রহায়ণ', year: y - 1 - 593, season: 'হেমন্ত' },
    { start: findSankrantiStart(y - 1, 12, 240), month: 'পৌষ', year: y - 1 - 593, season: 'শীত' },
    ...MONTH_SPECS.map(s => ({ start: findSankrantiStart(y, s.m, s.lon), month: s.month, year: y - s.off, season: s.season })),
    { start: findSankrantiStart(y + 1, 1, 270), month: 'মাঘ', year: y + 1 - 594, season: 'শীত' }
  ];
  _bCache[y] = res;
  return res;
};
const getMonthPages = (y) => {
  const b = getBoundaries(y);
  const pages = [];
  for (let i = 1; i <= 13; i++) {
    const cur = b[i], next = b[i + 1];
    const endKey = addDays(next.start, -1);
    const lengthDays = diffDays(cur.start, endKey) + 1;
    const [sy, sm, sd] = cur.start.split('-').map(Number);
    const [ey, em, ed] = endKey.split('-').map(Number);
    const enSpan = DATA.englishMonths[sm-1] + ' ' + sd + (sy !== ey ? ', ' + sy : '') + ' – ' + DATA.englishMonths[em-1] + ' ' + ed + ', ' + ey;
    pages.push({ index: pages.length, month: cur.month, year: cur.year, yearBn: bn(cur.year), season: cur.season, startKey: cur.start, endKey, lengthDays, enSpan });
  }
  return pages;
};
const getBnMonthIdx = (k, y) => {
  const pages = getMonthPages(y || Number(k.slice(0, 4)));
  const found = pages.findIndex(m => k >= m.startKey && k <= m.endKey);
  if (found >= 0) return found;
  return k < pages[0].startKey ? 0 : pages.length - 1;
};
const getBnDate = (k) => {
  const y = Number(k.slice(0, 4)) || new Date().getFullYear();
  const bs = getBoundaries(y);
  let m = bs[0];
  for (const row of bs) { if (k >= row.start) m = row; else break; }
  const day = diffDays(m.start, k) + 1;
  return { day, dayBn: bn(day), month: m.month, year: m.year, yearBn: bn(m.year), season: m.season, formatted: bn(day) + ' ' + m.month + ' ' + bn(m.year) };
};
const nthWeekday = (y, m, wd, n) => {
  const f = new Date(y, m - 1, 1, 12, 0, 0);
  return fmtKey(y, m, 1 + ((wd - f.getDay() + 7) % 7) + (n - 1) * 7);
};
const easterSunday = (y) => {
  const a = y%19, b = Math.floor(y/100), c = y%100, d = Math.floor(b/4), e = b%4;
  const f = Math.floor((b+8)/25), g = Math.floor((b-f+1)/3), h = (19*a+b-d-g+15)%30;
  const i = Math.floor(c/4), k = c%4, l = (32+2*e+2*i-h-k)%7, m = Math.floor((a+11*h+22*l)/451);
  return fmtKey(y, Math.floor((h+l-7*m+114)/31), ((h+l-7*m+114)%31)+1);
};
const hijriToKey = (hy, hm, hd) => jdToIstKey(Math.floor((11*hy+3)/30) + 354*hy + 30*hm - Math.floor((hm-1)/2) + hd + 1948440 - 385);
const findHijri = (gy, hm, hd) => {
  const ahy = Math.floor(((gy - 622) * 33) / 32), out = [];
  for (let hy = ahy - 1; hy <= ahy + 2; hy++) { const k = hijriToKey(hy, hm, hd); if (k.startsWith(gy + '-')) out.push(k); }
  return out;
};
const findTithi = (sk, ek, target, istH) => {
  const tot = diffDays(sk, ek);
  if (tot < 0) return null;
  let bestK = null, bestD = Infinity;
  const tDeg = (target - 0.5) * 12;
  for (let i = 0; i <= tot; i++) {
    const k = addDays(sk, i);
    const [y, m, d] = k.split('-').map(Number);
    const jd = jdFromYmdUtc(y, m, d, (istH || 6.5) - 5.5);
    const el = norm360(moonTropJd(jd) - sunTropJd(jd));
    if (Math.floor(el / 12) + 1 === target) return k;
    const ad = Math.abs(signedDiff(el, tDeg));
    if (ad < bestD) { bestD = ad; bestK = k; }
  }
  return bestK && bestD <= 14 ? bestK : null;
};
const _evCache = {};
const getEventsForYear = (y) => {
  if (y === 2027) return DATA.events;
  if (_evCache[y]) return _evCache[y];
  const bs = getBoundaries(y);
  const byM = (name, yr) => {
    const idx = bs.findIndex(x => x.month === name && x.year === yr);
    return (idx < 0 || idx + 1 >= bs.length) ? null : { start: bs[idx].start, end: addDays(bs[idx+1].start, -1) };
  };
  const out = [];
  const push = (dt, name, type) => { if (dt && dt.startsWith(y + '-')) out.push({ date: dt, name, type }); };
  push(fmtKey(y,1,1),"New Year's Day",'holiday');
  push(fmtKey(y,1,12),'স্বামী বিবেকানন্দ জয়ন্তী / জাতীয় যুব দিবস','holiday');
  push(fmtKey(y,1,23),'নেতাজি জয়ন্তী','holiday');
  push(fmtKey(y,1,26),'প্রজাতন্ত্র দিবস','holiday');
  push(fmtKey(y,2,14),"Valentine's Day",'observance');
  push(fmtKey(y,2,21),'আন্তর্জাতিক মাতৃভাষা দিবস','observance');
  push(fmtKey(y,2,28),'জাতীয় বিজ্ঞান দিবস','observance');
  push(fmtKey(y,3,8),'আন্তর্জাতিক নারী দিবস','observance');
  push(fmtKey(y,4,7),'বিশ্ব স্বাস্থ্য দিবস','observance');
  push(fmtKey(y,4,14),'ড. বি. আর. আম্বেদকর জয়ন্তী','holiday');
  push(fmtKey(y,4,22),'Earth Day','observance');
  push(fmtKey(y,5,1),'May Day','holiday');
  push(fmtKey(y,5,26),'নজরুল জয়ন্তী','observance');
  push(fmtKey(y,6,5),'বিশ্ব পরিবেশ দিবস','observance');
  push(fmtKey(y,6,21),'আন্তর্জাতিক যোগ দিবস','observance');
  push(fmtKey(y,7,1),"Doctors' Day (ডা. বিধানচন্দ্র রায় জয়ন্তী)",'observance');
  push(fmtKey(y,8,15),'স্বাধীনতা দিবস','holiday');
  push(fmtKey(y,8,29),'জাতীয় ক্রীড়া দিবস','observance');
  push(fmtKey(y,9,5),'শিক্ষক দিবস','observance');
  push(fmtKey(y,9,14),'হিন্দি দিবস','observance');
  push(fmtKey(y,9,15),"Engineers' Day",'observance');
  push(fmtKey(y,10,2),'গান্ধী জয়ন্তী','holiday');
  push(fmtKey(y,11,14),'শিশু দিবস','observance');
  push(fmtKey(y,12,1),'World AIDS Day','observance');
  push(fmtKey(y,12,25),'বড়দিন (Christmas)','holiday');
  push(fmtKey(y,12,31),"New Year's Eve",'observance');
  push(nthWeekday(y,5,0,2),"Mother's Day",'observance');
  push(nthWeekday(y,6,0,3),"Father's Day",'observance');
  push(nthWeekday(y,8,0,1),'Friendship Day','observance');
  push(addDays(easterSunday(y),-2),'Good Friday','holiday');
  findHijri(y,10,1).forEach(d => push(d,'ঈদ-উল-ফিতর','holiday'));
  findHijri(y,12,10).forEach(d => push(d,'বকরি ঈদ','holiday'));
  const prevY = y - 594, newY = y - 593;
  const magh = byM('মাঘ', prevY), fal = byM('ফাল্গুন', prevY), ch = byM('চৈত্র', prevY);
  const bai = byM('বৈশাখ', newY), ash = byM('আষাঢ়', newY), shr = byM('শ্রাবণ', newY);
  const bhd = byM('ভাদ্র', newY), asw = byM('আশ্বিন', newY), kar = byM('কার্তিক', newY);
  if (magh) { push(magh.start,'মকর সংক্রান্তি / পৌষ পার্বণ','festival'); push(findTithi(magh.start,magh.end,5,8),'সরস্বতী পূজা','festival'); }
  if (fal) { push(findTithi(fal.start,fal.end,29,18),'মহাশিবরাত্রি','festival'); const dol = findTithi(fal.start,addDays(fal.end,5),15,7); if (dol) { push(dol,'দোলযাত্রা','holiday'); push(addDays(dol,1),'হোলি','holiday'); } }
  if (ch) push(ch.end,'চৈত্র সংক্রান্তি','festival');
  if (bai) { push(bai.start,'পহেলা বৈশাখ / বাংলা নববর্ষ ' + bn(newY),'holiday'); push(addDays(bai.start,24),'রবীন্দ্র জয়ন্তী','holiday'); push(findTithi(bai.start,bai.end,15,8),'বুদ্ধ পূর্ণিমা','holiday'); }
  if (ash) { const rath = findTithi(ash.start,ash.end,2,10); if (rath) { push(rath,'রথযাত্রা','festival'); push(addDays(rath,8),'উল্টো রথ','observance'); } }
  if (shr) { push(addDays(shr.start,21),'বাইশে শ্রাবণ (রবীন্দ্র প্রয়াণ দিবস)','observance'); push(findTithi(shr.start,addDays(shr.end,3),15,8),'রাখী পূর্ণিমা','festival'); }
  if (bhd) { push(findTithi(bhd.start,addDays(bhd.end,3),23,22),'জন্মাষ্টমী','holiday'); push(bhd.end,'বিশ্বকর্মা পূজা','festival'); }
  if (asw || kar) {
    const kS = addDays(kar ? kar.start : fmtKey(y,10,17), -1);
    const kE = kar ? kar.end : fmtKey(y,11,16);
    const kali = findTithi(kS, addDays(kE,1), 30, 19.5);
    if (kali) {
      const mah = findTithi(addDays(kali,-32), addDays(kali,-26), 30, 6.5);
      push(mah,'মহালয়া','holiday');
      const anc = mah || addDays(kali,-29), pEnd = addDays(anc,14);
      push(findTithi(addDays(anc,4),pEnd,6,8),'মহাষষ্ঠী','observance');
      push(findTithi(addDays(anc,5),pEnd,7,8),'মহাসপ্তমী','holiday');
      push(findTithi(addDays(anc,6),pEnd,8,8),'মহাষ্টমী','holiday');
      push(findTithi(addDays(anc,7),pEnd,9,8),'মহানবমী','holiday');
      push(findTithi(addDays(anc,8),pEnd,10,8),'বিজয়া দশমী','holiday');
      push(findTithi(addDays(anc,12),addDays(anc,18),15,19),'কোজাগরী লক্ষ্মী পূজা','holiday');
      push(kali,'কালী পূজা / দীপাবলি','holiday');
      push(addDays(kali,2),'ভাইফোঁটা','holiday');
      push(addDays(kali,6),'ছট পূজা','holiday');
      push(addDays(kali,9),'জগদ্ধাত্রী পূজা (নবমী)','observance');
      push(findTithi(addDays(kali,12),addDays(kali,17),15,8),'গুরু নানক জয়ন্তী','holiday');
    }
  }
  out.sort((a,b) => a.date.localeCompare(b.date));
  _evCache[y] = out;
  return out;
};
const getEventsRange = (sk, ek) => {
  const sy = Number(sk.slice(0,4)), ey = Number(ek.slice(0,4)), arr = [];
  for (let y = sy; y <= ey; y++) getEventsForYear(y).forEach(e => { if (e.date >= sk && e.date <= ek) arr.push(e); });
  arr.sort((a,b) => a.date.localeCompare(b.date));
  return arr;
};
const fmtTime = (mins) => {
  const w = ((Math.round(mins) % 1440) + 1440) % 1440;
  const h24 = Math.floor(w / 60), min = w % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  let p = 'রাত';
  if (h24 >= 4 && h24 < 6) p = 'ভোর';
  else if (h24 >= 6 && h24 < 12) p = 'সকাল';
  else if (h24 >= 12 && h24 < 16) p = 'দুপুর';
  else if (h24 >= 16 && h24 < 18) p = 'বিকাল';
  else if (h24 >= 18 && h24 < 20) p = 'সন্ধ্যা';
  return p + ' ' + bn(h12) + ':' + bn(String(min).padStart(2, '0'));
};
const fmtDur = (m) => { const r = Math.max(0, Math.round(m)); return bn(Math.floor(r/60)) + ' ঘণ্টা ' + bn(r%60) + ' মিনিট'; };
const LOC_KEY = 'bangla_panjika_location_v1';
const loadLoc = () => {
  try {
    const raw = window.localStorage.getItem(LOC_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      if (typeof p.lat === 'number' && typeof p.lng === 'number' && typeof p.name === 'string' && typeof p.tzOffsetMinutes === 'number') {
        return { id: p.id || 'custom', name: p.name, region: p.region || 'বর্তমান অবস্থান', lat: p.lat, lng: p.lng, tzOffsetMinutes: p.tzOffsetMinutes, tzLabel: p.tzLabel || 'IST', isCustom: !!p.isCustom };
      }
    }
  } catch (e) {}
  return Object.assign({}, DATA.defaultLocation);
};
const saveLoc = (loc) => { try { window.localStorage.setItem(LOC_KEY, JSON.stringify(loc)); } catch (e) {} };
const haversineKm = (la1, lo1, la2, lo2) => {
  const R = 6371, dLa = deg2rad(la2 - la1), dLo = deg2rad(lo2 - lo1);
  const a = Math.sin(dLa/2)*Math.sin(dLa/2) + Math.cos(deg2rad(la1))*Math.cos(deg2rad(la2))*Math.sin(dLo/2)*Math.sin(dLo/2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};
const resolveLoc = (lat, lng) => {
  let near = DATA.locations[0], best = Infinity;
  for (const c of DATA.locations) { const km = haversineKm(lat, lng, c.lat, c.lng); if (km < best) { best = km; near = c; } }
  const bTz = -new Date().getTimezoneOffset();
  const tzLbl = bTz === 330 ? 'IST' : bTz === 360 ? 'BST' : 'স্থানীয়';
  if (best <= 65) return { id: near.id, name: near.name, region: near.region, lat, lng, tzOffsetMinutes: Number.isFinite(bTz) ? bTz : near.tzOffsetMinutes, tzLabel: tzLbl, isCustom: false };
  return { id: 'gps-' + lat.toFixed(2) + '-' + lng.toFixed(2), name: 'আপনার অবস্থান', region: 'নিকটস্থ: ' + near.name, lat, lng, tzOffsetMinutes: bTz, tzLabel: tzLbl, isCustom: true };
};
const fmtCoords = (lat, lng) => bn(Math.abs(lat).toFixed(2)) + '° ' + (lat >= 0 ? 'উঃ' : 'দঃ') + ', ' + bn(Math.abs(lng).toFixed(2)) + '° ' + (lng >= 0 ? 'পূঃ' : 'পঃ');
let locState = loadLoc();
let locOpen = false;
let locQuery = '';
let locErr = '';
let locBusy = false;

const updateFooter = () => {
  const ft = document.getElementById('footerText');
  if (!ft) return;
  const yr = typeof activeYear === 'number' ? activeYear : new Date().getFullYear();
  ft.innerHTML = locState.name + ', ' + locState.region + ' (' + locState.tzLabel + ') ভিত্তিক স্বয়ংক্রিয় গাণিতিক হিসাব। মুদ্রিত পঞ্জিকার সাথে তিথি ও সংক্রান্তির ক্ষণে সামান্য পার্থক্য হতে পারে।<br />© <span class="en-num">' + yr + '</span> বাংলা পঞ্জিকা · <span class="bn-num">' + bn(yr - 594) + '–' + bn(yr - 593) + '</span> বঙ্গাব্দ';
};

const sunTimes = (k, loc) => {
  const target = loc || locState;
  const [y,m,d] = k.split('-').map(Number);
  const n = Math.floor((Date.UTC(y,m-1,d) - Date.UTC(y,0,1)) / 86400000) + 1;
  const days = ((y%4===0 && y%100!==0) || y%400===0) ? 366 : 365;
  const g = (2*Math.PI/days)*(n-1);
  const eq = 229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g));
  const dec = 0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g);
  const lat = deg2rad(target.lat);
  const ha = rad2deg(Math.acos(Math.max(-1, Math.min(1, Math.cos(deg2rad(90.833))/(Math.cos(lat)*Math.cos(dec)) - Math.tan(lat)*Math.tan(dec)))));
  const noon = 720 - 4*target.lng - eq + target.tzOffsetMinutes;
  const sr = noon - 4*ha, ss = noon + 4*ha;
  return { sr, ss, noon, dayLen: ss - sr, nightLen: 1440 - (ss - sr) };
};
const jdFromUtc = (k, localMin, tzOff) => {
  let [y,m,d] = k.split('-').map(Number);
  const utcH = (localMin - tzOff) / 60;
  if (m <= 2) { y--; m += 12; }
  const A = Math.floor(y/100), B = 2 - A + Math.floor(A/4);
  return Math.floor(365.25*(y+4716)) + Math.floor(30.6001*(m+1)) + d + utcH/24 + B - 1524.5;
};
const getPanjika = (k, loc) => {
  const target = loc || locState;
  const wd = parseKey(k).getDay();
  const s = sunTimes(k, target);
  const jd = jdFromUtc(k, s.sr, target.tzOffsetMinutes);
  const T = (jd - 2451545) / 36525;
  const L0 = norm360(280.46646 + 36000.76983*T);
  const M = norm360(357.52911 + 35999.05029*T);
  const sunL = norm360(L0 + 1.914602*Math.sin(deg2rad(M)) + 0.019993*Math.sin(deg2rad(2*M)));
  const L = norm360(218.3164477 + 481267.88123421*T);
  const D = norm360(297.8501921 + 445267.1114034*T);
  const Mp = norm360(134.9633964 + 477198.8675055*T);
  const F = norm360(93.272095 + 483202.0175233*T);
  const moonL = norm360(L + 6.288774*Math.sin(deg2rad(Mp)) + 1.274027*Math.sin(deg2rad(2*D - Mp)) + 0.658314*Math.sin(deg2rad(2*D)) + 0.213618*Math.sin(deg2rad(2*Mp)) - 0.185116*Math.sin(deg2rad(M)) - 0.114332*Math.sin(deg2rad(2*F)));
  const ayan = 23.856 + ((jd - 2451545)/365.25)*(50.290966/3600);
  const elong = norm360(moonL - sunL);
  const tIdx = Math.floor(elong / 12);
  const isShukla = tIdx < 15;
  const tithi = isShukla ? DATA.tithiShukla[tIdx] : DATA.tithiKrishna[tIdx - 15];
  const paksha = isShukla ? 'শুক্লপক্ষ' : 'কৃষ্ণপক্ষ';
  const nakshatra = DATA.nakshatras[Math.floor(norm360(moonL - ayan) / (360/27)) % 27];
  const yoga = DATA.yogas[Math.floor(norm360((sunL - ayan) + (moonL - ayan)) / (360/27)) % 27];
  const rahuSeg = [8,2,7,5,6,4,3][wd];
  const seg = s.dayLen / 8;
  const amritF = [[0.14,0.28],[0.06,0.2],[0.34,0.48],[0.12,0.26],[0.54,0.68],[0.24,0.38],[0.42,0.56]][wd];
  const mahF = [[0.56,0.72],[0.38,0.52],[0.08,0.21],[0.62,0.76],[0.22,0.35],[0.64,0.78],[0.05,0.17]][wd];
  const evs = getEventsForYear(Number(k.slice(0,4))).filter(e => e.date === k).map(e => ({ ...e, label: cleanName(e.name) }));
  return {
    key: k, wd, weekday: DATA.weekdaysFull[wd], bn: getBnDate(k), en: enDate(k), s, tithi, paksha,
    isSpecial: (tIdx+1===11 || tIdx+1===26) ? 'একাদশী' : tIdx+1===15 ? 'পূর্ণিমা' : tIdx+1===30 ? 'অমাবস্যা' : null,
    nakshatra, yoga,
    brahma: fmtTime(s.sr - 96) + ' – ' + fmtTime(s.sr - 48),
    abhijit: fmtTime(s.noon - 24) + ' – ' + fmtTime(s.noon + 24),
    rahu: fmtTime(s.sr + (rahuSeg-1)*seg) + ' – ' + fmtTime(s.sr + rahuSeg*seg),
    amrit: fmtTime(s.sr + s.dayLen*amritF[0]) + ' – ' + fmtTime(s.sr + s.dayLen*amritF[1]),
    mahendra: fmtTime(s.sr + s.dayLen*mahF[0]) + ' – ' + fmtTime(s.sr + s.dayLen*mahF[1]),
    events: evs
  };
};
const hashStr = (s) => { let h = 0x811c9dc5; for (let i=0;i<s.length;i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return h >>> 0; };
const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5)|0; let t = Math.imul(seed ^ (seed>>>15), 1|seed); t = (t + Math.imul(t ^ (t>>>7), 61|t)) ^ t; return ((t ^ (t>>>14))>>>0)/4294967296; };
const G_POOL = ['আজ দিনটি আত্মবিশ্বাস ও ইতিবাচক চিন্তায় ভরপুর থাকবে।','ধৈর্য ও বিচক্ষণতা আজ আপনার সবচেয়ে বড় শক্তি হয়ে উঠবে।','নতুন পরিকল্পনা শুরু করার জন্য আজ অনুকূল সময়।','দিনের প্রথমার্ধে ব্যস্ততা থাকলেও সন্ধ্যায় মন শান্ত হবে।','অপ্রত্যাশিত শুভ সংবাদ আপনার উৎসাহ বাড়াবে।','অকারণ বিতর্ক এড়িয়ে নিজের লক্ষ্যে স্থির থাকুন।'];
const C_POOL = ['কর্মক্ষেত্রে সহকর্মীদের সহযোগিতা পাবেন। খরচ নিয়ন্ত্রণে রাখুন।','ব্যবসায় নতুন যোগাযোগের সুযোগ রয়েছে।','দীর্ঘমেয়াদি বিনিয়োগের আগে পরামর্শ নিন।','চলমান কাজগুলো নিখুঁতভাবে শেষ করুন।','উর্ধ্বতনদের সঙ্গে আলোচনার জন্য শুভ দিন।','আয় ও ব্যয়ের ভারসাম্য বজায় থাকবে।'];
const L_POOL = ['পরিবারে সৌহার্দ্যপূর্ণ পরিবেশ বজায় থাকবে।','প্রিয়জনকে সময় দিলে সম্পর্ক আরও গভীর হবে।','পুরোনো অভিমান ভুলে কথা বলার ভালো দিন।','দাম্পত্য জীবনে পারস্পরিক বোঝাপড়া বাড়বে।','বন্ধুদের সঙ্গে আনন্দময় সময় কাটবে।','ধৈর্য ও আন্তরিকতায় পারিবারিক শান্তি বজায় থাকবে।'];
const H_POOL = ['পর্যাপ্ত জল পান ও হালকা হাঁটাহাঁটি উপকারী হবে।','কাজের ফাঁকে চোখ ও শরীরকে বিশ্রাম দিন।','অতিরিক্ত তেল-মসলাযুক্ত খাবার এড়িয়ে চলুন।','আবহাওয়ার পরিবর্তনে একটু সতর্ক থাকুন।','গভীর শ্বাস-প্রশ্বাস ও ধ্যান মন শান্ত করবে।','নিয়মিত ঘুম শরীরকে চনমনে রাখবে।'];
const COLORS = ['সিঁদুর লাল','নীল','সোনালি হলুদ','সবুজ','আকাশি','গোলাপি','সাদা','বেগুনি','গেরুয়া','ফিরোজা'];

let todayKey = toKey(new Date());
let activeYear = Number(todayKey.slice(0, 4)) || new Date().getFullYear();
let currentMonth = getBnMonthIdx(todayKey, activeYear);
let selectedKey = todayKey;
let rashiIdx = 0;
let rashifalKey = todayKey;

document.getElementById('weekdays').innerHTML = DATA.weekdaysShort.map(w => '<div>' + w + '</div>').join('');

function setActiveYear(nextY) {
  activeYear = Math.max(1950, Math.min(2100, nextY));
  currentMonth = Math.max(0, Math.min(12, currentMonth));
  updateFooter();
  renderCalendar();
  renderAllEvents();
}

function renderPicker() {
  const pages = getMonthPages(activeYear);
  const m = pages[currentMonth] || pages[0];
  document.getElementById('pickerToggle').textContent = m.month + ' ▾';
  const pop = document.getElementById('pickerPop');
  const prevBn = activeYear - 594, nextBn = activeYear - 593;
  const g1 = pages.filter(x => x.year === prevBn);
  const g2 = pages.filter(x => x.year === nextBn);
  pop.innerHTML =
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid var(--line)">' +
      '<button type="button" id="yrPrev" style="min-width:34px;height:34px;border:1px solid var(--line);border-radius:8px;background:var(--subtle);color:var(--ink);cursor:pointer;font-size:16px">‹</button>' +
      '<div style="text-align:center;line-height:1.2"><div class="en-num" style="font-size:16px;font-weight:700;color:var(--ink)">' + activeYear + '</div><div class="bn-num" style="font-size:11px;font-weight:600;color:var(--brass)">' + bn(prevBn) + '–' + bn(nextBn) + ' বঙ্গাব্দ</div></div>' +
      '<button type="button" id="yrNext" style="min-width:34px;height:34px;border:1px solid var(--line);border-radius:8px;background:var(--subtle);color:var(--ink);cursor:pointer;font-size:16px">›</button>' +
    '</div>' +
    '<div style="font-size:12px;font-weight:600;color:var(--brass);margin-bottom:6px" class="bn-num">' + bn(prevBn) + ' বঙ্গাব্দ</div>' +
    '<div class="picker-grid4">' + g1.map(x => '<button type="button" class="mp-btn ' + (x.index===currentMonth?'active':'') + '" data-pm="' + x.index + '">' + x.month + '</button>').join('') + '</div>' +
    '<div style="font-size:12px;font-weight:600;color:var(--indigo-deep);margin:12px 0 6px;padding-top:10px;border-top:1px solid var(--line)" class="bn-num">' + bn(nextBn) + ' বঙ্গাব্দ</div>' +
    '<div class="picker-grid3">' + g2.map(x => '<button type="button" class="mp-btn ' + (x.index===currentMonth?'active':'') + '" data-pm="' + x.index + '">' + x.month + '</button>').join('') + '</div>';
  document.getElementById('yrPrev').onclick = (e) => { e.stopPropagation(); setActiveYear(activeYear - 1); };
  document.getElementById('yrNext').onclick = (e) => { e.stopPropagation(); setActiveYear(activeYear + 1); };
  pop.querySelectorAll('button[data-pm]').forEach(btn => {
    btn.onclick = () => { currentMonth = Number(btn.dataset.pm); pop.classList.add('hidden'); renderCalendar(); };
  });
}

function sunSvg(sz) {
  let rays = '';
  for (let d = 0; d < 360; d += 30) rays += '<line x1="32" y1="8" x2="32" y2="14" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round" transform="rotate(' + d + ' 32 32)"/>';
  return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="rgba(251,191,36,0.32)" class="sun-pulse"/><g class="spin-slow">' + rays + '</g><circle cx="32" cy="32" r="14" fill="#f59e0b" stroke="#fff7cc" stroke-width="1.5"/></svg>';
}
function moonSvg(sz, phase, orbit) {
  const r = 15.5, cx = 32, cy = 32;
  const p = ((phase % 1) + 1) % 1;
  const isWax = p <= 0.5, c = Math.cos(p * 2 * Math.PI), rx = Math.abs(c) * r;
  let path = '';
  if (p >= 0.03 && p <= 0.97) {
    if (Math.abs(p - 0.5) < 0.03) path = 'M32 16.5 A15.5 15.5 0 1 1 32 47.5 A15.5 15.5 0 1 1 32 16.5Z';
    else if (isWax) path = 'M32 16.5 A15.5 15.5 0 0 1 32 47.5 A' + rx + ' 15.5 0 0 ' + (c > 0 ? 0 : 1) + ' 32 16.5Z';
    else path = 'M32 16.5 A15.5 15.5 0 0 0 32 47.5 A' + rx + ' 15.5 0 0 ' + (c > 0 ? 1 : 0) + ' 32 16.5Z';
  }
  const orb = orbit ? '<g class="orbit-slow"><circle cx="32" cy="32" r="24.5" fill="none" stroke="rgba(254,243,199,0.38)" stroke-width="0.9" stroke-dasharray="2 4"/><circle cx="32" cy="7.5" r="2" fill="#fef08a"/><circle cx="56.5" cy="32" r="1.4" fill="#e0e7ff" opacity="0.85"/></g>' : '';
  return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 64 64" class="moon-float" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="rgba(254,243,199,0.2)" class="sun-pulse"/>' + orb + '<circle cx="32" cy="32" r="15.5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/>' + (path ? '<path d="' + path + '" fill="#fde68a"/>' : '') + '<circle cx="10" cy="14" r="1.4" fill="#fef3c7" class="twinkle"/><circle cx="54" cy="15" r="1.1" fill="#e0f2fe" class="twinkle-d"/></svg>';
}
let _svgId = 0;
function sunriseSvg(sz) {
  const id = 'sr' + (++_svgId);
  let rays = '';
  for (let d = 0; d < 360; d += 45) rays += '<line x1="20" y1="11" x2="20" y2="14.2" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" transform="rotate(' + d + ' 20 25)"/>';
  return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 40 40" style="flex-shrink:0" aria-hidden="true"><defs><clipPath id="' + id + '"><rect x="0" y="0" width="40" height="27"/></clipPath></defs><path d="M7 27 A13 13 0 0 1 33 27" fill="none" stroke="#fbbf24" stroke-opacity="0.45" stroke-width="1.4" stroke-dasharray="2 3" class="sun-pulse"/><g clip-path="url(#' + id + ')"><g class="sunrise-rise"><circle cx="20" cy="25" r="8" fill="#f59e0b"/><g class="spin-slow" style="transform-origin:20px 25px">' + rays + '</g></g></g><line x1="4" y1="27" x2="36" y2="27" stroke="#b45309" stroke-width="1.8" stroke-linecap="round"/><line x1="12" y1="31" x2="28" y2="31" stroke="#f59e0b" stroke-width="1.5" stroke-linecap="round" class="sun-pulse"/><line x1="16" y1="34.5" x2="24" y2="34.5" stroke="#fbbf24" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/></svg>';
}
function sunsetSvg(sz) {
  const id = 'ss' + (++_svgId);
  return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 40 40" style="flex-shrink:0" aria-hidden="true"><defs><clipPath id="' + id + '"><rect x="0" y="0" width="40" height="27"/></clipPath></defs><circle cx="31" cy="10" r="1.2" fill="#6366f1" class="twinkle"/><circle cx="10" cy="12" r="0.9" fill="#4f46e5" class="twinkle-d"/><g clip-path="url(#' + id + ')"><g class="sunset-set"><circle cx="20" cy="24" r="8" fill="#ea580c"/></g></g><line x1="4" y1="27" x2="36" y2="27" stroke="#4338ca" stroke-width="1.8" stroke-linecap="round"/><line x1="11" y1="31" x2="29" y2="31" stroke="#ea580c" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/><line x1="16" y1="34.5" x2="24" y2="34.5" stroke="#b91c1c" stroke-width="1.3" stroke-linecap="round" class="sun-pulse"/></svg>';
}
function yogaSvg(kind) {
  if (kind === 'brahma') return '<svg width="20" height="20" viewBox="0 0 24 24" style="flex-shrink:0" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="#10b981" fill-opacity="0.18" class="ripple-out"/><g class="lotus-bloom"><path d="M12 3L14.2 9.8L21 12L14.2 14.2L12 21L9.8 14.2L3 12L9.8 9.8Z" fill="#047857" fill-opacity="0.88"/><circle cx="12" cy="12" r="2.2" fill="#d1fae5"/></g></svg>';
  if (kind === 'abhijit') {
    let r = ''; for (let d = 0; d < 360; d += 60) r += '<line x1="12" y1="2.8" x2="12" y2="5.5" stroke="#059669" stroke-width="1.8" stroke-linecap="round" transform="rotate(' + d + ' 12 12)"/>';
    return '<svg width="20" height="20" viewBox="0 0 24 24" style="flex-shrink:0" aria-hidden="true"><g class="spin-slow">' + r + '</g><circle cx="12" cy="12" r="4.6" fill="#047857"/><circle cx="12" cy="12" r="2" fill="#fef08a" class="sun-pulse"/></svg>';
  }
  if (kind === 'amrit') return '<svg width="20" height="20" viewBox="0 0 24 24" style="flex-shrink:0" aria-hidden="true"><circle cx="12" cy="12" r="7" fill="none" stroke="#f59e0b" stroke-width="1.6" class="ripple-out"/><circle cx="12" cy="12" r="5" fill="#d97706" class="sun-pulse"/><circle cx="12" cy="12" r="2.1" fill="#fffbeb"/></svg>';
  if (kind === 'mahendra') return '<svg width="20" height="20" viewBox="0 0 24 24" style="flex-shrink:0" aria-hidden="true"><g class="orbit-slow"><circle cx="12" cy="12" r="8.5" fill="none" stroke="#1d4ed8" stroke-width="1.2" stroke-dasharray="2.5 3"/><circle cx="12" cy="3.5" r="1.8" fill="#2563eb"/></g><circle cx="12" cy="12" r="3.8" fill="#1e3a8a"/><circle cx="12" cy="12" r="1.4" fill="#dbeafe"/></svg>';
  return '<svg width="20" height="20" viewBox="0 0 24 24" style="flex-shrink:0" aria-hidden="true"><circle cx="12" cy="12" r="8.2" fill="none" stroke="#b91c1c" stroke-width="1.5" stroke-opacity="0.6" class="eclipse-pulse"/><circle cx="12" cy="12" r="5" fill="#b91c1c"/><circle cx="13.8" cy="10.8" r="3.8" fill="#fffdf9" opacity="0.9"/></svg>';
}
const RASHI_PAL = {
  mesh: ['#991b1b','#ea580c','#fde68a','#fbbf24','#fef3c7'],
  singha: ['#92400e','#dc2626','#fef08a','#f59e0b','#fffbeb'],
  dhanu: ['#7c2d12','#d97706','#fde68a','#fbbf24','#fef9c3'],
  brisha: ['#065f46','#0f766e','#fde68a','#f59e0b','#ecfdf5'],
  kanya: ['#14532d','#047857','#fef08a','#d97706','#f0fdf4'],
  makar: ['#1e3a34','#0f766e','#fcd34d','#f59e0b','#e6f7f0'],
  mithun: ['#1e3a8a','#2563eb','#fde68a','#93c5fd','#eff6ff'],
  tula: ['#1e295d','#3b82f6','#fef08a','#fbbf24','#e0f2fe'],
  kumbha: ['#155e75','#1d4ed8','#fde68a','#7dd3fc','#ecfeff'],
  karkat: ['#1e1b4b','#0e7490','#fde68a','#67e8f9','#ecfeff'],
  brishchik: ['#4c1d4b','#9f1239','#fde68a','#fbbf24','#fff1f2'],
  meen: ['#1e295d','#4338ca','#fef08a','#93c5fd','#e0e7ff']
};
function rashiArt(id) {
  switch (id) {
    case 'mesh': return '<g><path d="M32 30 C24 19, 13 21, 14 31 C15 38, 22 39, 24 34 C25 31, 22 28, 19.5 30" fill="none" stroke="#fde68a" stroke-width="3.8" stroke-linecap="round"/><path d="M32 30 C40 19, 51 21, 50 31 C49 38, 42 39, 40 34 C39 31, 42 28, 44.5 30" fill="none" stroke="#fde68a" stroke-width="3.8" stroke-linecap="round"/><path d="M27 25 C21 22, 16 25, 17 31 M37 25 C43 22, 48 25, 47 31" fill="none" stroke="#b45309" stroke-width="1.1" stroke-linecap="round" opacity="0.7"/><ellipse cx="22" cy="34" rx="4.2" ry="2.2" transform="rotate(-20 22 34)" fill="#fef3c7"/><ellipse cx="42" cy="34" rx="4.2" ry="2.2" transform="rotate(20 42 34)" fill="#fef3c7"/><path d="M24 29 Q27 23 32 25 Q37 23 40 29 Z" fill="#fffbeb"/><path d="M23 31 C23 28, 41 28, 41 31 L38.5 45 C37.5 49.5, 26.5 49.5, 25.5 45 Z" fill="#fffdf5" stroke="#b45309" stroke-width="1"/><path d="M27 42 Q32 45 37 42 L36 47.5 Q32 50 28 47.5 Z" fill="#fde68a" opacity="0.65"/><circle cx="27.5" cy="36.5" r="1.4" fill="#451a03"/><circle cx="36.5" cy="36.5" r="1.4" fill="#451a03"/><path d="M29.8 44.2 L32 46 L34.2 44.2" fill="none" stroke="#78350f" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M32 46 V48" stroke="#78350f" stroke-width="1.3" stroke-linecap="round"/></g>';
    case 'brisha': return '<g><path d="M23 29 C14 25, 11 16, 17 13 C18 19, 21 23, 27 25 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1"/><path d="M41 29 C50 25, 53 16, 47 13 C46 19, 43 23, 37 25 Z" fill="#fef3c7" stroke="#b45309" stroke-width="1"/><path d="M22 31 L14 33.5 L20 37 Z" fill="#fde68a" stroke="#78350f" stroke-width="0.9"/><path d="M42 31 L50 33.5 L44 37 Z" fill="#fde68a" stroke="#78350f" stroke-width="0.9"/><path d="M21 29 C21 24, 43 24, 43 29 L40 44 C39 49.5, 25 49.5, 24 44 Z" fill="#fffdf5" stroke="#78350f" stroke-width="1.1"/><path d="M32 27 L34.5 31.5 L32 34 L29.5 31.5 Z" fill="#f59e0b"/><circle cx="26.8" cy="34.5" r="1.5" fill="#1c1917"/><circle cx="37.2" cy="34.5" r="1.5" fill="#1c1917"/><ellipse cx="32" cy="44" rx="7.5" ry="5" fill="#f5d0a9" stroke="#92400e" stroke-width="0.9"/><ellipse cx="29" cy="43.8" rx="1.2" ry="1.6" fill="#5c2808"/><ellipse cx="35" cy="43.8" rx="1.2" ry="1.6" fill="#5c2808"/><path d="M29.5 46.5 A2.8 2.8 0 1 0 34.5 46.5" fill="none" stroke="#f59e0b" stroke-width="1.6" stroke-linecap="round"/><path d="M23 48 Q32 53.5 41 48" fill="none" stroke="#f97316" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 2"/></g>';
    case 'mithun': return '<g><path d="M15 48 V26 A17 17 0 0 1 49 26 V48" fill="none" stroke="#fde68a" stroke-width="1.2" stroke-dasharray="2 2.5" opacity="0.7"/><circle cx="23.5" cy="24" r="5.5" fill="#fef3c7" stroke="#b45309" stroke-width="0.9"/><path d="M19 22.5 C20 17, 27 17, 28 22.5 Q23.5 19.5 19 22.5 Z" fill="#92400e"/><path d="M15 47 C15 37, 18.5 31.5, 23.5 31.5 C28.5 31.5, 31 36, 31 47 Z" fill="#fbbf24" stroke="#fef3c7" stroke-width="1"/><circle cx="40.5" cy="24" r="5.5" fill="#fffbeb" stroke="#1e40af" stroke-width="0.9"/><path d="M35.5 23 C36.5 16.5, 44.5 16.5, 45.5 23 Q40.5 19 35.5 23 Z" fill="#1e3a8a"/><path d="M33 47 C33 36, 35.5 31.5, 40.5 31.5 C45.5 31.5, 49 37, 49 47 Z" fill="#60a5fa" stroke="#eff6ff" stroke-width="1"/><circle cx="32" cy="40" r="3" fill="#fffbeb"/><path d="M32 14 L33.2 17.8 L37 19 L33.2 20.2 L32 24 L30.8 20.2 L27 19 L30.8 17.8 Z" fill="#fde68a"/></g>';
    case 'karkat': return '<g><g stroke="#fca5a5" stroke-width="2.1" stroke-linecap="round" fill="none"><path d="M22 36 L14 39 L12 45"/><path d="M23 40 L16 44 L15 49"/><path d="M25 43 L20 48 L20 52"/><path d="M42 36 L50 39 L52 45"/><path d="M41 40 L48 44 L49 49"/><path d="M39 43 L44 48 L44 52"/></g><path d="M22 31 C14 27, 12 18, 18 14 C19.5 18, 18.5 21, 21.5 21 C20.5 17.5, 22.5 14.5, 25 14 C27 19, 25 25, 22 31 Z" fill="#fb7185" stroke="#fef3c7" stroke-width="1"/><path d="M42 31 C50 27, 52 18, 46 14 C44.5 18, 45.5 21, 42.5 21 C43.5 17.5, 41.5 14.5, 39 14 C37 19, 39 25, 42 31 Z" fill="#fb7185" stroke="#fef3c7" stroke-width="1"/><ellipse cx="32" cy="37" rx="12.5" ry="9.5" fill="#f43f5e" stroke="#fde68a" stroke-width="1.2"/><path d="M23 36 Q32 30 41 36" fill="none" stroke="#fecdd3" stroke-width="1.2" opacity="0.7"/><path d="M26 40 Q32 43 38 40" fill="none" stroke="#9f1239" stroke-width="1.1" opacity="0.6"/><line x1="28.5" y1="28.5" x2="27.5" y2="24" stroke="#fecdd3" stroke-width="1.8" stroke-linecap="round"/><line x1="35.5" y1="28.5" x2="36.5" y2="24" stroke="#fecdd3" stroke-width="1.8" stroke-linecap="round"/><circle cx="27.5" cy="23.5" r="2" fill="#fff"/><circle cx="27.5" cy="23.5" r="1" fill="#0f172a"/><circle cx="36.5" cy="23.5" r="2" fill="#fff"/><circle cx="36.5" cy="23.5" r="1" fill="#0f172a"/></g>';
    case 'singha': return '<g><path d="M32 11 L36.5 16 L43 13.5 L44.5 20.5 L51 22 L48 28.5 L52 34 L46.5 38.5 L47.5 45.5 L40.5 46 L37 52 L32 48.5 L27 52 L23.5 46 L16.5 45.5 L17.5 38.5 L12 34 L16 28.5 L13 22 L19.5 20.5 L21 13.5 L27.5 16 Z" fill="#f59e0b" stroke="#fef08a" stroke-width="1.1"/><circle cx="32" cy="32" r="12.5" fill="#d97706"/><circle cx="23.5" cy="22.5" r="3.4" fill="#fde68a" stroke="#92400e" stroke-width="0.9"/><circle cx="40.5" cy="22.5" r="3.4" fill="#fde68a" stroke="#92400e" stroke-width="0.9"/><path d="M23 26 C23 21, 41 21, 41 26 L39.5 38 C38.5 42.5, 25.5 42.5, 24.5 38 Z" fill="#fef3c7" stroke="#92400e" stroke-width="0.9"/><path d="M25.5 29.5 Q28 28 30 29.5 M34 29.5 Q36 28 38.5 29.5" fill="none" stroke="#92400e" stroke-width="1.3" stroke-linecap="round"/><circle cx="27.8" cy="31.5" r="1.4" fill="#451a03"/><circle cx="36.2" cy="31.5" r="1.4" fill="#451a03"/><path d="M29.2 35.8 L32 38.5 L34.8 35.8 Q32 34.8 29.2 35.8 Z" fill="#78350f"/><path d="M32 38.5 V40.5 M29 41 Q32 42.5 35 41" fill="none" stroke="#78350f" stroke-width="1.2" stroke-linecap="round"/></g>';
    case 'kanya': return '<g><circle cx="32" cy="22" r="10.5" fill="none" stroke="#fde68a" stroke-width="1.2" opacity="0.65"/><path d="M24 23 C22 15, 42 15, 40 23 L42 36 C42 38, 36 37, 36 34 L28 34 C28 37, 22 38, 22 36 Z" fill="#451a03"/><circle cx="32" cy="23.5" r="6.2" fill="#fde6c4" stroke="#b45309" stroke-width="0.8"/><circle cx="32" cy="21.8" r="1" fill="#dc2626"/><path d="M21 49 C22 37, 26 32, 32 32 C38 32, 42 37, 43 49 Z" fill="#fde68a" stroke="#fffbeb" stroke-width="1"/><path d="M26 34 L38 49" stroke="#f59e0b" stroke-width="3.2" opacity="0.65"/><g stroke="#fef08a" stroke-width="1.4" stroke-linecap="round"><path d="M41 48 Q45 35 47 20" fill="none"/><ellipse cx="46.5" cy="24" rx="2.4" ry="1.1" transform="rotate(-35 46.5 24)" fill="#fef08a"/><ellipse cx="44.8" cy="29" rx="2.5" ry="1.1" transform="rotate(-35 44.8 29)" fill="#fef08a"/><ellipse cx="43.2" cy="34" rx="2.4" ry="1.1" transform="rotate(-35 43.2 34)" fill="#fde68a"/></g><path d="M15.5 39 H23.5 Q22 43 19.5 43 Q17 43 15.5 39 Z" fill="#fb923c"/><path d="M19.5 33 Q21.5 36.2 19.5 38.5 Q17.5 36.2 19.5 33 Z" fill="#fef08a"/></g>';
    case 'tula': return '<g><path d="M22 49 H42 L39 45 H25 Z" fill="#fde68a" stroke="#b45309" stroke-width="0.9"/><line x1="32" y1="16" x2="32" y2="45" stroke="#fef08a" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="15" r="3" fill="#fbbf24" stroke="#fffbeb" stroke-width="1"/><path d="M13 21 Q32 16 51 21" fill="none" stroke="#fde68a" stroke-width="2.8" stroke-linecap="round"/><circle cx="13" cy="21" r="2" fill="#fbbf24"/><circle cx="51" cy="21" r="2" fill="#fbbf24"/><g stroke="#e0f2fe" stroke-width="1.2"><line x1="13" y1="22" x2="8.5" y2="35.5"/><line x1="13" y1="22" x2="17.5" y2="35.5"/></g><path d="M7.5 35.5 H18.5 Q17.5 41 13 41 Q8.5 41 7.5 35.5 Z" fill="#fde68a" stroke="#b45309" stroke-width="0.9"/><g stroke="#e0f2fe" stroke-width="1.2"><line x1="51" y1="22" x2="46.5" y2="35.5"/><line x1="51" y1="22" x2="55.5" y2="35.5"/></g><path d="M45.5 35.5 H56.5 Q55.5 41 51 41 Q46.5 41 45.5 35.5 Z" fill="#fde68a" stroke="#b45309" stroke-width="0.9"/><circle cx="32" cy="19.5" r="2.2" fill="#38bdf8" stroke="#fff" stroke-width="0.9"/></g>';
    case 'brishchik': return '<g><g stroke="#fda4af" stroke-width="1.8" stroke-linecap="round" fill="none"><path d="M27 32 L18 30 L15 34"/><path d="M27 36 L17 37 L14 42"/><path d="M28 40 L19 43 L17 48"/><path d="M37 32 L46 30 L49 34"/><path d="M37 36 L47 37 L50 42"/></g><path d="M27 25 C22 20, 18 16, 22 12 C23.5 15, 23 17, 25.5 16.5 C25 14, 26.5 12, 28 12.5 C29 16, 28.5 21, 27 25 Z" fill="#fbbf24" stroke="#fff1f2" stroke-width="0.8"/><path d="M37 25 C42 20, 46 16, 42 12 C40.5 15, 41 17, 38.5 16.5 C39 14, 37.5 12, 36 12.5 C35 16, 35.5 21, 37 25 Z" fill="#fbbf24" stroke="#fff1f2" stroke-width="0.8"/><g fill="#f59e0b" stroke="#fff1f2" stroke-width="0.8"><ellipse cx="32" cy="27" rx="5.5" ry="4.5"/><ellipse cx="32" cy="33" rx="6" ry="3.5"/><ellipse cx="32" cy="38.5" rx="5.2" ry="3.2"/><ellipse cx="32.5" cy="43.5" rx="4.2" ry="2.8"/></g><path d="M33 45 C39 50, 49 47, 48 37 C47.5 31, 43 28, 41 25" fill="none" stroke="#fde68a" stroke-width="3.6" stroke-linecap="round"/><path d="M41 25 L36.5 20.5 L42.5 22 Z" fill="#fef08a"/><circle cx="30" cy="25.5" r="1" fill="#4c0519"/><circle cx="34" cy="25.5" r="1" fill="#4c0519"/></g>';
    case 'dhanu': return '<g><line x1="16" y1="22" x2="42" y2="48" stroke="#fef3c7" stroke-width="1.5"/><path d="M15 21 C31 12, 52 33, 43 49" fill="none" stroke="#fde68a" stroke-width="4.2" stroke-linecap="round"/><path d="M15 21 C31 12, 52 33, 43 49" fill="none" stroke="#b45309" stroke-width="1.2" stroke-linecap="round"/><line x1="14" y1="50" x2="48" y2="16" stroke="#fffbeb" stroke-width="2.8" stroke-linecap="round"/><path d="M51 13 L40 16.5 L47.5 24 Z" fill="#fde68a" stroke="#92400e" stroke-width="0.9"/><path d="M14 50 L12 43 L18 46 Z" fill="#fb7185"/><path d="M14 50 L21 52 L18 46 Z" fill="#fb923c"/><circle cx="49" cy="15" r="2.2" fill="#fef9c3" opacity="0.7"/></g>';
    case 'makar': return '<g><path d="M34 39 C43 42, 52 37, 49 28 C47 22, 41 24, 42 29 C43 32, 46 31, 45 28" fill="none" stroke="#5eead4" stroke-width="4.2" stroke-linecap="round"/><path d="M47 25 L54 19 L51 28 L55 32 L47 29 Z" fill="#99f6e4"/><path d="M17 34 C19 29, 31 28, 36 36 C36 42, 26 45, 20 42 Z" fill="#fef3c7" stroke="#0f766e" stroke-width="1"/><path d="M21 41 L18 49 M26 42 L25 49" stroke="#fde68a" stroke-width="2.8" stroke-linecap="round"/><path d="M22 30 C18 22, 24 14, 30 16" fill="none" stroke="#fcd34d" stroke-width="2.8" stroke-linecap="round"/><path d="M26 30 C24 22, 29 16, 33 17" fill="none" stroke="#fde68a" stroke-width="2.2" stroke-linecap="round"/><path d="M13 33 L19 25 L26 27 L25 36 L17 38 Z" fill="#fffbeb" stroke="#0f766e" stroke-width="0.9"/><circle cx="19.5" cy="29.5" r="1.3" fill="#0f172a"/><path d="M16 37 L14 41.5 L18.5 39 Z" fill="#fde68a"/></g>';
    case 'kumbha': return '<g><path d="M36 22 Q45 24 46 34 T48 48" fill="none" stroke="#7dd3fc" stroke-width="3.2" stroke-linecap="round"/><path d="M39 24 Q49 27 50 37 T52 47" fill="none" stroke="#e0f2fe" stroke-width="1.6" stroke-linecap="round"/><path d="M14 48 Q20 45 26 48 T38 48 T50 48" fill="none" stroke="#bae6fd" stroke-width="1.8" stroke-linecap="round"/><path d="M18 52 Q24 49 30 52 T42 52" fill="none" stroke="#7dd3fc" stroke-width="1.4" stroke-linecap="round"/><path d="M23 19 H37 L35 25 H25 Z" fill="#fbbf24" stroke="#92400e" stroke-width="0.9"/><ellipse cx="30" cy="18.5" rx="8" ry="2.6" fill="#fde68a" stroke="#b45309" stroke-width="0.9"/><circle cx="30" cy="35" r="11.5" fill="#f59e0b" stroke="#fef3c7" stroke-width="1.1"/><path d="M19.5 34 Q30 39 40.5 34" fill="none" stroke="#fef08a" stroke-width="2.2"/><circle cx="30" cy="39.5" r="2" fill="#dc2626"/><path d="M26 17 Q22 11 19 15 Q22 18 26 17 Z" fill="#4ade80"/><path d="M28 16 Q29 10 25 11 Q26 15 28 16 Z" fill="#22c55e"/></g>';
    default: return '<g><circle cx="32" cy="32" r="20" fill="none" stroke="#93c5fd" stroke-width="1" stroke-dasharray="2.5 3.5" opacity="0.6"/><path d="M17 31 C18 18, 32 13, 42 20 C35 23, 27 28, 22 36 Z" fill="#fbbf24" stroke="#fffbeb" stroke-width="1"/><path d="M18 30 L11 33 L15 39 L21 35 Z" fill="#f59e0b" stroke="#fde68a" stroke-width="0.8"/><circle cx="35.5" cy="19.5" r="1.4" fill="#1e295d"/><path d="M24 19 L27 12.5 L31 16.5 Z" fill="#fde68a"/><path d="M47 33 C46 46, 32 51, 22 44 C29 41, 37 36, 42 28 Z" fill="#7dd3fc" stroke="#eff6ff" stroke-width="1"/><path d="M46 34 L53 31 L49 25 L43 29 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="0.8"/><circle cx="28.5" cy="44.5" r="1.4" fill="#1e295d"/><path d="M40 45 L37 51.5 L33 47.5 Z" fill="#bae6fd"/><circle cx="32" cy="32" r="2.2" fill="#fff" opacity="0.85"/><circle cx="27" cy="35" r="1.2" fill="#e0f2fe" opacity="0.7"/><circle cx="37" cy="29" r="1.2" fill="#fef08a" opacity="0.7"/></g>';
  }
}
function rashiMedallionSvg(id, sz, cls) {
  const pal = RASHI_PAL[id] || RASHI_PAL.mesh;
  const g1 = 'zmBg' + (++_svgId), g2 = 'zmSh' + (++_svgId);
  return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 64 64" class="rashi-med ' + (cls || '') + '" aria-hidden="true">' +
    '<defs><radialGradient id="' + g1 + '" cx="35%" cy="28%" r="72%"><stop offset="0%" stop-color="' + pal[1] + '"/><stop offset="100%" stop-color="' + pal[0] + '"/></radialGradient>' +
    '<radialGradient id="' + g2 + '" cx="50%" cy="18%" r="55%"><stop offset="0%" stop-color="' + pal[4] + '" stop-opacity="0.28"/><stop offset="100%" stop-color="' + pal[4] + '" stop-opacity="0"/></radialGradient></defs>' +
    '<circle cx="32" cy="32" r="30.5" fill="url(#' + g1 + ')" stroke="' + pal[2] + '" stroke-width="2"/>' +
    '<circle cx="32" cy="32" r="27" fill="none" stroke="' + pal[3] + '" stroke-width="0.9" stroke-dasharray="2 2.4" opacity="0.7"/>' +
    '<circle cx="32" cy="32" r="29" fill="url(#' + g2 + ')"/>' +
    '<circle cx="14" cy="18" r="1" fill="#fef3c7" opacity="0.75"/><circle cx="50" cy="17" r="0.9" fill="#fff" opacity="0.7"/><circle cx="15" cy="46" r="0.8" fill="#fef08a" opacity="0.6"/><circle cx="49" cy="46" r="0.9" fill="#e0f2fe" opacity="0.6"/>' +
    rashiArt(id) + '</svg>';
}

function buildLocPopHtml() {
  const q = locQuery.trim().toLowerCase();
  const list = q ? DATA.locations.filter(c => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q) || c.id.toLowerCase().includes(q)) : DATA.locations;
  const rows = list.length
    ? list.map(c => '<button type="button" class="loc-item ' + (locState.id === c.id ? 'active' : '') + '" data-loc-id="' + c.id + '"><strong>' + c.name + '</strong><span>' + c.region + ' · ' + c.tzLabel + '</span></button>').join('')
    : '<div style="grid-column:1/-1;padding:16px;text-align:center;font-size:12px;color:var(--muted)">কোনো শহর পাওয়া যায়নি।</div>';
  return '<div class="loc-pop-head">' +
    '<button type="button" class="loc-gps-btn" id="locGpsBtn" ' + (locBusy ? 'disabled' : '') + '>' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/></svg>' +
      (locBusy ? 'অবস্থান নির্ণয় হচ্ছে...' : 'বর্তমান লোকেশন নিন (GPS)') +
    '</button>' +
    '<input type="text" class="loc-search" id="locSearch" placeholder="শহর খুঁজুন (যেমন: শিলিগুড়ি, ঢাকা, মুম্বাই)..." value="' + locQuery.replace(/"/g, '&quot;') + '" />' +
    '</div>' +
    (locErr ? '<div class="loc-err">' + locErr + '</div>' : '') +
    '<div class="loc-grid" id="locList">' + rows + '</div>' +
    '<div class="loc-foot"><span>নির্বাচিত: <strong>' + locState.name + '</strong> (' + locState.tzLabel + ')</span><span class="bn-num">' + fmtCoords(locState.lat, locState.lng) + '</span></div>';
}

function applyLocation(newLoc) {
  locState = newLoc;
  saveLoc(newLoc);
  locOpen = false;
  locQuery = '';
  locErr = '';
  locBusy = false;
  updateFooter();
  renderToday();
  renderPanjika();
}

function bindLocEvents() {
  const toggle = document.getElementById('locToggle');
  const pop = document.getElementById('locPop');
  if (toggle && pop) {
    toggle.onclick = (e) => {
      e.stopPropagation();
      locOpen = !locOpen;
      locErr = '';
      pop.classList.toggle('hidden', !locOpen);
      toggle.setAttribute('aria-expanded', String(locOpen));
      if (locOpen) {
        pop.innerHTML = buildLocPopHtml();
        bindLocPopInner();
      }
    };
    if (locOpen) bindLocPopInner();
  }
}

function bindLocPopInner() {
  const pop = document.getElementById('locPop');
  if (!pop) return;
  const gpsBtn = document.getElementById('locGpsBtn');
  if (gpsBtn) {
    gpsBtn.onclick = (e) => {
      e.stopPropagation();
      if (!navigator.geolocation) {
        locErr = 'আপনার ব্রাউজারে লোকেশন সেবা উপলব্ধ নেই। নিচের তালিকা থেকে শহর বেছে নিন।';
        pop.innerHTML = buildLocPopHtml();
        bindLocPopInner();
        return;
      }
      locBusy = true;
      locErr = '';
      pop.innerHTML = buildLocPopHtml();
      bindLocPopInner();
      navigator.geolocation.getCurrentPosition(
        (pos) => { applyLocation(resolveLoc(pos.coords.latitude, pos.coords.longitude)); },
        (err) => {
          locBusy = false;
          locErr = err && err.code === 1
            ? 'লোকেশনের অনুমতি দেওয়া হয়নি। নিচের তালিকা থেকে আপনার শহর বেছে নিন।'
            : 'লোকেশন পাওয়া যায়নি। নিচের তালিকা থেকে শহর বেছে নিন।';
          const curPop = document.getElementById('locPop');
          if (curPop && locOpen) { curPop.innerHTML = buildLocPopHtml(); bindLocPopInner(); }
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }
      );
    };
  }
  const search = document.getElementById('locSearch');
  if (search) {
    search.onclick = (e) => e.stopPropagation();
    search.oninput = (e) => {
      locQuery = e.target.value;
      const listEl = document.getElementById('locList');
      if (!listEl) return;
      const q = locQuery.trim().toLowerCase();
      const list = q ? DATA.locations.filter(c => c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q) || c.id.toLowerCase().includes(q)) : DATA.locations;
      listEl.innerHTML = list.length
        ? list.map(c => '<button type="button" class="loc-item ' + (locState.id === c.id ? 'active' : '') + '" data-loc-id="' + c.id + '"><strong>' + c.name + '</strong><span>' + c.region + ' · ' + c.tzLabel + '</span></button>').join('')
        : '<div style="grid-column:1/-1;padding:16px;text-align:center;font-size:12px;color:var(--muted)">কোনো শহর পাওয়া যায়নি।</div>';
      listEl.querySelectorAll('button[data-loc-id]').forEach(btn => {
        btn.onclick = (ev) => {
          ev.stopPropagation();
          const found = DATA.locations.find(x => x.id === btn.dataset.locId);
          if (found) applyLocation(Object.assign({}, found));
        };
      });
    };
  }
  pop.querySelectorAll('button[data-loc-id]').forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const found = DATA.locations.find(x => x.id === btn.dataset.locId);
      if (found) applyLocation(Object.assign({}, found));
    };
  });
}

function renderToday() {
  const p = getPanjika(todayKey);
  const nowMin = new Date().getHours()*60 + new Date().getMinutes();
  const isDay = nowMin >= p.s.sr && nowMin <= p.s.ss;
  const phase = p.isSpecial === 'পূর্ণিমা' ? 0.5 : p.isSpecial === 'অমাবস্যা' ? 0 : (p.paksha === 'শুক্লপক্ষ' ? 0.25 : 0.75);
  document.getElementById('todayCard').innerHTML =
    '<div class="today-meta">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">' +
        '<strong style="color:var(--sindur)">আজকের পঞ্জিকা ও দিনপঞ্জি</strong>' +
        '<span class="loc-wrap">' +
          '<button type="button" class="loc-btn" id="locToggle" aria-expanded="' + String(locOpen) + '">' +
            '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#b91c1c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' +
            '<span>' + locState.name + '</span><span style="color:var(--faint);font-weight:600">(' + locState.tzLabel + ')</span><span style="font-size:10px;color:var(--muted)">▾</span>' +
          '</button>' +
          '<div id="locPop" class="loc-pop ' + (locOpen ? '' : 'hidden') + '">' + (locOpen ? buildLocPopHtml() : '') + '</div>' +
        '</span>' +
        '· <strong style="color:var(--brass)">' + p.bn.season + ' কাল</strong>' +
      '</div>' +
      '<div style="color:var(--indigo-deep);font-weight:600">এখন ' + fmtTime(nowMin) + '</div>' +
    '</div>' +
    '<div class="today-grid fade-up"><div><div class="today-bn">' + p.bn.formatted + '</div><div style="margin-top:6px"><strong>' + p.weekday + '</strong> · <span class="today-en">' + p.en + '</span></div>' +
    (p.events.length ? '<div style="margin-top:8px;color:var(--sindur);font-weight:600">' + p.events.map(e => e.label).join(' · ') + '</div>' : '') +
    '<dl class="metrics">' +
    '<div class="metric sun" style="display:flex;align-items:center;gap:8px">' + sunriseSvg(28) + '<div><dt>সূর্যোদয়</dt><dd>' + fmtTime(p.s.sr) + '</dd></div></div>' +
    '<div class="metric sunset" style="display:flex;align-items:center;gap:8px">' + sunsetSvg(28) + '<div><dt>সূর্যাস্ত</dt><dd>' + fmtTime(p.s.ss) + '</dd></div></div>' +
    '<div class="metric moon"><dt>তিথি</dt><dd>' + p.tithi + ' (' + p.paksha + ')</dd></div>' +
    '<div class="metric rahu"><dt style="color:var(--sindur)">রাহু কাল</dt><dd style="color:var(--sindur)">' + p.rahu + '</dd></div>' +
    '</dl></div>' +
    '<div class="sky-box ' + (isDay ? '' : 'night') + '"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
    '<div style="display:flex;align-items:center;gap:6px">' + sunSvg(42) + '<div><div style="font-size:11px;opacity:.85">সূর্য</div><strong style="font-size:13px">' + (isDay ? 'আকাশে উদিত' : 'অস্তাচলে') + '</strong></div></div>' +
    '<div style="display:flex;align-items:center;gap:6px;text-align:right"><div><div style="font-size:11px;opacity:.85">চাঁদ · ' + p.paksha + '</div><strong style="font-size:13px">' + p.tithi + '</strong></div>' + moonSvg(44, phase, true) + '</div></div>' +
    '<div style="display:flex;justify-content:space-between;margin-top:16px;padding-top:10px;border-top:1px dashed rgba(255,255,255,0.35);font-size:12px"><span>সূর্যোদয় ' + fmtTime(p.s.sr) + '</span><span>সূর্যাস্ত ' + fmtTime(p.s.ss) + '</span></div></div></div>';
  bindLocEvents();
}

function renderCalendar() {
  renderPicker();
  const pages = getMonthPages(activeYear);
  const m = pages[currentMonth] || pages[0];
  document.getElementById('calTitle').textContent = m.month + ' ' + m.yearBn;
  document.getElementById('calEnSub').textContent = m.enSpan + ' · ' + m.season + ' কাল';

  const startWd = parseKey(m.startKey).getDay();
  let html = '';
  for (let b = 0; b < startWd; b++) html += '<div class="day-cell blank"></div>';
  const monthEvs = getEventsRange(m.startKey, m.endKey);
  for (let i = 0; i < m.lengthDays; i++) {
    const k = addDays(m.startKey, i);
    const dt = parseKey(k);
    const wd = dt.getDay();
    const enD = dt.getDate();
    const enM = DATA.englishMonths[dt.getMonth()].slice(0, 3);
    const evs = monthEvs.filter(e => e.date === k);
    const isRed = wd === 0 || evs.some(e => e.type !== 'observance');
    const hasObs = evs.some(e => e.type === 'observance');
    const cls = ['day-cell'];
    if (k === selectedKey) cls.push('selected');
    else if (k === todayKey) cls.push('today');
    else if (evs.some(e => e.type !== 'observance')) cls.push('holiday');
    html += '<button class="' + cls.join(' ') + '" data-date="' + k + '">' +
      '<div class="day-top"><span class="day-bn-big ' + (isRed ? 'red' : '') + '">' + bn(i + 1) + '</span>' + (hasObs ? '<span class="dot-obs"></span>' : '') + '</div>' +
      (evs.length ? '<div class="day-ev">' + cleanName(evs[0].name) + '</div>' : '') +
      '<div class="day-bot"><span style="font-size:10px;color:var(--brass)">' + (k === todayKey ? 'আজ' : '') + '</span><span class="day-en-sm">' + (i === 0 || enD === 1 ? enM + ' ' + enD : enD) + '</span></div></button>';
  }
  const container = document.getElementById('calendarDays');
  container.innerHTML = html;
  container.querySelectorAll('button[data-date]').forEach(btn => {
    btn.addEventListener('click', () => { selectedKey = btn.dataset.date; renderCalendar(); renderPanjika(); });
  });
  renderMonthEvents();
}

function renderPanjika() {
  const p = getPanjika(selectedKey);
  const phase = p.isSpecial === 'পূর্ণিমা' ? 0.5 : p.isSpecial === 'অমাবস্যা' ? 0 : (p.paksha === 'শুক্লপক্ষ' ? 0.25 : 0.75);
  document.getElementById('panjikaPanel').innerHTML =
    '<div class="panjika-head" style="position:relative;overflow:hidden"><svg viewBox="0 0 240 80" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" aria-hidden="true"><circle cx="28" cy="18" r="1.2" fill="#fef3c7" class="twinkle"/><circle cx="150" cy="14" r="1" fill="#e0e7ff" class="twinkle-d"/><circle cx="192" cy="58" r="1.2" fill="#fde68a" class="twinkle"/></svg><div style="position:relative;z-index:1"><div style="font-size:11px;color:#fde68a">পঞ্জিকার বিবরণ · ' + locState.name + ' (' + locState.tzLabel + ')</div>' +
    '<div class="bn-num" style="font-size:26px;font-weight:800;margin-top:2px;color:#fff">' + p.bn.formatted + '</div>' +
    '<div style="font-size:13px;color:#e0e7ff">' + p.weekday + ' · <span class="en-num">' + p.en + '</span> · ' + p.bn.season + '</div></div><div style="position:relative;z-index:1">' + moonSvg(56, phase, true) + '</div></div>' +
    '<div class="panjika-body fade-up">' +
    (p.events.length ? '<div style="padding:10px;background:#fef3c7;border:1px solid #fde68a;border-radius:8px;margin-bottom:10px">' + p.events.map(e => '<div style="font-weight:600;color:' + (e.type==='observance'?'var(--indigo)':'var(--sindur)') + '">' + e.label + '</div>').join('') + '</div>' : '') +
    '<div class="kv"><span style="display:inline-flex;align-items:center;gap:8px;color:var(--brass)">' + sunriseSvg(26) + 'সূর্যোদয়</span><strong>' + fmtTime(p.s.sr) + '</strong></div>' +
    '<div class="kv"><span style="display:inline-flex;align-items:center;gap:8px;color:#c2410c">' + sunsetSvg(26) + 'সূর্যাস্ত</span><strong>' + fmtTime(p.s.ss) + '</strong></div>' +
    '<div class="kv"><span>দিনমান</span><strong>' + fmtDur(p.s.dayLen) + '</strong></div>' +
    '<div class="kv"><span>রাত্রিমান</span><strong>' + fmtDur(p.s.nightLen) + '</strong></div>' +
    '<div class="kv" style="flex-direction:column;align-items:stretch;gap:6px"><div style="display:flex;justify-content:space-between;gap:12px"><span style="color:var(--indigo-deep)">তিথি ও পক্ষ</span><strong>' + p.tithi + ' (' + p.paksha + ')' + (p.isSpecial ? ' · ' + p.isSpecial : '') + '</strong></div><div style="height:6px;background:#e5d8c3;border-radius:99px;overflow:hidden"><div class="shimmer-bar" style="height:100%;width:' + Math.round(phase*100 || 8) + '%;background:linear-gradient(90deg,#1e3a8a,#4f46e5,#f59e0b)"></div></div></div>' +
    '<div class="kv"><span>নক্ষত্র</span><strong>' + p.nakshatra + '</strong></div>' +
    '<div class="kv"><span>যোগ</span><strong>' + p.yoga + '</strong></div>' +
    '<div class="kv"><span style="display:inline-flex;align-items:center;gap:8px;color:var(--emerald)">' + yogaSvg('brahma') + 'ব্রাহ্ম মুহূর্ত</span><strong>' + p.brahma + '</strong></div>' +
    '<div class="kv"><span style="display:inline-flex;align-items:center;gap:8px;color:var(--emerald)">' + yogaSvg('abhijit') + 'অভিজিৎ মুহূর্ত</span><strong>' + p.abhijit + '</strong></div>' +
    '<div class="kv"><span style="display:inline-flex;align-items:center;gap:8px;color:var(--brass)">' + yogaSvg('amrit') + 'অমৃতযোগ</span><strong style="color:var(--brass)">' + p.amrit + '</strong></div>' +
    '<div class="kv"><span style="display:inline-flex;align-items:center;gap:8px;color:var(--indigo)">' + yogaSvg('mahendra') + 'মাহেন্দ্রযোগ</span><strong>' + p.mahendra + '</strong></div>' +
    '<div class="kv"><span style="display:inline-flex;align-items:center;gap:8px;color:var(--sindur)">' + yogaSvg('rahu') + 'রাহু কাল</span><strong style="color:var(--sindur)">' + p.rahu + '</strong></div>' +
    '<div class="bn-num" style="margin-top:10px;padding-top:10px;border-top:1px dashed var(--line);font-size:11px;color:var(--faint)">অবস্থান: ' + locState.name + ' (' + fmtCoords(locState.lat, locState.lng) + ' · ' + locState.tzLabel + ')</div>' +
    '</div>';
}

function evLeafHtml(e, attr) {
  const b = getBnDate(e.date);
  const wd = DATA.weekdaysFull[parseKey(e.date).getDay()];
  const isObs = e.type === 'observance';
  const tag = e.type === 'holiday' ? 'ছুটি' : e.type === 'festival' ? 'উৎসব' : 'বিশেষ দিন';
  return '<li><button class="ev-row" ' + attr + '="' + e.date + '">' +
    '<div class="date-leaf ' + (isObs ? 'obs' : '') + '"><div class="date-leaf-m">' + b.month + '</div><div class="date-leaf-d">' + b.dayBn + '</div></div>' +
    '<div class="ev-info"><div class="ev-title">' + cleanName(e.name) + '</div>' +
    '<div class="ev-sub"><span>' + wd + '</span><span>·</span><span class="bn-num">' + b.yearBn + ' বঙ্গাব্দ</span><span>·</span><span class="en-num" style="font-weight:600">' + enDate(e.date) + '</span></div></div>' +
    '<span class="ev-tag ' + (isObs ? 'obs' : '') + '">' + tag + '</span></button></li>';
}

function renderMonthEvents() {
  const pages = getMonthPages(activeYear);
  const m = pages[currentMonth] || pages[0];
  const evs = getEventsRange(m.startKey, m.endKey);
  document.getElementById('monthEventsSection').innerHTML =
    '<div class="ev-month-hd"><h3>' + m.month + ' ' + m.yearBn + ' মাসের উৎসব ও ছুটি</h3><span class="bn-num" style="font-size:12px;font-weight:600;color:var(--muted)">মোট ' + bn(evs.length) + 'টি দিন</span></div>' +
    (evs.length ? '<ul class="ev-list">' + evs.map(e => evLeafHtml(e, 'data-jump')).join('') + '</ul>' : '<div style="padding:20px;font-size:14px;color:var(--muted)">এই মাসে কোনো নির্ধারিত ছুটি বা উৎসব নেই।</div>');
  document.querySelectorAll('button[data-jump]').forEach(btn => {
    btn.addEventListener('click', () => { selectedKey = btn.dataset.jump; renderCalendar(); renderPanjika(); });
  });
}

function renderRashifal() {
  const r = DATA.rashis[rashiIdx];
  const prng = rng(hashStr(rashifalKey + '|' + r.id + '|panjika2027'));
  const pick = (arr) => arr[Math.floor(prng() * arr.length)];
  const b = getBnDate(rashifalKey);
  document.getElementById('rashifalCard').innerHTML =
    '<div class="cal-head night"><div style="display:flex;align-items:center;gap:12px">' + sunSvg(36) + moonSvg(34, 0.35, true) + '<div><div style="font-size:12px;color:#fde68a">সাধারণ দৈনিক রাশিফল · ' + locState.name + '</div><div class="bn-num" style="font-size:24px;font-weight:800;color:#fff">' + b.formatted + ' · <span class="en-num" style="font-size:14px;color:#fde68a">' + enDate(rashifalKey) + '</span></div></div></div>' +
    '<div class="cal-controls"><button id="rPrev">‹</button><button id="rToday" style="background:#fcd34d;color:#2b1d14;font-weight:700">আজ</button><button id="rNext">›</button></div></div>' +
    '<div class="rashi-grid">' + DATA.rashis.map((item, i) => '<button class="rashi-btn ' + (i===rashiIdx?'active':'') + '" data-rashi="' + i + '">' + rashiMedallionSvg(item.id, 44) + '<span>' + item.name + '</span></button>').join('') + '</div>' +
    '<div class="rashi-hero fade-up"><div class="rashi-hero-left">' + rashiMedallionSvg(r.id, 74, 'moon-float') + '<div><h3 style="font-family:var(--font-display);font-size:26px;font-weight:800;line-height:1.15">' + r.name + ' রাশি</h3><div style="font-size:12.5px;color:var(--muted);margin-top:3px">অধিপতি: ' + r.lord + ' · তত্ত্ব: ' + r.element + '</div></div></div><div style="font-size:14px;padding:8px 14px;border:1px solid var(--line);border-radius:9px;background:#fff">শুভ রং: <strong>' + pick(COLORS) + '</strong> · শুভ সংখ্যা: <strong class="bn-num" style="color:var(--sindur);font-size:16px">' + bn(1 + Math.floor(prng()*9)) + '</strong></div></div>' +
    '<div class="rashi-cards fade-up">' +
      '<div class="rc" style="background:#fffbeb"><strong>আজকের সামগ্রিক ফল</strong><p style="color:var(--muted);margin-top:4px">' + pick(G_POOL) + '</p></div>' +
      '<div class="rc" style="background:#ecfdf5"><strong>কর্মজীবন ও অর্থ</strong><p style="color:var(--muted);margin-top:4px">' + pick(C_POOL) + '</p></div>' +
      '<div class="rc" style="background:#fef2f2"><strong>ভালোবাসা ও পরিবার</strong><p style="color:var(--muted);margin-top:4px">' + pick(L_POOL) + '</p></div>' +
      '<div class="rc" style="background:#eff6ff"><strong>স্বাস্থ্য</strong><p style="color:var(--muted);margin-top:4px">' + pick(H_POOL) + '</p></div>' +
    '</div>';
  document.getElementById('rPrev').onclick = () => { rashifalKey = addDays(rashifalKey, -1); renderRashifal(); };
  document.getElementById('rToday').onclick = () => { rashifalKey = todayKey; renderRashifal(); };
  document.getElementById('rNext').onclick = () => { rashifalKey = addDays(rashifalKey, 1); renderRashifal(); };
  document.querySelectorAll('button[data-rashi]').forEach(btn => {
    btn.onclick = () => { rashiIdx = Number(btn.dataset.rashi); renderRashifal(); };
  });
}

let evFilter = 'all';
function renderAllEvents() {
  const pages = getMonthPages(activeYear);
  const filtered = getEventsForYear(activeYear).filter(e => evFilter === 'all' || e.type === evFilter);
  const groupsHtml = pages.map(m => {
    const items = filtered.filter(e => e.date >= m.startKey && e.date <= m.endKey);
    if (!items.length) return '';
    return '<div class="ev-month-hd"><div style="display:flex;flex-wrap:wrap;gap:10px;align-items:baseline"><h3>' + m.month + ' ' + m.yearBn + '</h3><span class="en-num" style="font-size:12px;font-weight:600;color:var(--muted)">' + m.enSpan + '</span></div><span class="bn-num" style="font-size:12px;font-weight:600;color:var(--muted)">' + bn(items.length) + 'টি দিন</span></div>' +
      '<ul class="ev-list">' + items.map(e => evLeafHtml(e, 'data-alljump')).join('') + '</ul>';
  }).join('');
  document.getElementById('allEventsCard').innerHTML =
    '<div class="cal-head"><div><div class="bn-num" style="font-size:12px;color:#fde68a">পশ্চিমবঙ্গ · ' + bn(activeYear - 594) + '–' + bn(activeYear - 593) + ' বঙ্গাব্দ</div>' +
    '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:2px"><strong class="bn-num" style="font-family:var(--font-display);font-size:24px;color:#fff"><span class="en-num" style="font-weight:700">' + activeYear + '</span> সালের ছুটি ও উৎসব</strong>' +
    '<span style="display:inline-flex;gap:4px"><button type="button" id="evYrPrev" style="height:30px;padding:0 9px;border:1px solid rgba(255,255,255,0.3);border-radius:6px;background:rgba(255,255,255,0.14);color:#fff;cursor:pointer">‹</button><button type="button" id="evYrNext" style="height:30px;padding:0 9px;border:1px solid rgba(255,255,255,0.3);border-radius:6px;background:rgba(255,255,255,0.14);color:#fff;cursor:pointer">›</button></span></div>' +
    '<div class="bn-num" style="font-size:12px;color:#fef3c7;margin-top:2px">মোট ' + bn(filtered.length) + 'টি দিন</div></div>' +
    '<div class="ev-filters">' + [['all','সব দিন'],['holiday','ছুটি'],['festival','উৎসব'],['observance','বিশেষ দিন']].map(f => '<button data-evf="' + f[0] + '" class="' + (evFilter===f[0]?'active':'') + '">' + f[1] + '</button>').join('') + '</div></div>' +
    (groupsHtml || '<div style="padding:28px;text-align:center;color:var(--muted)">কোনো দিন পাওয়া যায়নি।</div>');
  document.getElementById('evYrPrev').onclick = () => setActiveYear(activeYear - 1);
  document.getElementById('evYrNext').onclick = () => setActiveYear(activeYear + 1);
  document.querySelectorAll('button[data-evf]').forEach(btn => {
    btn.onclick = () => { evFilter = btn.dataset.evf; renderAllEvents(); };
  });
  document.querySelectorAll('button[data-alljump]').forEach(btn => {
    btn.onclick = () => {
      selectedKey = btn.dataset.alljump;
      activeYear = Number(selectedKey.slice(0, 4)) || activeYear;
      currentMonth = getBnMonthIdx(selectedKey, activeYear);
      updateFooter();
      switchTab('calendar');
      renderCalendar(); renderPanjika();
    };
  });
}

function switchTab(tab) {
  ['calendar','rashifal','events'].forEach(t => document.getElementById('tab-' + t).classList.toggle('hidden', t !== tab));
  document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
}
document.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
document.getElementById('prevMonth').onclick = () => {
  if (currentMonth > 0) { currentMonth--; renderCalendar(); }
  else { activeYear = Math.max(1950, activeYear - 1); currentMonth = 11; updateFooter(); renderCalendar(); renderAllEvents(); }
};
document.getElementById('nextMonth').onclick = () => {
  if (currentMonth < 12) { currentMonth++; renderCalendar(); }
  else { activeYear = Math.min(2100, activeYear + 1); currentMonth = 1; updateFooter(); renderCalendar(); renderAllEvents(); }
};
document.getElementById('pickerToggle').onclick = (e) => {
  e.stopPropagation();
  document.getElementById('pickerPop').classList.toggle('hidden');
};
document.addEventListener('click', (e) => {
  const pop = document.getElementById('pickerPop');
  if (pop && !pop.contains(e.target) && e.target.id !== 'pickerToggle') pop.classList.add('hidden');
  const lpop = document.getElementById('locPop');
  const lbtn = document.getElementById('locToggle');
  if (locOpen && lpop && lbtn && !lpop.contains(e.target) && !lbtn.contains(e.target)) {
    locOpen = false;
    lpop.classList.add('hidden');
    lbtn.setAttribute('aria-expanded', 'false');
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const pop = document.getElementById('pickerPop');
    if (pop) pop.classList.add('hidden');
    if (locOpen) {
      locOpen = false;
      const lpop = document.getElementById('locPop');
      const lbtn = document.getElementById('locToggle');
      if (lpop) lpop.classList.add('hidden');
      if (lbtn) lbtn.setAttribute('aria-expanded', 'false');
    }
  }
});
document.getElementById('btnTodayTop').onclick = () => {
  todayKey = toKey(new Date());
  activeYear = Number(todayKey.slice(0, 4)) || new Date().getFullYear();
  currentMonth = getBnMonthIdx(todayKey, activeYear);
  selectedKey = todayKey;
  rashifalKey = todayKey;
  updateFooter();
  renderToday(); renderCalendar(); renderPanjika(); renderRashifal(); renderAllEvents();
  switchTab('calendar');
};
document.getElementById('closeStickyAd').onclick = () => document.getElementById('stickyAd').classList.add('hidden');

function scheduleMidnightRefresh() {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 250);
  setTimeout(() => {
    const newKey = toKey(new Date());
    if (newKey !== todayKey) {
      const oldYr = Number(todayKey.slice(0, 4));
      const newYr = Number(newKey.slice(0, 4));
      todayKey = newKey;
      rashifalKey = newKey;
      selectedKey = newKey;
      if (activeYear === oldYr) activeYear = newYr;
      currentMonth = getBnMonthIdx(newKey, activeYear);
      updateFooter();
      renderToday(); renderCalendar(); renderPanjika(); renderRashifal(); renderAllEvents();
    }
    scheduleMidnightRefresh();
  }, Math.max(1000, next.getTime() - now.getTime()));
}

updateFooter();
renderToday(); renderCalendar(); renderPanjika(); renderRashifal(); renderAllEvents();
setInterval(() => { if (!locOpen) renderToday(); }, 60000);
scheduleMidnightRefresh();
</script>
</body>
</html>`;
}

export function downloadStandaloneHtml(): void {
  const html = buildStandaloneHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'bangla-panjika.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
