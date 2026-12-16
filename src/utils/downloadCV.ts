// TODO(Amit): public/AmitMalka-CV.pdf is a Word export (Feb 2026) with no source file in the repo, so it could not be
// regenerated. Please update it to match the site: title "AI Builder & Transformation Lead", current role AI Builder at
// DIT Technologies (Aug 2026 to present), the new skills, and the certificate name
// "AI Academy - AI for Software Developers, Advanced Track (July 2026)".
const CV_PATH = `${process.env.PUBLIC_URL}/AmitMalka-CV.pdf`;

export const downloadCV = () => {
  const link = document.createElement('a');
  link.href = CV_PATH;
  link.download = 'Amit-Malka-CV.pdf';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
