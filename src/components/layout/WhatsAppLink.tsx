import { company } from "@/config/site";

/** Floating WhatsApp Business link — rendered only when a verified number is configured. */
export function WhatsAppLink() {
  if (!company.whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${company.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="fixed bottom-24 left-4 z-40 inline-flex h-12 items-center gap-2 rounded-full bg-[#1f7a4d] px-5 shadow-[0_12px_30px_-10px_rgb(0_0_0/0.5)] text-sm font-medium text-white transition-colors hover:bg-[#17603c] md:bottom-28 md:left-6"
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" /></svg>
      WhatsApp
    </a>
  );
}
