/**
 * Plain full-page navigation back to site one (The Suman Edition), which is
 * served from the root of the same domain. Kept deliberately small and static
 * so site two's own design stays untouched.
 */

import { ArrowLeft } from "lucide-react";

export function ReturnToEditionButton() {
  return (
    <a
      href="/"
      aria-label="Back to The Suman Edition"
      className="fixed left-4 top-4 z-[60] inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/20 bg-black/70 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-xl transition-colors hover:border-white/50 hover:bg-black/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F27D26] focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:left-6 sm:top-6"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back to Edition
    </a>
  );
}
