import React from 'react';
import { ExternalLink } from 'lucide-react';

type CertificatePreviewProps = {
  pdfHref: string;
  previewSrc: string;
  label?: string;
};

const CertificatePreview: React.FC<CertificatePreviewProps> = ({
  pdfHref,
  previewSrc,
  label = 'Certificate',
}) => {
  return (
    <span className="relative inline-flex group">
      <a
        href={pdfHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm"
      >
        <ExternalLink size={14} aria-hidden="true" />
        {label}
      </a>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-0 z-20 mb-2 hidden w-[240px] overflow-hidden rounded-md border border-line bg-surface shadow-md group-hover:block group-focus-within:block [@media(hover:none)]:hidden"
      >
        <img
          src={previewSrc}
          alt="Certificate preview"
          width={240}
          height={170}
          className="block h-auto w-full object-cover object-top"
          loading="lazy"
          decoding="async"
        />
      </span>
    </span>
  );
};

export default CertificatePreview;
