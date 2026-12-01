"use client";

import { useSiteContent } from "./SiteContent";

const PREFILL =
  "Hello, I am interested in your tour packages. Could you please share more details?";

export function WhatsAppFloatingButton() {
  const { settings } = useSiteContent();
  const digits = String(settings?.whatsappNumber || "").replace(/\D/g, "");

  if (!digits || digits.length < 8) {
    return null;
  }

  const href = `https://wa.me/${digits}?text=${encodeURIComponent(PREFILL)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat with us on WhatsApp"
      title="Chat with us"
    >
      <span className="wa-float__tooltip" aria-hidden="true">
        Chat with us
      </span>
      <svg viewBox="0 0 32 32" className="wa-float__icon" aria-hidden="true">
        <path
          fill="currentColor"
          d="M16.04 3C9.4 3 4 8.3 4 14.82c0 2.08.55 4.1 1.6 5.9L4 29l8.5-2.22a12.2 12.2 0 0 0 3.54.52c6.64 0 12.04-5.3 12.04-11.82C28.08 8.3 22.68 3 16.04 3zm0 21.55c-1.12 0-2.22-.28-3.2-.82l-.23-.13-5.05 1.32 1.35-4.9-.15-.24a9.5 9.5 0 0 1-1.46-5.07c0-5.25 4.36-9.52 9.74-9.52s9.74 4.27 9.74 9.52-4.36 9.84-9.74 9.84zm5.35-7.15c-.29-.14-1.72-.84-1.98-.94-.27-.1-.46-.14-.66.14-.2.29-.76.94-.93 1.13-.17.2-.34.22-.63.07-.29-.14-1.22-.44-2.32-1.4-.86-.76-1.44-1.7-1.61-1.99-.17-.29-.02-.44.13-.58.13-.13.29-.34.43-.51.14-.17.2-.29.29-.48.1-.2.05-.36-.02-.5-.07-.14-.66-1.57-.9-2.15-.24-.58-.48-.5-.66-.5h-.56c-.2 0-.5.07-.76.36-.27.29-1 1-1 2.43s1.03 2.82 1.17 3.01c.14.2 2.02 3.08 4.9 4.32.68.29 1.22.46 1.64.59.69.22 1.31.19 1.8.11.55-.08 1.72-.7 1.96-1.37.24-.68.24-1.26.17-1.37-.07-.12-.26-.2-.55-.34z"
        />
      </svg>
    </a>
  );
}
