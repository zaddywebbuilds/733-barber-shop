import { Link } from "react-router-dom";
import { MapPin, CalendarCheck } from "lucide-react";
import { businessConfig } from "../data/businessConfig";

export default function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden glass border-t" style={{ borderColor: "var(--border-gold)" }}>
      <div className="flex items-stretch">
        <a
          href={businessConfig.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-colors border-r"
          style={{ color: "var(--sand-soft)", borderColor: "var(--border)" }}
          aria-label="Obtenir l'itinéraire vers 733 Barber Shop"
        >
          <MapPin size={18} />
          <span className="font-label text-[9px] tracking-widest uppercase">Itinéraire</span>
        </a>

        <Link
          to="/rendez-vous"
          className="flex-[2] flex items-center justify-center gap-2 py-3 font-label tracking-widest text-sm font-bold uppercase"
          style={{ background: "var(--gold)", color: "var(--void)" }}
          aria-label="Prendre rendez-vous"
        >
          <CalendarCheck size={16} />
          Rendez-vous
        </Link>

        {businessConfig.phone.verified && businessConfig.phone.international && (
          <a
            href={`tel:${businessConfig.phone.international}`}
            className="flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-colors border-l"
            style={{ color: "var(--sand-soft)", borderColor: "var(--border)" }}
            aria-label={`Appeler 733 Barber Shop: ${businessConfig.phone.display}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8a19.79 19.79 0 01-3.07-8.64A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
            <span className="font-label text-[9px] tracking-widest uppercase">Appeler</span>
          </a>
        )}
      </div>
      <div className="h-safe-area-inset-bottom" style={{ background: "rgba(255,255,255,0.95)" }} />
    </div>
  );
}
