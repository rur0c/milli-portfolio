"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GalleryImage } from "./GalleryImage";
import { Lightbox } from "./Lightbox";
import {
  categories,
  getPhotosByCategory,
  type Category,
  type Photo,
} from "@/lib/photos";

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const filteredPhotos = useMemo(
    () => getPhotosByCategory(activeCategory),
    [activeCategory]
  );

  const currentIndex = selectedPhoto
    ? filteredPhotos.findIndex((p) => p.src === selectedPhoto.src)
    : -1;

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setSelectedPhoto(filteredPhotos[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredPhotos.length - 1) {
      setSelectedPhoto(filteredPhotos[currentIndex + 1]);
    }
  };

  return (
    <section id="work" className="py-16 md:py-24 lg:py-32 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Category Tabs - Scrollable row with counts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 md:mb-12 -mx-4 sm:mx-0"
        >
          <div className="overflow-x-auto scrollbar-hide px-4 sm:px-0 pb-2 flex sm:justify-center">
            <div className="flex gap-2 p-1.5 bg-secondary/50 rounded-lg border border-border">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setActiveCategory(category.value)}
                  className={`px-3 sm:px-4 md:px-5 py-2 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap transition-all ${
                    activeCategory === category.value
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Masonry Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-3 sm:gap-4">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <GalleryImage
                key={photo.src}
                photo={photo}
                onClick={() => setSelectedPhoto(photo)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <Lightbox
        photo={selectedPhoto}
        photos={filteredPhotos}
        onClose={() => setSelectedPhoto(null)}
        onPrevious={handlePrevious}
        onNext={handleNext}
        hasPrevious={currentIndex > 0}
        hasNext={currentIndex < filteredPhotos.length - 1}
      />
    </section>
  );
}
