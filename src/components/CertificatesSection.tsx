import { useState } from 'react';
import { Award, Maximize2 } from 'lucide-react';
import {
  CERTIFICATES,
  CERTIFICATE_FILTERS,
  type CertificateCategory,
  type CertificateItem,
} from '../data/portfolio';

interface CertificatesSectionProps {
  onSelectCertificate: (certificate: CertificateItem) => void;
}

function CertificateCard({
  certificate,
  onSelect,
}: {
  certificate: CertificateItem;
  onSelect: (certificate: CertificateItem) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(certificate)}
      className="group flex h-full flex-col text-left rounded-2xl border border-[#1E2534] bg-[#0D1017] p-4 transition-colors duration-200 hover:border-[#32405C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#1A1F2C] bg-[#080A0F]">
        {!imgError ? (
          <img
            src={certificate.imageSrc}
            alt={`${certificate.title} — ${certificate.issuer}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center">
            <Award className="h-8 w-8 text-[#60A5FA]" aria-hidden="true" />
            <p className="font-display text-sm font-semibold text-[#F3F4F6]">
              {certificate.title}
            </p>
            <p className="text-xs text-[#9CA3AF]">{certificate.issuer}</p>
          </div>
        )}

        <span
          aria-hidden="true"
          className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#06070A]/80 text-[#E5E7EB] opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100"
        >
          <Maximize2 className="h-4 w-4" />
        </span>
      </div>

      <div className="mt-4 flex flex-1 flex-col justify-between px-1">
        <div>
          <p className="font-mono text-xs text-[#9CA3AF]">
            <span>{certificate.category}</span>
            <span aria-hidden="true" className="mx-1.5 text-[#4B5563]">
              ·
            </span>
            <span className="tabular-nums">{certificate.date}</span>
          </p>

          <h3 className="mt-1.5 font-display text-base font-semibold leading-snug text-[#F3F4F6] group-hover:text-[#60A5FA] transition-colors duration-150">
            {certificate.title}
          </h3>
        </div>

        <div className="mt-3 border-t border-[#1A1F2C] pt-3">
          <p className="text-xs text-[#9CA3AF]">{certificate.issuer}</p>
          <p className="mt-1 font-mono text-xs text-[#60A5FA]">
            {certificate.typeLabel}
          </p>
        </div>
      </div>
    </button>
  );
}

export function CertificatesSection({
  onSelectCertificate,
}: CertificatesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<CertificateCategory>('All');

  const filteredCertificates =
    activeFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="certificates"
      className="border-b border-[#1A1F2C] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs tracking-wide text-[#60A5FA]">
              Hackathons &amp; Credentials
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F3F4F6] text-balance">
              Certificates
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter certificates by type"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-[#1E2534] bg-[#0D1017] p-1"
          >
            {CERTIFICATE_FILTERS.map((category) => {
              const isActive = activeFilter === category;
              const count =
                category === 'All'
                  ? CERTIFICATES.length
                  : CERTIFICATES.filter((item) => item.category === category)
                      .length;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={isActive}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B82F6] ${
                    isActive
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`ml-1.5 font-mono tabular-nums ${
                      isActive ? 'text-white/80' : 'text-[#6B7280]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 font-mono text-xs tabular-nums text-[#9CA3AF]">
          {filteredCertificates.length}{' '}
          {filteredCertificates.length === 1 ? 'certificate' : 'certificates'} ·
          Select any card to inspect full certificate
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCertificates.map((certificate) => (
            <CertificateCard
              key={certificate.id}
              certificate={certificate}
              onSelect={onSelectCertificate}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
