import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import type { PageRoute, ProgramItem } from '../../types/site';
import { EditorialImage } from './EditorialImage';

interface ProgramDetailModalProps {
  program: ProgramItem | null;
  onClose: () => void;
  onNavigate: (page: PageRoute) => void;
}

export function ProgramDetailModal({ program, onClose, onNavigate }: ProgramDetailModalProps) {
  useEffect(() => {
    if (!program) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="program-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-stone-200 bg-white shadow-2xl animate-fade-in-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white/95 text-stone-700 transition-colors hover:border-[#0B4631] hover:text-[#0B4631]"
          aria-label="Tutup rincian program"
        >
          <X className="h-4 w-4" />
        </button>

        {program.image ? (
          <EditorialImage
            src={program.image}
            alt={program.imageAlt || program.name}
            className="aspect-[16/9] w-full"
          />
        ) : (
          <div className="flex h-36 items-end bg-gradient-to-br from-[#0B4631] to-[#073122] px-7 pb-6 sm:px-9">
            <span className="font-serif text-4xl font-semibold text-white/25 tabular-nums">
              {program.index}
            </span>
          </div>
        )}

        <div className="space-y-7 p-6 sm:p-9">
          <div className="space-y-2 border-b border-stone-200 pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-medium text-[#9C7A43]">{program.category}</span>
              <span aria-hidden="true">·</span>
              <span>{program.scheduleLabel}</span>
            </div>
            <h2
              id="program-modal-title"
              className="font-serif text-2xl font-semibold text-stone-900 sm:text-3xl"
            >
              {program.index}. {program.name}
            </h2>
            <p className="pt-1 text-[15px] leading-relaxed text-stone-600">
              {program.fullDescription}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#0B4631] uppercase">
                Tujuan Program
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-stone-700">
                {program.objectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7A43]" strokeWidth={2} />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-sans text-xs font-semibold tracking-[0.12em] text-[#0B4631] uppercase">
                Mekanisme Pelaksanaan
              </h3>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-stone-700">
                {program.mechanism.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="mt-0.5 text-xs font-semibold text-[#9C7A43] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 border-t border-stone-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-md border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:border-stone-500 hover:text-stone-900"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('pendaftaran');
              }}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0B4631] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#115C41]"
            >
              <span>Informasi Pendaftaran</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
