import { useId } from 'react';

interface ZodiacGlyphProps {
  id: string;
  className?: string;
}

/** Element-based warm Bengali Panjika medallion palettes */
const RASHI_PALETTES: Record<
  string,
  { bg1: string; bg2: string; rim: string; ring: string; glow: string }
> = {
  // অগ্নি (Fire) — Sindur Crimson & Saffron Gold
  mesh: { bg1: '#991b1b', bg2: '#ea580c', rim: '#fde68a', ring: '#fbbf24', glow: '#fef3c7' },
  singha: { bg1: '#92400e', bg2: '#dc2626', rim: '#fef08a', ring: '#f59e0b', glow: '#fffbeb' },
  dhanu: { bg1: '#7c2d12', bg2: '#d97706', rim: '#fde68a', ring: '#fbbf24', glow: '#fef9c3' },
  // পৃথিবী (Earth) — Deep Bengal Emerald & Brass
  brisha: { bg1: '#065f46', bg2: '#0f766e', rim: '#fde68a', ring: '#f59e0b', glow: '#ecfdf5' },
  kanya: { bg1: '#14532d', bg2: '#047857', rim: '#fef08a', ring: '#d97706', glow: '#f0fdf4' },
  makar: { bg1: '#1e3a34', bg2: '#0f766e', rim: '#fcd34d', ring: '#f59e0b', glow: '#e6f7f0' },
  // বায়ু (Air) — Royal Sapphire & Twilight Sky
  mithun: { bg1: '#1e3a8a', bg2: '#2563eb', rim: '#fde68a', ring: '#93c5fd', glow: '#eff6ff' },
  tula: { bg1: '#1e295d', bg2: '#3b82f6', rim: '#fef08a', ring: '#fbbf24', glow: '#e0f2fe' },
  kumbha: { bg1: '#155e75', bg2: '#1d4ed8', rim: '#fde68a', ring: '#7dd3fc', glow: '#ecfeff' },
  // জল (Water) — Deep Indigo-Plum & Teal
  karkat: { bg1: '#1e1b4b', bg2: '#0e7490', rim: '#fde68a', ring: '#67e8f9', glow: '#ecfeff' },
  brishchik: { bg1: '#4c1d4b', bg2: '#9f1239', rim: '#fde68a', ring: '#fbbf24', glow: '#fff1f2' },
  meen: { bg1: '#1e295d', bg2: '#4338ca', rim: '#fef08a', ring: '#93c5fd', glow: '#e0e7ff' },
};

