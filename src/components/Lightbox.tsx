import { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface LightboxProps {
  images: { url: string; alt: string }[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}

export function Lightbox({ images, index, onClose, onIndexChange }: LightboxProps) {
  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndexChange((index + 1) % images.length);
      if (e.key === "ArrowLeft") onIndexChange((index - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, images.length, onClose, onIndexChange]);

  if (index === null) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        aria-label="Закрити"
        className="absolute right-4 top-4 rounded-full bg-card/90 p-2 text-foreground shadow-soft"
      >
        <X className="h-5 w-5" />
      </button>
      <button
        aria-label="Попереднє фото"
        onClick={(e) => {
          e.stopPropagation();
          onIndexChange((index - 1 + images.length) % images.length);
        }}
        className="absolute left-3 rounded-full bg-card/90 p-2 text-foreground shadow-soft"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        aria-label="Наступне фото"
        onClick={(e) => {
          e.stopPropagation();
          onIndexChange((index + 1) % images.length);
        }}
        className="absolute right-3 rounded-full bg-card/90 p-2 text-foreground shadow-soft"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
      <img
        src={images[index].url}
        alt={images[index].alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-auto max-w-full rounded-2xl object-contain shadow-lift"
      />
    </div>
  );
}
