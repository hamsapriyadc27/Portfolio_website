import { useEffect, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CertificateItem } from '../data/portfolio';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  certificates: CertificateItem[];
  onClose: () => void;
  onSelect: (certificate: CertificateItem) => void;
}

export function CertificateModal({
  certificate,
  certificates,
  onClose,
  onSelect,
}: CertificateModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [certificate?.id]);

  useEffect(() => {
    if (!certificate) return;

    const currentIndex = certificates.findIndex(
      (item) => item.id === certificate.id
    );

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && currentIndex >= 0) {
        const next = certificates[(currentIndex + 1) % certificates.length];
        onSelect(next);
      } else if (e.key === 'ArrowLeft' && currentIndex >= 0) {
        const prev =
          certificates[
            (currentIndex - 1 + certificates.length) % certificates.length
          ];
        onSelect(prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [certificate, certificates, onClose, onSelect]);

  if (!certificate) return null;

  const currentIndex = certificates.findIndex(
    (item) => item.id === certificate.id
  );
  const prevCert =
    certificates[
      (currentIndex - 1 + certificates.length) % certificates.length
    ];
  const nextCert = certificates[(currentIndex + 1) % certificates.length];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#1D2230] bg-[#0D1017]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#1D2230] px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#60A5FA]">
              {certificate.category}
              <span aria-hidden="true" className="mx-1.5 text-[#4B5563]">
                ·
              </span>
              <span className="tabular-nums text-[#9CA3AF]">
                {certificate.date}
              </span>
            </p>
            <h3
              id="certificate-modal-title"
              className="mt-1 font-display text-lg sm:text-xl font-semibold text-[#F3F4F6]"
            >
              {certificate.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate viewer"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#1D2230] bg-[#10131A] text-[#E5E7EB] transition-colors duration-150 hover:border-[#3B82F6] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image viewport */}
        <div className="flex-1 overflow-auto bg-[#08090C] p-4 sm:p-6 flex items-center justify-center">
          {!imgError ? (
            <img
              src={certificate.imageSrc}
              alt={`${certificate.title} — ${certificate.issuer}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="max-h-[64vh] w-auto rounded-lg border border-[#1D2230] object-contain"
            />
          ) : (
            <div className="flex h-64 w-full max-w-md flex-col items-center justify-center gap-3 rounded-xl border border-[#1D2230] bg-[#10131A] p-6 text-center">
              <Award className="h-10 w-10 text-[#60A5FA]" aria-hidden="true" />
              <p className="font-display text-base font-semibold text-[#F3F4F6]">
                {certificate.title}
              </p>
              <p className="text-sm text-[#9CA3AF]">{certificate.issuer}</p>
            </div>
          )}
        </div>

        {/* Footer metadata & navigation */}
        <div className="flex flex-col gap-3 border-t border-[#1D2230] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="min-w-0 text-xs text-[#9CA3AF] space-y-0.5">
            <p className="text-[#E5E7EB]">{certificate.issuer}</p>
            <p className="font-mono">
              {certificate.typeLabel}
              {certificate.credentialCode ? ` · ID: ${certificate.credentialCode}` : ''}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onSelect(prevCert)}
              aria-label="Previous certificate"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#1D2230] bg-[#10131A] px-3 py-1.5 text-xs font-medium text-[#E5E7EB] transition-colors duration-150 hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Prev
            </button>
            <span className="px-2 font-mono text-xs tabular-nums text-[#9CA3AF]">
              {currentIndex + 1} / {certificates.length}
            </span>
            <button
              type="button"
              onClick={() => onSelect(nextCert)}
              aria-label="Next certificate"
              className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[#1D2230] bg-[#10131A] px-3 py-1.5 text-xs font-medium text-[#E5E7EB] transition-colors duration-150 hover:border-[#3B82F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
