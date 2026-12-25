import { PROFILE } from '../data/portfolioData';
import { safeExternalUrl } from '../utils/security';

export function WhatsAppButton() {
  const href = safeExternalUrl(PROFILE.whatsappUrl);
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${PROFILE.phone})`}
      title={`Chat on WhatsApp (${PROFILE.phone})`}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#157347] hover:bg-[#115C38] text-white shadow-[0_8px_24px_rgba(17,47,39,0.28)] border border-white/25 flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EE4D2B]"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="w-6 h-6 sm:w-7 sm:h-7"
      >
        <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34a9.98 9.98 0 0 0 4.92 1.29h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.57 2 12.04 2Zm5.86 14.18c-.25.7-1.45 1.34-2 1.42-.51.07-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.47.27-.29.6-.36.8-.36.2 0 .4.01.58.02.18.01.43-.07.67.51.25.59.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.49-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.29.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.29.4-.24.67-.15.27.1 1.73.82 2.02.97.3.15.49.22.56.34.08.12.08.7-.17 1.4Z" />
      </svg>
    </a>
  );
}
