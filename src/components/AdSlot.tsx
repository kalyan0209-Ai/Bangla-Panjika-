import { X } from 'lucide-react';

interface AdSlotProps {
  variant: 'top' | 'infeed' | 'rashifal' | 'sticky-bottom';
  onDismiss?: () => void;
}

/**
 * Responsive ad placement container.
 * Replace the inner placeholder div with your Google AdSense / AdMob / custom ad markup.
 */
export function AdSlot({ variant, onDismiss }: AdSlotProps) {
  if (variant === 'sticky-bottom') {
    return (
      <div
        role="complementary"
        aria-label="বিজ্ঞাপন"
        className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-sm border-t border-hairline px-3 py-1.5"
      >
        {/* PASTE YOUR ADSENSE / CUSTOM AD CODE HERE (Sticky Bottom Banner - 320x50 / Responsive) */}
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 h-10">
          <div className="flex-1 h-full border border-dashed border-hairline-strong bg-surface-subtle/60 flex items-center justify-center px-3">
            <span className="text-[11px] text-ink-faint truncate">
              বিজ্ঞাপন · নিচের স্টিকি ব্যানার (৩২০×৫০ / রেসপন্সিভ)
            </span>
          </div>
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="বিজ্ঞাপন বন্ধ করুন"
              className="min-w-[36px] min-h-[36px] flex items-center justify-center text-ink-muted hover:text-ink transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'top') {
    return (
      <aside aria-label="বিজ্ঞাপন" className="my-6">
        {/* PASTE YOUR ADSENSE / CUSTOM AD CODE HERE (Top Banner Ad Slot - 320x50 mobile / 728x90 desktop) */}
        <div className="w-full min-h-[58px] md:min-h-[82px] border border-dashed border-hairline-strong bg-surface-subtle/50 flex flex-col items-center justify-center px-4 py-3 text-center">
          <span className="text-[11px] tracking-wide text-ink-faint">বিজ্ঞাপন</span>
          <span className="text-xs text-ink-muted mt-0.5">
            শীর্ষ ব্যানার বিজ্ঞাপনের জায়গা (৩২০×৫০ / ৭২৮×৯০ রেসপন্সিভ)
          </span>
        </div>
      </aside>
    );
  }

  if (variant === 'infeed') {
    return (
      <aside aria-label="বিজ্ঞাপন" className="my-8">
        {/* PASTE YOUR ADSENSE / CUSTOM AD CODE HERE (In-Feed Native Ad Slot) */}
        <div className="w-full min-h-[92px] border border-dashed border-hairline-strong bg-surface-subtle/50 flex flex-col items-center justify-center px-4 py-5 text-center">
          <span className="text-[11px] tracking-wide text-ink-faint">বিজ্ঞাপন</span>
          <span className="text-xs text-ink-muted mt-0.5">
            ক্যালেন্ডার ও উৎসব তালিকার মাঝখানের নেটিভ বিজ্ঞাপনের জায়গা
          </span>
        </div>
      </aside>
    );
  }

  return (
    <aside aria-label="বিজ্ঞাপন" className="mt-8">
      {/* PASTE YOUR ADSENSE / CUSTOM AD CODE HERE (Rashifal Ad Slot) */}
      <div className="w-full min-h-[92px] border border-dashed border-hairline-strong bg-surface-subtle/50 flex flex-col items-center justify-center px-4 py-5 text-center">
        <span className="text-[11px] tracking-wide text-ink-faint">বিজ্ঞাপন</span>
        <span className="text-xs text-ink-muted mt-0.5">
          দৈনিক রাশিফল বিভাগের বিজ্ঞাপনের জায়গা (রেসপন্সিভ)
        </span>
      </div>
    </aside>
  );
}
