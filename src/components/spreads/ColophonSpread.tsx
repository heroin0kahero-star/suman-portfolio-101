import React from 'react';
import { ArrowUpRight, Mail, RotateCcw } from 'lucide-react';
import { CONTACT, EditionId } from '../../data/editionContent';
import { EngravedPillarBanner } from '../EngravedPillarBanner';
import { SecondSiteButton } from '../SecondSiteButton';

interface ColophonSpreadProps {
  onNavigateEdition: (id: EditionId) => void;
  onToggleOverview?: () => void;
}

export const ColophonSpread: React.FC<ColophonSpreadProps> = ({
  onNavigateEdition,
}) => {
  return (
    <div className="px-5 py-6 sm:px-8 sm:py-8 text-[#1E1610]">
      <EngravedPillarBanner
        kicker="Chapter VII · Final Dispatch"
        title="THE COLOPHON"
      />

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Contact Invitation */}
        <div className="lg:col-span-7 min-w-0">
          <p className="text-xs font-folio uppercase tracking-[0.16em] text-[#8C2318]">
            Start a Conversation
          </p>

          <h3 className="mt-2 font-editorial font-black text-3xl sm:text-4xl leading-[1.08] ink-press text-balance">
            TELL ME WHAT YOUR BUSINESS NEEDS.
          </h3>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#2A1E12] max-w-prose">
            Whether you are starting from scratch or replacing a site that no longer fits, send a
            short note. I will reply with a clear next step, a realistic timeline, and a price
            before any work begins.
          </p>

          {/* Direct Contact Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={CONTACT.whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-6 py-3 bg-[#8C2318] text-[#F4EAD2] text-sm font-medium rounded-sm hover:bg-[#701A11] transition-colors"
            >
              <span>Message on WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={CONTACT.emailLink}
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 px-4 sm:px-5 py-3 border border-[#1E1610] text-[#1E1610] text-[0.8125rem] sm:text-sm break-all sm:break-normal font-medium rounded-sm hover:bg-[#1E1610] hover:text-[#F4EAD2] transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>{CONTACT.email}</span>
            </a>
          </div>

          {/* Entry to the second design */}
          <div className="mt-10 border-t-2 border-dashed border-[#1E1610]/35 pt-6">
            <p className="text-xs font-folio uppercase tracking-[0.16em] text-[#8C2318]">
              Another Edition
            </p>
            <p className="mt-2 text-base leading-relaxed text-[#2A1E12] max-w-prose">
              Prefer a modern, fast-moving look? The same studio, drawn a second way.
            </p>
            <div className="mt-5 pb-8 px-1">
              <SecondSiteButton />
            </div>
          </div>
        </div>

        {/* Publication Colophon Credits */}
        <aside className="lg:col-span-5 min-w-0 border border-[#1E1610]/35 p-4 sm:p-6 bg-[#EAD8B1]/35">
          <h4 className="font-folio text-xs uppercase tracking-[0.16em] text-[#594838] pb-2.5 border-b border-[#1E1610]/25">
            Scroll Colophon
          </h4>

          <dl className="mt-3 divide-y divide-[#1E1610]/20 text-sm">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-folio text-xs uppercase tracking-wider text-[#594838]">Editor</dt>
              <dd className="min-w-0 font-semibold text-[#1E1610]">Suman</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-folio text-xs uppercase tracking-wider text-[#594838]">Base</dt>
              <dd className="min-w-0 text-right text-[#1E1610]">{CONTACT.location}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-folio text-xs uppercase tracking-wider text-[#594838]">Scope</dt>
              <dd className="min-w-0 text-right text-[#1E1610]">Bangalore &amp; Anywhere</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-folio text-xs uppercase tracking-wider text-[#594838]">Email</dt>
              <dd className="min-w-0 break-all text-right">
                <a
                  href={CONTACT.emailLink}
                  className="text-[#8C2318] hover:underline underline-offset-2 font-folio text-xs"
                >
                  {CONTACT.email}
                </a>
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="font-folio text-xs uppercase tracking-wider text-[#594838]">WhatsApp</dt>
              <dd className="min-w-0 break-all text-right">
                <a
                  href={CONTACT.whatsappGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8C2318] hover:underline underline-offset-2 font-folio text-xs"
                >
                  +91 87920 09091
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-5 pt-4 border-t border-[#1E1610]/25 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigateEdition(1)}
              className="inline-flex items-center gap-1.5 text-xs font-folio uppercase tracking-wider text-[#1E1610] hover:text-[#8C2318] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Roll Back to Top</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Final Copyright Strip */}
      <footer className="mt-10 pt-4 border-t-2 border-[#1E1610] flex flex-wrap items-center justify-between gap-3 text-xs font-folio text-[#594838]">
        <span>{CONTACT.copyright}</span>
        <span>Bangalore · India</span>
      </footer>
    </div>
  );
};
