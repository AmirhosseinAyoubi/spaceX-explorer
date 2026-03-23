"use client";

import { useState, useCallback, useEffect, type SyntheticEvent } from "react";
import Image from "next/image";
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { IconButton } from "@/components/ui/IconButton";
import { Text } from "@/components/ui/Typography";

// TODO: Add touch swipe gestures for mobile lightbox navigation (left/right swipe).
// TODO: Preload adjacent images in lightbox for instant navigation transitions.
// TODO: Add pinch-to-zoom support in lightbox for high-res image viewing.
interface ImageGalleryProps {
  images: string[];
  alt: string;
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [failedSrcs, setFailedSrcs] = useState<Set<string>>(new Set());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleImageError = useCallback(
    (e: SyntheticEvent<HTMLImageElement>, src: string) => {
      e.currentTarget.style.display = "none";
      setFailedSrcs((prev) => new Set(prev).add(src));
    },
    [],
  );

  const validImages = images.filter((src) => !failedSrcs.has(src));

  const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i !== null ? (i + 1) % validImages.length : null));
  }, [validImages.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) =>
      i !== null ? (i - 1 + validImages.length) % validImages.length : null,
    );
  }, [validImages.length]);

  // Keyboard navigation
  useEffect(() => {
    if (lightboxIndex === null) return;

    document.body.style.overflow = "hidden";

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
    };

    document.addEventListener("keydown", handler);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handler);
    };
  }, [lightboxIndex, closeLightbox, goNext, goPrev]);

  if (validImages.length === 0) return null;

  return (
    <>
      {/* Thumbnail grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {validImages.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => openLightbox(i)}
            className="relative aspect-video rounded-lg overflow-hidden bg-surface-hover group focus-visible:ring-2 focus-visible:ring-brand"
            aria-label={`View ${alt} photo ${i + 1}`}
          >
            <Image
              src={src}
              alt={`${alt} photo ${i + 1}`}
              fill
              sizes="(max-width: 640px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              onError={(e) => handleImageError(e, src)}
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </button>
        ))}
      </div>

      {/* Lightbox modal */}
      {lightboxIndex !== null && lightboxIndex < validImages.length && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
        >
          {/* Close */}
          <div className="absolute top-4 right-4 z-10">
            <IconButton
              icon={<XMarkIcon />}
              label="Close gallery"
              variant="ghost"
              size="lg"
              className="text-white hover:bg-white/10"
              onClick={closeLightbox}
            />
          </div>

          {/* Previous */}
          {validImages.length > 1 && (
            <div className="absolute left-4 z-10">
              <IconButton
                icon={<ChevronLeftIcon />}
                label="Previous image"
                variant="ghost"
                size="lg"
                className="text-white hover:bg-white/10"
                onClick={goPrev}
              />
            </div>
          )}

          {/* Image */}
          <div className="relative max-w-5xl max-h-[85vh] w-full mx-16">
            <Image
              src={validImages[lightboxIndex]}
              alt={`${alt} photo ${lightboxIndex + 1}`}
              width={1200}
              height={800}
              className="object-contain w-full h-full max-h-[85vh] rounded-lg"
              priority
              onError={(e) => handleImageError(e, validImages[lightboxIndex])}
            />
          </div>

          {/* Next */}
          {validImages.length > 1 && (
            <div className="absolute right-4 z-10">
              <IconButton
                icon={<ChevronRightIcon />}
                label="Next image"
                variant="ghost"
                size="lg"
                className="text-white hover:bg-white/10"
                onClick={goNext}
              />
            </div>
          )}

          {/* Counter */}
          <Text
            as="span"
            size="sm"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70"
          >
            {lightboxIndex + 1} / {validImages.length}
          </Text>
        </div>
      )}
    </>
  );
}
