import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#1E2534] bg-[#0D1017]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1F2C] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="h-5 w-5 shrink-0 text-[#60A5FA]" aria-hidden="true" />
            <div className="min-w-0">
              <h3
                id="resume-modal-title"
                className="font-display text-lg font-semibold text-[#F3F4F6] truncate"
              >
                {PROFILE.name} — Resume
              </h3>
              <p className="font-mono text-xs text-[#9CA3AF] truncate">
                PDF Document · {PROFILE.resumeFileName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#1E2534] bg-[#080A0F] px-3.5 py-2 text-xs font-medium text-[#E5E7EB] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Open PDF
              <ExternalLink className="h-3.5 w-3.5 text-[#9CA3AF]" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1E2534] bg-[#080A0F] text-[#E5E7EB] transition-colors duration-150 hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="flex-1 bg-[#06070A]">
          <iframe
            src={`${PROFILE.resumeUrl}#view=FitH`}
            title={`${PROFILE.name} Resume PDF`}
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
