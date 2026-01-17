"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { getCategoryLabel, type Photo } from "@/lib/photos";

interface GalleryImageProps {
  photo: Photo;
  onClick: () => void;
}

export function GalleryImage({ photo, onClick }: GalleryImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="break-inside-avoid mb-3 sm:mb-4"
    >
      <div
        className="relative overflow-hidden rounded-lg cursor-none group bg-secondary"
        onClick={onClick}
      >
        {/* Loading placeholder */}
        <div
          className={`absolute inset-0 bg-secondary transition-opacity duration-500 ${
            isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-secondary via-border to-secondary" />
        </div>

        <Image
          src={photo.src}
          alt={photo.alt}
          width={600}
          height={400}
          quality={75}
          loading="lazy"
          className={`w-full h-auto object-cover transition-all duration-500 group-hover:scale-105 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setIsLoaded(true)}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Category tag */}
        <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-2 group-hover:translate-y-0">
          <span className="text-[10px] sm:text-xs font-medium text-white/90 bg-black/50 backdrop-blur-sm px-2 py-1 rounded">
            {getCategoryLabel(photo.category)}
          </span>
        </div>

        {/* Custom cursor / View indicator */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/90 backdrop-blur-sm flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
            <svg
              className="w-6 h-6 sm:w-8 sm:h-8 text-white"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
        </div>

        {/* Bottom info bar */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <p className="text-xs sm:text-sm text-white/80 truncate">{photo.alt}</p>
        </div>
      </div>
    </motion.div>
  );
}
