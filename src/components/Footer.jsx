import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { navLinks, personalInfo } from '../data/portfolio';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const defaultMailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    personalInfo.defaultEmailSubject
  )}&body=${encodeURIComponent(personalInfo.defaultEmailBody)}`;

  const whatsappHref = `https://wa.me/${personalInfo.whatsappNumber}?text=${encodeURIComponent(
    personalInfo.whatsappMessage
  )}`;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative border-t border-[#DCE2E8] bg-white/85 py-12 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-bold text-[#252A30]">
              {personalInfo.fullName}
            </p>
            <p className="mt-1.5 text-sm text-[#626B75]">
              Building solutions through data, code, and thoughtful analysis.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.id);
                }}
                className="editorial-link text-sm text-[#626B75] transition-colors hover:text-[#252A30]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-[#626B75] transition-colors hover:text-[#252A30]"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-[#626B75] transition-colors hover:text-[#647D91]"
            >
              <FaLinkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={defaultMailtoHref}
              aria-label="Email"
              className="text-[#626B75] transition-colors hover:text-[#252A30]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-[#626B75] transition-colors hover:text-[#647D91]"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 border-l border-[#DCE2E8] pl-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#647D91] transition-colors hover:text-[#252A30]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-[#DCE2E8] pt-6 text-xs text-[#626B75] sm:flex-row">
          <p>Designed &amp; Developed by {personalInfo.fullName}</p>
          <p>&copy; {currentYear} {personalInfo.fullName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
