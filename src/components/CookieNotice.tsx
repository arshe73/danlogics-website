import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

const KEY = 'dl-cookie-notice';

/**
 * Cookie notice. The site sets no cookies and runs no analytics, so under the EU ePrivacy rules
 * no consent is needed: this is an information notice, not a consent banner.
 * If analytics or marketing tags are ever added, replace this with a real Accept / Reject consent banner.
 */
export function CookieNotice() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let seen = false;
    try { seen = localStorage.getItem(KEY) === '1'; } catch {}
    if (seen) return;
    const t = setTimeout(() => setOpen(true), 1800);
    return () => clearTimeout(t);
  }, []);
  const close = () => {
    try { localStorage.setItem(KEY, '1'); } catch {}
    setOpen(false);
  };
  return (
    <AnimatePresence>
      {open && (
        <motion.section
          role="region"
          aria-label="Cookie notice"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed z-[60] bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm rounded-2xl border border-border bg-card/95 backdrop-blur-xl shadow-2xl p-5 text-card-foreground"
        >
          <div className="flex items-start gap-4">
            <div className="shrink-0 w-10 h-10 rounded-xl bg-data-soft border border-data/20 flex items-center justify-center text-data">
              <Cookie className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex-1">
              <h2 className="text-sm font-bold mb-1">No tracking cookies here</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                We don't use analytics or advertising cookies. Only your light/dark theme choice is saved in your browser.{' '}
                <a href="/privacy" className="text-link underline underline-offset-2">Privacy policy</a>
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-4 inline-flex items-center justify-center min-h-[40px] px-5 rounded-lg bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-[hsl(var(--action-hover))] transition-colors"
              >
                Got it
              </button>
            </div>
            <button type="button" onClick={close} aria-label="Close cookie notice" className="shrink-0 -mt-1 -mr-1 w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
