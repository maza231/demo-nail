import {
  siteConfig,
  whatsappUrl,
  telUrl,
  displayPhone,
} from "@/data/siteConfig";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="container-max container-px grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="font-display text-xl text-cream">
            {siteConfig.businessName}
          </p>
          <p className="mt-3 max-w-xs text-sm text-cream/70">
            {siteConfig.websiteObjective}
          </p>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blush">
            Contatti
          </p>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>
              <a href={telUrl()} className="hover:text-blush">
                {displayPhone()}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-blush">
                {siteConfig.email}
              </a>
            </li>
            <li>
              {siteConfig.address.street}, {siteConfig.address.cap}{" "}
              {siteConfig.address.city}
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-blush">
            Seguici & Prenota
          </p>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blush"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blush"
              >
                Instagram @{siteConfig.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-max container-px flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.businessName}. Tutti i
            diritti riservati.
          </p>
          <p>Realizzato con cura · Design mobile-first</p>
        </div>
      </div>
    </footer>
  );
}