/** Detailed illustrated artwork body for each of the 12 Bengali zodiac signs */
function ZodiacArtwork({ id }: { id: string }) {
  switch (id) {
    case 'mesh': // মেষ — Horned Golden Ram (ভেড়া / মেষ)
      return (
        <g>
          {/* Ram curly horns */}
          <path
            d="M32 30 C24 19, 13 21, 14 31 C15 38, 22 39, 24 34 C25 31, 22 28, 19.5 30"
            fill="none"
            stroke="#fde68a"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M32 30 C40 19, 51 21, 50 31 C49 38, 42 39, 40 34 C39 31, 42 28, 44.5 30"
            fill="none"
            stroke="#fde68a"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          {/* Inner horn ridges */}
          <path
            d="M27 25 C21 22, 16 25, 17 31 M37 25 C43 22, 48 25, 47 31"
            fill="none"
            stroke="#b45309"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Ears */}
          <ellipse cx="22" cy="34" rx="4.2" ry="2.2" transform="rotate(-20 22 34)" fill="#fef3c7" />
          <ellipse cx="42" cy="34" rx="4.2" ry="2.2" transform="rotate(20 42 34)" fill="#fef3c7" />
          {/* Woolly forehead crest */}
          <path
            d="M24 29 Q27 23 32 25 Q37 23 40 29 Z"
            fill="#fffbeb"
          />
          {/* Ram head */}
          <path
            d="M23 31 C23 28, 41 28, 41 31 L38.5 45 C37.5 49.5, 26.5 49.5, 25.5 45 Z"
            fill="#fffdf5"
            stroke="#b45309"
            strokeWidth="1"
          />
          {/* Snout shading */}
          <path d="M27 42 Q32 45 37 42 L36 47.5 Q32 50 28 47.5 Z" fill="#fde68a" opacity="0.65" />
          {/* Eyes & nose */}
          <circle cx="27.5" cy="36.5" r="1.4" fill="#451a03" />
          <circle cx="36.5" cy="36.5" r="1.4" fill="#451a03" />
          <path d="M29.8 44.2 L32 46 L34.2 44.2" fill="none" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 46 V48" stroke="#78350f" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      );

    case 'brisha': // বৃষ — Noble Sacred Bull (ষাঁড় / বৃষ)
      return (
        <g>
          {/* Sweeping crescent bull horns */}
          <path
            d="M23 29 C14 25, 11 16, 17 13 C18 19, 21 23, 27 25 Z"
            fill="#fef3c7"
            stroke="#b45309"
            strokeWidth="1"
          />
          <path
            d="M41 29 C50 25, 53 16, 47 13 C46 19, 43 23, 37 25 Z"
            fill="#fef3c7"
            stroke="#b45309"
            strokeWidth="1"
          />
          {/* Ears */}
          <path d="M22 31 L14 33.5 L20 37 Z" fill="#fde68a" stroke="#78350f" strokeWidth="0.9" />
          <path d="M42 31 L50 33.5 L44 37 Z" fill="#fde68a" stroke="#78350f" strokeWidth="0.9" />
          {/* Broad shoulders & head */}
          <path
            d="M21 29 C21 24, 43 24, 43 29 L40 44 C39 49.5, 25 49.5, 24 44 Z"
            fill="#fffdf5"
            stroke="#78350f"
            strokeWidth="1.1"
          />
          {/* Tilak / forehead ornament */}
          <path d="M32 27 L34.5 31.5 L32 34 L29.5 31.5 Z" fill="#f59e0b" />
          {/* Eyes */}
          <circle cx="26.8" cy="34.5" r="1.5" fill="#1c1917" />
          <circle cx="37.2" cy="34.5" r="1.5" fill="#1c1917" />
          {/* Wide muzzle */}
          <ellipse cx="32" cy="44" rx="7.5" ry="5" fill="#f5d0a9" stroke="#92400e" strokeWidth="0.9" />
          <ellipse cx="29" cy="43.8" rx="1.2" ry="1.6" fill="#5c2808" />
          <ellipse cx="35" cy="43.8" rx="1.2" ry="1.6" fill="#5c2808" />
          {/* Gold nose ring */}
          <path
            d="M29.5 46.5 A2.8 2.8 0 1 0 34.5 46.5"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Neck garland hint */}
          <path d="M23 48 Q32 53.5 41 48" fill="none" stroke="#f97316" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="3 2" />
        </g>
      );

    case 'mithun': // মিথুন — Classical Twins (যুগল / মিথুন)
      return (
        <g>
          {/* Decorative arch behind twins */}
          <path
            d="M15 48 V26 A17 17 0 0 1 49 26 V48"
            fill="none"
            stroke="#fde68a"
            strokeWidth="1.2"
            strokeDasharray="2 2.5"
            opacity="0.7"
          />
          {/* Left twin */}
          <circle cx="23.5" cy="24" r="5.5" fill="#fef3c7" stroke="#b45309" strokeWidth="0.9" />
          <path d="M19 22.5 C20 17, 27 17, 28 22.5 Q23.5 19.5 19 22.5 Z" fill="#92400e" />
          <path
            d="M15 47 C15 37, 18.5 31.5, 23.5 31.5 C28.5 31.5, 31 36, 31 47 Z"
            fill="#fbbf24"
            stroke="#fef3c7"
            strokeWidth="1"
          />
          {/* Right twin */}
          <circle cx="40.5" cy="24" r="5.5" fill="#fffbeb" stroke="#1e40af" strokeWidth="0.9" />
          <path d="M35.5 23 C36.5 16.5, 44.5 16.5, 45.5 23 Q40.5 19 35.5 23 Z" fill="#1e3a8a" />
          <path
            d="M33 47 C33 36, 35.5 31.5, 40.5 31.5 C45.5 31.5, 49 37, 49 47 Z"
            fill="#60a5fa"
            stroke="#eff6ff"
            strokeWidth="1"
          />
          {/* Center glowing bond star & joined hands */}
          <circle cx="32" cy="40" r="3" fill="#fffbeb" />
          <path d="M32 14 L33.2 17.8 L37 19 L33.2 20.2 L32 24 L30.8 20.2 L27 19 L30.8 17.8 Z" fill="#fde68a" />
        </g>
      );

    case 'karkat': // কর্কট — Red Crab (কাঁকড়া / কর্কট)
      return (
        <g>
          {/* Legs (left & right) */}
          <g stroke="#fca5a5" strokeWidth="2.1" strokeLinecap="round" fill="none">
            <path d="M22 36 L14 39 L12 45" />
            <path d="M23 40 L16 44 L15 49" />
            <path d="M25 43 L20 48 L20 52" />
            <path d="M42 36 L50 39 L52 45" />
            <path d="M41 40 L48 44 L49 49" />
            <path d="M39 43 L44 48 L44 52" />
          </g>
          {/* Big curved pincer claws */}
          <path
            d="M22 31 C14 27, 12 18, 18 14 C19.5 18, 18.5 21, 21.5 21 C20.5 17.5, 22.5 14.5, 25 14 C27 19, 25 25, 22 31 Z"
            fill="#fb7185"
            stroke="#fef3c7"
            strokeWidth="1"
          />
          <path
            d="M42 31 C50 27, 52 18, 46 14 C44.5 18, 45.5 21, 42.5 21 C43.5 17.5, 41.5 14.5, 39 14 C37 19, 39 25, 42 31 Z"
            fill="#fb7185"
            stroke="#fef3c7"
            strokeWidth="1"
          />
          {/* Main crab shell */}
          <ellipse cx="32" cy="37" rx="12.5" ry="9.5" fill="#f43f5e" stroke="#fde68a" strokeWidth="1.2" />
          <path d="M23 36 Q32 30 41 36" fill="none" stroke="#fecdd3" strokeWidth="1.2" opacity="0.7" />
          <path d="M26 40 Q32 43 38 40" fill="none" stroke="#9f1239" strokeWidth="1.1" opacity="0.6" />
          {/* Stalk eyes */}
          <line x1="28.5" y1="28.5" x2="27.5" y2="24" stroke="#fecdd3" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="35.5" y1="28.5" x2="36.5" y2="24" stroke="#fecdd3" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="27.5" cy="23.5" r="2" fill="#fff" />
          <circle cx="27.5" cy="23.5" r="1" fill="#0f172a" />
          <circle cx="36.5" cy="23.5" r="2" fill="#fff" />
          <circle cx="36.5" cy="23.5" r="1" fill="#0f172a" />
        </g>
      );

    case 'singha': // সিংহ — Majestic Golden Lion (সিংহ)
      return (
        <g>
          {/* Radiant layered mane */}
          <path
            d="M32 11 L36.5 16 L43 13.5 L44.5 20.5 L51 22 L48 28.5 L52 34 L46.5 38.5 L47.5 45.5 L40.5 46 L37 52 L32 48.5 L27 52 L23.5 46 L16.5 45.5 L17.5 38.5 L12 34 L16 28.5 L13 22 L19.5 20.5 L21 13.5 L27.5 16 Z"
            fill="#f59e0b"
            stroke="#fef08a"
            strokeWidth="1.1"
          />
          <circle cx="32" cy="32" r="12.5" fill="#d97706" />
          {/* Ears */}
          <circle cx="23.5" cy="22.5" r="3.4" fill="#fde68a" stroke="#92400e" strokeWidth="0.9" />
          <circle cx="40.5" cy="22.5" r="3.4" fill="#fde68a" stroke="#92400e" strokeWidth="0.9" />
          {/* Lion face */}
          <path
            d="M23 26 C23 21, 41 21, 41 26 L39.5 38 C38.5 42.5, 25.5 42.5, 24.5 38 Z"
            fill="#fef3c7"
            stroke="#92400e"
            strokeWidth="0.9"
          />
          {/* Brows & eyes */}
          <path d="M25.5 29.5 Q28 28 30 29.5 M34 29.5 Q36 28 38.5 29.5" fill="none" stroke="#92400e" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="27.8" cy="31.5" r="1.4" fill="#451a03" />
          <circle cx="36.2" cy="31.5" r="1.4" fill="#451a03" />
          {/* Nose & whiskers */}
          <path d="M29.2 35.8 L32 38.5 L34.8 35.8 Q32 34.8 29.2 35.8 Z" fill="#78350f" />
          <path d="M32 38.5 V40.5 M29 41 Q32 42.5 35 41" fill="none" stroke="#78350f" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      );

    case 'kanya': // কন্যা — Maiden holding Golden Wheat (কন্যা)
      return (
        <g>
          {/* Halo ring behind maiden */}
          <circle cx="32" cy="22" r="10.5" fill="none" stroke="#fde68a" strokeWidth="1.2" opacity="0.65" />
          {/* Long flowing hair */}
          <path d="M24 23 C22 15, 42 15, 40 23 L42 36 C42 38, 36 37, 36 34 L28 34 C28 37, 22 38, 22 36 Z" fill="#451a03" />
          {/* Face */}
          <circle cx="32" cy="23.5" r="6.2" fill="#fde6c4" stroke="#b45309" strokeWidth="0.8" />
          {/* Bindi */}
          <circle cx="32" cy="21.8" r="1" fill="#dc2626" />
          {/* Graceful saree / robe */}
          <path
            d="M21 49 C22 37, 26 32, 32 32 C38 32, 42 37, 43 49 Z"
            fill="#fde68a"
            stroke="#fffbeb"
            strokeWidth="1"
          />
          <path d="M26 34 L38 49" stroke="#f59e0b" strokeWidth="3.2" opacity="0.65" />
          {/* Golden wheat stalk held on right */}
          <g stroke="#fef08a" strokeWidth="1.4" strokeLinecap="round">
            <path d="M41 48 Q45 35 47 20" fill="none" />
            <ellipse cx="46.5" cy="24" rx="2.4" ry="1.1" transform="rotate(-35 46.5 24)" fill="#fef08a" />
            <ellipse cx="44.8" cy="29" rx="2.5" ry="1.1" transform="rotate(-35 44.8 29)" fill="#fef08a" />
            <ellipse cx="43.2" cy="34" rx="2.4" ry="1.1" transform="rotate(-35 43.2 34)" fill="#fde68a" />
          </g>
          {/* Small glowing earthen diya/lamp on left */}
          <path d="M15.5 39 H23.5 Q22 43 19.5 43 Q17 43 15.5 39 Z" fill="#fb923c" />
          <path d="M19.5 33 Q21.5 36.2 19.5 38.5 Q17.5 36.2 19.5 33 Z" fill="#fef08a" />
        </g>
      );

    case 'tula': // তুলা — Golden Balance Scales (দাঁড়িপাল্লা / তুলা)
      return (
        <g>
          {/* Pillar & ornate base */}
          <path d="M22 49 H42 L39 45 H25 Z" fill="#fde68a" stroke="#b45309" strokeWidth="0.9" />
          <line x1="32" y1="16" x2="32" y2="45" stroke="#fef08a" strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="15" r="3" fill="#fbbf24" stroke="#fffbeb" strokeWidth="1" />
          {/* Horizontal cross beam */}
          <path d="M13 21 Q32 16 51 21" fill="none" stroke="#fde68a" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="13" cy="21" r="2" fill="#fbbf24" />
          <circle cx="51" cy="21" r="2" fill="#fbbf24" />
          {/* Left pan & chains */}
          <g stroke="#e0f2fe" strokeWidth="1.2">
            <line x1="13" y1="22" x2="8.5" y2="35.5" />
            <line x1="13" y1="22" x2="17.5" y2="35.5" />
          </g>
          <path d="M7.5 35.5 H18.5 Q17.5 41 13 41 Q8.5 41 7.5 35.5 Z" fill="#fde68a" stroke="#b45309" strokeWidth="0.9" />
          {/* Right pan & chains */}
          <g stroke="#e0f2fe" strokeWidth="1.2">
            <line x1="51" y1="22" x2="46.5" y2="35.5" />
            <line x1="51" y1="22" x2="55.5" y2="35.5" />
          </g>
          <path d="M45.5 35.5 H56.5 Q55.5 41 51 41 Q46.5 41 45.5 35.5 Z" fill="#fde68a" stroke="#b45309" strokeWidth="0.9" />
          {/* Center pivot jewel */}
          <circle cx="32" cy="19.5" r="2.2" fill="#38bdf8" stroke="#fff" strokeWidth="0.9" />
        </g>
      );

    case 'brishchik': // বৃশ্চিক — Detailed Scorpion (বিছা / বৃশ্চিক)
      return (
        <g>
          {/* Legs */}
          <g stroke="#fda4af" strokeWidth="1.8" strokeLinecap="round" fill="none">
            <path d="M27 32 L18 30 L15 34" />
            <path d="M27 36 L17 37 L14 42" />
            <path d="M28 40 L19 43 L17 48" />
            <path d="M37 32 L46 30 L49 34" />
            <path d="M37 36 L47 37 L50 42" />
          </g>
          {/* Raised front pincers */}
          <path
            d="M27 25 C22 20, 18 16, 22 12 C23.5 15, 23 17, 25.5 16.5 C25 14, 26.5 12, 28 12.5 C29 16, 28.5 21, 27 25 Z"
            fill="#fbbf24"
            stroke="#fff1f2"
            strokeWidth="0.8"
          />
          <path
            d="M37 25 C42 20, 46 16, 42 12 C40.5 15, 41 17, 38.5 16.5 C39 14, 37.5 12, 36 12.5 C35 16, 35.5 21, 37 25 Z"
            fill="#fbbf24"
            stroke="#fff1f2"
            strokeWidth="0.8"
          />
          {/* Segmented body */}
          <g fill="#f59e0b" stroke="#fff1f2" strokeWidth="0.8">
            <ellipse cx="32" cy="27" rx="5.5" ry="4.5" />
            <ellipse cx="32" cy="33" rx="6" ry="3.5" />
            <ellipse cx="32" cy="38.5" rx="5.2" ry="3.2" />
            <ellipse cx="32.5" cy="43.5" rx="4.2" ry="2.8" />
          </g>
          {/* Arched venomous stinger tail */}
          <path
            d="M33 45 C39 50, 49 47, 48 37 C47.5 31, 43 28, 41 25"
            fill="none"
            stroke="#fde68a"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path d="M41 25 L36.5 20.5 L42.5 22 Z" fill="#fef08a" />
          <circle cx="30" cy="25.5" r="1" fill="#4c0519" />
          <circle cx="34" cy="25.5" r="1" fill="#4c0519" />
        </g>
      );

    case 'dhanu': // ধনু — Ornate Golden Bow & Arrow (ধনুক / ধনু)
      return (
        <g>
          {/* Diagonal taut bowstring */}
          <line x1="16" y1="22" x2="42" y2="48" stroke="#fef3c7" strokeWidth="1.5" strokeDasharray="1.5 0" />
          {/* Curved golden bow arc */}
          <path
            d="M15 21 C31 12, 52 33, 43 49"
            fill="none"
            stroke="#fde68a"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M15 21 C31 12, 52 33, 43 49"
            fill="none"
            stroke="#b45309"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          {/* Arrow shaft aimed skyward */}
          <line x1="14" y1="50" x2="48" y2="16" stroke="#fffbeb" strokeWidth="2.8" strokeLinecap="round" />
          {/* Arrowhead */}
          <path d="M51 13 L40 16.5 L47.5 24 Z" fill="#fde68a" stroke="#92400e" strokeWidth="0.9" />
          {/* Arrow fletching feathers */}
          <path d="M14 50 L12 43 L18 46 Z" fill="#fb7185" />
          <path d="M14 50 L21 52 L18 46 Z" fill="#fb923c" />
          {/* Decorative sparkle near tip */}
          <circle cx="49" cy="15" r="2.2" fill="#fef9c3" opacity="0.7" />
        </g>
      );

    case 'makar': // মকর — Mythic Makara / Sea-Goat (মকর)
      return (
        <g>
          {/* Swirled aquatic fishtail */}
          <path
            d="M34 39 C43 42, 52 37, 49 28 C47 22, 41 24, 42 29 C43 32, 46 31, 45 28"
            fill="none"
            stroke="#5eead4"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Tail fin */}
          <path d="M47 25 L54 19 L51 28 L55 32 L47 29 Z" fill="#99f6e4" />
          {/* Goat torso */}
          <path
            d="M17 34 C19 29, 31 28, 36 36 C36 42, 26 45, 20 42 Z"
            fill="#fef3c7"
            stroke="#0f766e"
            strokeWidth="1"
          />
          {/* Front legs */}
          <path d="M21 41 L18 49 M26 42 L25 49" stroke="#fde68a" strokeWidth="2.8" strokeLinecap="round" />
          {/* Curved horned head */}
          <path d="M22 30 C18 22, 24 14, 30 16" fill="none" stroke="#fcd34d" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M26 30 C24 22, 29 16, 33 17" fill="none" stroke="#fde68a" strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M13 33 L19 25 L26 27 L25 36 L17 38 Z"
            fill="#fffbeb"
            stroke="#0f766e"
            strokeWidth="0.9"
          />
          <circle cx="19.5" cy="29.5" r="1.3" fill="#0f172a" />
          {/* Beard tuft */}
          <path d="M16 37 L14 41.5 L18.5 39 Z" fill="#fde68a" />
        </g>
      );

    case 'kumbha': // কুম্ভ — Sacred Bengali Mangal Ghat / Water Pitcher (কলস / কুম্ভ)
      return (
        <g>
          {/* Flowing water stream from pot */}
          <path
            d="M36 22 Q45 24 46 34 T48 48"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M39 24 Q49 27 50 37 T52 47"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Ripple waves below */}
          <path d="M14 48 Q20 45 26 48 T38 48 T50 48" fill="none" stroke="#bae6fd" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18 52 Q24 49 30 52 T42 52" fill="none" stroke="#7dd3fc" strokeWidth="1.4" strokeLinecap="round" />
          {/* Pitcher neck & rim */}
          <path d="M23 19 H37 L35 25 H25 Z" fill="#fbbf24" stroke="#92400e" strokeWidth="0.9" />
          <ellipse cx="30" cy="18.5" rx="8" ry="2.6" fill="#fde68a" stroke="#b45309" strokeWidth="0.9" />
          {/* Rounded ornate pot belly */}
          <circle cx="30" cy="35" r="11.5" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.1" />
          {/* Decorative Bengali brass band */}
          <path d="M19.5 34 Q30 39 40.5 34" fill="none" stroke="#fef08a" strokeWidth="2.2" />
          <circle cx="30" cy="39.5" r="2" fill="#dc2626" />
          <path d="M26 26.5 L30 22 L34 26.5" fill="none" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" opacity="0" />
          {/* Mango leaf accent peeking out */}
          <path d="M26 17 Q22 11 19 15 Q22 18 26 17 Z" fill="#4ade80" />
          <path d="M28 16 Q29 10 25 11 Q26 15 28 16 Z" fill="#22c55e" />
        </g>
      );

    case 'meen': // মীন — Twin Fish in Harmony (জোড়া মাছ / মীন)
    default:
      return (
        <g>
          {/* Orbit ripple ring */}
          <circle
            cx="32"
            cy="32"
            r="20"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="1"
            strokeDasharray="2.5 3.5"
            opacity="0.6"
          />
          {/* Top-left Golden Fish curving right */}
          <g>
            <path
              d="M17 31 C18 18, 32 13, 42 20 C35 23, 27 28, 22 36 Z"
              fill="#fbbf24"
              stroke="#fffbeb"
              strokeWidth="1"
            />
            {/* Tail fin */}
            <path d="M18 30 L11 33 L15 39 L21 35 Z" fill="#f59e0b" stroke="#fde68a" strokeWidth="0.8" />
            <circle cx="35.5" cy="19.5" r="1.4" fill="#1e295d" />
            {/* Dorsal fin */}
            <path d="M24 19 L27 12.5 L31 16.5 Z" fill="#fde68a" />
          </g>
          {/* Bottom-right Silver-Sky Fish curving left */}
          <g>
            <path
              d="M47 33 C46 46, 32 51, 22 44 C29 41, 37 36, 42 28 Z"
              fill="#7dd3fc"
              stroke="#eff6ff"
              strokeWidth="1"
            />
            {/* Tail fin */}
            <path d="M46 34 L53 31 L49 25 L43 29 Z" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="0.8" />
            <circle cx="28.5" cy="44.5" r="1.4" fill="#1e295d" />
            {/* Dorsal fin */}
            <path d="M40 45 L37 51.5 L33 47.5 Z" fill="#bae6fd" />
          </g>
          {/* Center tiny bubbles */}
          <circle cx="32" cy="32" r="2.2" fill="#fff" opacity="0.85" />
          <circle cx="27" cy="35" r="1.2" fill="#e0f2fe" opacity="0.7" />
          <circle cx="37" cy="29" r="1.2" fill="#fef08a" opacity="0.7" />
        </g>
      );
  }
}

