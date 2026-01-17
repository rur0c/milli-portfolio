"use client";

import { useEffect, useCallback, useState, useRef } from "react";
import { motion, AnimatePresence, useDragControls, PanInfo } from "framer-motion";
import Image from "next/image";
import { getCategoryLabel, type Photo } from "@/lib/photos";

interface LightboxProps {
  photo: Photo | null;
  photos: Photo[];
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
}

export function Lightbox({
  photo,
  photos,
  onClose,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
}: LightboxProps) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showShare, setShowShare] = useState(false);
  const constraintsRef = useRef(null);
  const dragControls = useDragControls();

  const currentIndex = photo ? photos.findIndex((p) => p.src === photo.src) : -1;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (scale > 1) {
          setScale(1);
          setPosition({ x: 0, y: 0 });
        } else {
          onClose();
        }
      } else if (e.key === "ArrowLeft" && hasPrevious && scale === 1) {
        onPrevious();
      } else if (e.key === "ArrowRight" && hasNext && scale === 1) {
        onNext();
      } else if (e.key === "+" || e.key === "=") {
        setScale((s) => Math.min(s + 0.5, 4));
      } else if (e.key === "-") {
        setScale((s) => {
          const newScale = Math.max(s - 0.5, 1);
          if (newScale === 1) setPosition({ x: 0, y: 0 });
          return newScale;
        });
      }
    },
    [onClose, onPrevious, onNext, hasPrevious, hasNext, scale]
  );

  useEffect(() => {
    if (photo) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      // Reset zoom when photo changes
      setScale(1);
      setPosition({ x: 0, y: 0 });
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [photo, handleKeyDown]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (scale > 1) {
      // When zoomed, just update position
      setPosition((prev) => ({
        x: prev.x + info.offset.x,
        y: prev.y + info.offset.y,
      }));
      return;
    }

    // Swipe to navigate when not zoomed
    const threshold = 100;
    if (info.offset.x > threshold && hasPrevious) {
      onPrevious();
    } else if (info.offset.x < -threshold && hasNext) {
      onNext();
    } else if (info.offset.y > threshold || info.offset.y < -threshold) {
      onClose();
    }
  };

  const handleZoomIn = () => {
    setScale((s) => Math.min(s + 0.5, 4));
  };

  const handleZoomOut = () => {
    setScale((s) => {
      const newScale = Math.max(s - 0.5, 1);
      if (newScale === 1) setPosition({ x: 0, y: 0 });
      return newScale;
    });
  };

  const handleShare = async () => {
    if (!photo) return;

    const shareData = {
      title: "Photo by Milli De OHara",
      text: photo.alt,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled or error
      }
    } else {
      // Fallback: copy to clipboard
      await navigator.clipboard.writeText(window.location.href);
      setShowShare(true);
      setTimeout(() => setShowShare(false), 2000);
    }
  };

  const handleDoubleClick = () => {
    if (scale > 1) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
    } else {
      setScale(2);
    }
  };

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-background/98 backdrop-blur-md flex items-center justify-center"
          onClick={() => scale === 1 && onClose()}
          ref={constraintsRef}
        >
          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-20 bg-gradient-to-b from-background/80 to-transparent">
            {/* Photo info */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                {getCategoryLabel(photo.category)}
              </span>
              <span className="text-sm text-muted-foreground hidden sm:block">
                {currentIndex + 1} / {photos.length}
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              {/* Zoom controls */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleZoomOut();
                }}
                disabled={scale <= 1}
                className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                aria-label="Zoom out"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM13 10H7" />
                </svg>
              </button>
              <span className="text-xs text-muted-foreground w-12 text-center">{Math.round(scale * 100)}%</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleZoomIn();
                }}
                disabled={scale >= 4}
                className="p-2 text-muted-foreground hover:text-foreground disabled:opacity-30 transition-colors"
                aria-label="Zoom in"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                </svg>
              </button>

              {/* Share button */}
              <div className="relative">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare();
                  }}
                  className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Share"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </button>
                <AnimatePresence>
                  {showShare && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 px-3 py-1 bg-primary text-primary-foreground text-xs rounded whitespace-nowrap"
                    >
                      Link copied!
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Close button */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close lightbox"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Previous button */}
          {hasPrevious && scale === 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onPrevious();
              }}
              className="absolute left-2 sm:left-4 md:left-8 p-2 sm:p-3 text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-full transition-colors z-10"
              aria-label="Previous image"
            >
              <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Next button */}
          {hasNext && scale === 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              className="absolute right-2 sm:right-4 md:right-8 p-2 sm:p-3 text-muted-foreground hover:text-foreground hover:bg-secondary/50 rounded-full transition-colors z-10"
              aria-label="Next image"
            >
              <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Image with swipe/drag support */}
          <motion.div
            key={photo.src}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{
              opacity: 1,
              scale: scale,
              x: position.x,
              y: position.y,
            }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            drag={scale === 1 ? "x" : true}
            dragControls={dragControls}
            dragConstraints={scale === 1 ? { left: 0, right: 0 } : constraintsRef}
            dragElastic={scale === 1 ? 0.2 : 0.1}
            onDragEnd={handleDragEnd}
            onDoubleClick={handleDoubleClick}
            className="relative w-full h-full max-w-[90vw] max-h-[80vh] m-4 cursor-grab active:cursor-grabbing"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-contain pointer-events-none select-none"
              sizes="90vw"
              priority
              draggable={false}
            />
          </motion.div>

          {/* Bottom bar - keyboard hints (desktop only) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden sm:flex items-center gap-4 text-xs text-muted-foreground bg-secondary/50 backdrop-blur-sm px-4 py-2 rounded-full">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-secondary rounded text-[10px]">ESC</kbd>
              Close
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-secondary rounded text-[10px]">←</kbd>
              <kbd className="px-1.5 py-0.5 bg-secondary rounded text-[10px]">→</kbd>
              Navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-secondary rounded text-[10px]">+</kbd>
              <kbd className="px-1.5 py-0.5 bg-secondary rounded text-[10px]">-</kbd>
              Zoom
            </span>
          </div>

          {/* Mobile swipe hint */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 sm:hidden text-xs text-muted-foreground bg-secondary/50 backdrop-blur-sm px-4 py-2 rounded-full">
            Swipe to navigate • Double-tap to zoom
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
