import { siteConfig, whatsappUrl, telUrl } from "@/data/siteConfig";

/**
 * Barra CTA sticky in basso, visibile solo su mobile.
 * Riduce al minimo l'attrito per prenotare: WhatsApp (primaria) + Chiama.
 */
export default function MobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-nude bg-cream/95 p-3 backdrop-blur-md md:hidden">
      <div className="flex gap-2">
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-soft"
        >
          <span aria-hidden>💬</span> Prenota su WhatsApp
        </a>
        <a
          href={telUrl()}
          aria-label={`Chiama ${siteConfig.businessName}`}
          className="flex items-center justify-center rounded-full border border-wine/30 px-5 py-3 text-sm font-semibold text-wine"
        >
          <span aria-hidden>📞</span>
        </a>
      </div>
    </div>
  );
}
