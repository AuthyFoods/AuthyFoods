import { whatsappLink, messages, site } from "@/data/site";
import { InstagramIcon } from "./BrandIcons";

// speech bubble with a handset
export function WhatsAppIcon({ className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L2.8 21.2l4.6-1.2A9.2 9.2 0 1 0 12 2.8Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        fill="currentColor"
        d="M8.9 7.4c.3 0 .5 0 .7.4l.9 2.1c.1.2 0 .4-.1.5l-.6.8c.8 1.600 2 2.700 3.500 3.400l.7-.9c.2-.2.4-.2.6-.1l2 1c.3.1.3.3.3.6-.1 1-1 1.900-2 2-1 .1-2.600-.2-4.700-2-2.200-2-3-3.900-3-5 0-1.500 1-2.800 1.700-2.800Z"
      />
    </svg>
  );
}

// round buttons that stay in the bottom corner of every screen: WhatsApp above, Instagram below
export function WhatsAppFloat() {
  return (
    <>
      <a
        href={site.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Follow us on Instagram"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[radial-gradient(circle_at_30%_107%,#fdf497_5%,#fd5949_45%,#d6249f_62%,#285aeb_92%)] text-white shadow-[0_12px_30px_-8px_rgb(214_36_159/0.7)] transition hover:scale-110"
      >
        <InstagramIcon className="h-7 w-7" />
      </a>
      <a
        href={whatsappLink(messages.order)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="fixed bottom-[5.25rem] right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgb(37_211_102/0.8)] transition hover:scale-110"
      >
        <span aria-hidden="true" className="absolute inset-0 animate-ping rounded-full bg-[#25d366]/40 motion-reduce:hidden" />
        <WhatsAppIcon className="relative h-8 w-8" />
      </a>
    </>
  );
}
