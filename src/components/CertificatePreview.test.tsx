import { render, screen } from '@testing-library/react';
import CertificatePreview from './CertificatePreview';

test('renders certificate link to the PDF', () => {
  render(
    <CertificatePreview
      pdfHref="/certificates/miluimai-techtroop.pdf"
      previewSrc="/certificates/miluimai-techtroop-preview.webp"
    />
  );
  const link = screen.getByRole('link', { name: /certificate/i });
  expect(link).toHaveAttribute('href', '/certificates/miluimai-techtroop.pdf');
  expect(link).toHaveAttribute('target', '_blank');
  expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
});

test('includes preview image for hover card', () => {
  render(
    <CertificatePreview
      pdfHref="/certificates/miluimai-techtroop.pdf"
      previewSrc="/certificates/miluimai-techtroop-preview.webp"
    />
  );
  expect(screen.getByRole('img', { name: /certificate preview/i, hidden: true })).toHaveAttribute(
    'src',
    '/certificates/miluimai-techtroop-preview.webp'
  );
});
