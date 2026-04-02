import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { useAdmin } from "@/context/AdminContext";

export default function MobilePopup() {
  const { popups } = useAdmin();
  const [popup, setPopup] = useState(null);
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    if (!popups.length) return;
    if (window.innerWidth > 768) return;

    // Pick the last created/updated active popup
    const active = [...popups].reverse().find((p) => p.isActive);
    if (!active) return;

    fired.current = true;

    // Wait for PageLoader (1800ms) to finish before showing
    const t = setTimeout(() => setPopup(active), 1900);
    return () => clearTimeout(t);
  }, [popups]);

  if (!popup) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/60 px-4">
      <div className="relative w-full max-w-sm rounded-2xl bg-background border border-border shadow-2xl flex flex-col max-h-[85vh]">
        <button
          onClick={() => setPopup(null)}
          className="absolute top-3 right-3 z-10 w-7 h-7 flex items-center justify-center rounded-full bg-muted hover:bg-muted/80 transition-colors"
        >
          <X size={15} />
        </button>
        {popup.image && (
          <img
            src={popup.image}
            alt={popup.title}
            className="w-full h-56 object-cover rounded-t-2xl flex-shrink-0"
          />
        )}
        <div className="overflow-y-auto p-5 flex-1">
          <h2 className="font-bold text-lg mb-2 pr-6">{popup.title}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{popup.description}</p>
        </div>
      </div>
    </div>
  );
}
