import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { buildStandaloneHtml, downloadStandaloneHtml } from '../utils/exportStandaloneHtml';

interface ExportModalProps {
  open: boolean;
  onClose: () => void;
}

export function ExportModal({ open, onClose }: ExportModalProps) {
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const htmlSource = useMemo(() => (open ? buildStandaloneHtml() : ''), [open]);

  useEffect(() => {
    if (!open) return;
    setCopied(false);
    setDownloaded(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownload = () => {
    downloadStandaloneHtml();
    setDownloaded(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(htmlSource);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setShowCode(true);
      window.setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.focus();
          textareaRef.current.select();
        }
      }, 50);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
    >
      <button
        type="button"
        aria-label="বন্ধ করুন"
        onClick={onClose}
        className="fixed inset-0 bg-ink/45 backdrop-blur-[1px]"
      />

      <div className="relative z-10 w-full max-w-xl bg-surface border border-hairline rounded-xl shadow-xl max-h-[90vh] flex flex-col animate-modal-pop overflow-hidden">
        <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#b45309] text-white border-b-2 border-amber-400 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-amber-200">bangla-panjika.html</p>
            <h2
              id="export-modal-title"
              className="font-display text-2xl text-white mt-0.5 leading-tight"
            >
              একক HTML ফাইল ডাউনলোড
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="উইন্ডো বন্ধ করুন"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer -mr-2 -mt-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 overflow-y-auto">
          <p className="text-sm text-ink-muted leading-relaxed">
            এমবেডেড CSS ও JavaScript-সহ সম্পূর্ণ স্বয়ংসম্পূর্ণ একক HTML ফাইলটি নিচের যেকোনো পদ্ধতিতে সংরক্ষণ করুন।
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={handleDownload}
              className="min-h-[46px] px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#991b1b] to-[#b91c1c] text-white text-sm font-semibold hover:from-[#7f1d1d] hover:to-[#991b1b] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {downloaded ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  ডাউনলোড শুরু হয়েছে
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" aria-hidden="true" />
                  HTML ফাইল ডাউনলোড করুন
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[46px] px-4 py-2.5 rounded-lg border border-ink bg-surface text-ink text-sm font-semibold hover:bg-surface-subtle transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-brass" aria-hidden="true" />
                  কোড কপি হয়েছে
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  সম্পূর্ণ কোড কপি করুন
                </>
              )}
            </button>
          </div>

          <div className="pt-4 border-t border-hairline text-xs text-ink-muted space-y-1.5 leading-relaxed">
            <p className="font-semibold text-ink">যদি প্রিভিউ উইন্ডোতে সরাসরি ডাউনলোড না হয়:</p>
            <p>১. উপরের <strong>সম্পূর্ণ কোড কপি করুন</strong> বোতামে ক্লিক করুন।</p>
            <p>২. আপনার কম্পিউটার বা ফোনে Notepad / VS Code / Text Editor খুলে কোডটি পেস্ট করুন।</p>
            <p>৩. ফাইলটির নাম <strong>bangla-panjika.html</strong> দিয়ে সেভ করে যেকোনো ব্রাউজারে খুলুন।</p>
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowCode((v) => !v)}
              className="text-xs font-medium text-ink underline underline-offset-4 decoration-hairline-strong hover:decoration-ink transition-colors cursor-pointer"
            >
              {showCode ? 'কোড লুকান' : 'সরাসরি HTML কোড দেখুন ও সিলেক্ট করুন'}
            </button>

            {showCode && (
              <textarea
                ref={textareaRef}
                readOnly
                value={htmlSource}
                onFocus={(e) => e.currentTarget.select()}
                aria-label="সম্পূর্ণ একক HTML কোড"
                className="mt-3 w-full h-48 p-3 text-xs font-mono bg-surface-subtle border border-hairline text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-ink/20"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