/**
 * Rich illustrated Bengali Panjika medallion picture for each of the 12 zodiac signs
 * (মেষ, বৃষ, মিথুন, কর্কট, সিংহ, কন্যা, তুলা, বৃশ্চিক, ধনু, মকর, কুম্ভ, মীন).
 */
export function ZodiacMedallion({
  id,
  size = 52,
  className = '',
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  const uid = useId();
  const pal = RASHI_PALETTES[id] ?? RASHI_PALETTES.mesh;
  const gradId = `zBg-${id}-${uid}`;
  const sheenId = `zSh-${id}-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={`shrink-0 drop-shadow-sm ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor={pal.bg2} />
          <stop offset="100%" stopColor={pal.bg1} />
        </radialGradient>
        <radialGradient id={sheenId} cx="50%" cy="18%" r="55%">
          <stop offset="0%" stopColor={pal.glow} stopOpacity="0.28" />
          <stop offset="100%" stopColor={pal.glow} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ornate outer gold rim */}
      <circle cx="32" cy="32" r="30.5" fill={`url(#${gradId})`} stroke={pal.rim} strokeWidth="2" />
      <circle
        cx="32"
        cy="32"
        r="27"
        fill="none"
        stroke={pal.ring}
        strokeWidth="0.9"
        strokeDasharray="2 2.4"
        opacity="0.7"
      />
      {/* Top warm sheen */}
      <circle cx="32" cy="32" r="29" fill={`url(#${sheenId})`} />

      {/* Subtle corner stars */}
      <circle cx="14" cy="18" r="1" fill="#fef3c7" opacity="0.75" />
      <circle cx="50" cy="17" r="0.9" fill="#fff" opacity="0.7" />
      <circle cx="15" cy="46" r="0.8" fill="#fef08a" opacity="0.6" />
      <circle cx="49" cy="46" r="0.9" fill="#e0f2fe" opacity="0.6" />

      {/* Illustrated zodiac picture */}
      <ZodiacArtwork id={id} />
    </svg>
  );
}

/** Compact zodiac glyph alias (uses ZodiacMedallion at small size for clarity) */
export function ZodiacGlyph({ id, className = 'w-6 h-6' }: ZodiacGlyphProps) {
  return (
    <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
      <ZodiacMedallion id={id} size={28} className="w-full h-full" />
    </span>
  );
}

/** Small semantic moon disc for Purnima / Amavasya / Ekadashi */
export function MoonPhaseIcon({
  phase,
  className = 'w-4 h-4',
}: {
  phase: 'purnima' | 'amavasya' | 'ekadashi';
  className?: string;
}) {
  if (phase === 'purnima') {
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <circle cx="8" cy="8" r="6" fill="#f59e0b" stroke="#b45309" strokeWidth="1.2" />
      </svg>
    );
  }
  if (phase === 'amavasya') {
    return (
      <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
        <circle cx="8" cy="8" r="6" fill="#1a1816" stroke="#5a554e" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <circle cx="8" cy="8" r="6" fill="none" stroke="#92400e" strokeWidth="1.2" />
      <path d="M8 2a6 6 0 0 1 0 12V2z" fill="#92400e" />
    </svg>
  );
}
