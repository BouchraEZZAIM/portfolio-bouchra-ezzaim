import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';

interface PdfViewerModalProps {
  pdfUrl: string | null;
  onClose: () => void;
}

export function PdfViewerModal({ pdfUrl, onClose }: PdfViewerModalProps) {
  useEffect(() => {
    if (!pdfUrl) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [pdfUrl, onClose]);

  if (!pdfUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-[#0B1120] border border-slate-700 rounded-2xl max-w-5xl w-full h-[88vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between gap-4 bg-[#070B19]">
          <h2 id="cv-modal-title" className="font-display text-sm md:text-base font-semibold text-white truncate">
            Bouchra Ezzaim — Curriculum Vitae (PDF)
          </h2>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={pdfUrl}
              download="Bouchra_Ezzaim_CV.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>

            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-200 bg-slate-800 border border-slate-700 hover:bg-slate-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">New Tab</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="w-8 h-8 inline-flex items-center justify-center rounded-lg border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-900">
          <iframe
            src={pdfUrl}
            title="Bouchra Ezzaim CV"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
