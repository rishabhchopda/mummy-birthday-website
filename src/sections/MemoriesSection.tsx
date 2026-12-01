import React, { useState, useMemo, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ZoomIn } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import {
  PHOTO_CATEGORIES,
  PHOTO_MEMORIES,
  type PhotoCategory,
  type PhotoMemory,
} from '../data/photos';
import { SectionHeader } from '../components/SectionHeader';
import { LightboxModal } from '../components/LightboxModal';

const STORAGE_KEY = 'mummy_tribute_custom_captions_v1';

export const MemoriesSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<PhotoCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [customCaptions, setCustomCaptions] = useState<Record<string, string>>({});

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setCustomCaptions(JSON.parse(saved) as Record<string, string>);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return PHOTO_MEMORIES;
    return PHOTO_MEMORIES.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const getCaption = (photo: PhotoMemory) =>
    customCaptions[photo.id] ?? photo.caption;

  const handleSaveCaption = (id: string, newCaption: string) => {
    const updated = { ...customCaptions, [id]: newCaption };
    setCustomCaptions(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
  };

  const selectedPhoto =
    selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  const handlePrev = () => {
    if (selectedIndex === null || filteredPhotos.length === 0) return;
    setSelectedIndex(
      (selectedIndex - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const handleNext = () => {
    if (selectedIndex === null || filteredPhotos.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % filteredPhotos.length);
  };

  const getAspectClass = (orientation: PhotoMemory['orientation']) => {
    switch (orientation) {
      case 'portrait':
        return 'aspect-[4/5]';
      case 'landscape':
        return 'aspect-[4/3]';
      case 'square':
      default:
        return 'aspect-square';
    }
  };

  return (
    <section
      id="memories"
      className="py-16 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[var(--bg-main)]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow={SITE_CONTENT.memories.eyebrow}
          heading={SITE_CONTENT.memories.heading}
          subtitle={SITE_CONTENT.memories.supportingText}
        />

        {/* Category Filter Pills — Horizontal touch strip on mobile, wrapped on tablet/desktop */}
        <div
          className="mt-8 sm:mt-10 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar snap-x pb-1 px-0.5 sm:flex-wrap sm:overflow-visible"
          role="tablist"
          aria-label="Filter memory photographs"
        >
          {PHOTO_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSelectedIndex(null);
                }}
                className={`shrink-0 snap-start rounded-full px-4 py-2 text-xs sm:text-sm font-body tracking-wide transition-all duration-300 min-h-[42px] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] ${
                  isActive
                    ? 'bg-[var(--accent-primary)] text-[var(--bg-surface)] shadow-sm'
                    : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent-primary)]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Scrapbook & Polaroid Grid */}
        <div className="mt-9 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 items-start">
          {filteredPhotos.map((photo, index) => {
            const isPolaroid = photo.frameStyle === 'polaroid';
            const staggerOffset =
              index % 3 === 1 ? 'lg:mt-8' : index % 3 === 2 ? 'lg:mt-3' : '';

            return (
              <motion.article
                key={photo.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.7,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`px-1 sm:px-0 ${staggerOffset}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  style={
                    prefersReducedMotion || !photo.tiltDeg
                      ? undefined
                      : { transform: `rotate(${photo.tiltDeg * 0.75}deg)` }
                  }
                  aria-label={`View memory photograph: ${getCaption(photo)}`}
                  className={`group w-full text-left transition-all duration-500 hover:rotate-0 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] cursor-pointer ${
                    isPolaroid
                      ? 'bg-[var(--bg-surface)] p-3 sm:p-3.5 pb-5 sm:pb-6 rounded-xl border border-[var(--border-subtle)] shadow-[var(--shadow-polaroid)]'
                      : 'bg-[var(--bg-section-light)] p-2.5 sm:p-3 pb-4 rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)]'
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-lg bg-[var(--bg-secondary)] ${getAspectClass(
                      photo.orientation
                    )}`}
                    style={
                      photo.rotateDeg === -90 || photo.rotateDeg === 90
                        ? { containerType: 'size' }
                        : undefined
                    }
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      style={
                        photo.rotateDeg === -90 || photo.rotateDeg === 90
                          ? {
                              position: 'absolute',
                              top: '50%',
                              left: '50%',
                              width: '100cqh',
                              height: '100cqw',
                              maxWidth: 'none',
                              objectFit: 'cover',
                              objectPosition: photo.objectPosition ?? 'center',
                              transform: `translate(-50%, -50%) rotate(${photo.rotateDeg}deg)`,
                            }
                          : {
                              objectPosition:
                                photo.objectPosition ??
                                (photo.orientation === 'portrait'
                                  ? '50% 20%'
                                  : 'center'),
                            }
                      }
                      className={
                        photo.rotateDeg === -90 || photo.rotateDeg === 90
                          ? 'transition-transform duration-700 ease-out'
                          : 'w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]'
                      }
                    />

                    {/* Always subtly visible on touch devices, hover reveal on desktop */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-2.5 right-2.5 w-9 h-9 rounded-full bg-[var(--bg-surface)]/92 border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 shadow-sm"
                    >
                      <ZoomIn className="w-4 h-4 text-[var(--accent-primary)]" />
                    </span>

                    {photo.isPlaceholder && (
                      <span className="absolute top-2.5 left-2.5 rounded-full bg-[var(--bg-surface)]/92 border border-[var(--border-subtle)] px-2.5 py-0.5 text-[10px] font-body uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                        Photo Slot
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-3.5 px-1 ${
                      isPolaroid
                        ? 'font-heading italic text-[1.125rem] sm:text-xl text-[var(--text-primary)] leading-snug'
                        : 'font-body text-sm sm:text-[0.95rem] text-[var(--text-secondary)] leading-relaxed'
                    }`}
                  >
                    {getCaption(photo)}
                  </p>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Viewer */}
      <LightboxModal
        photo={selectedPhoto}
        caption={selectedPhoto ? getCaption(selectedPhoto) : ''}
        currentIndex={selectedIndex ?? 0}
        totalCount={filteredPhotos.length}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onSaveCaption={handleSaveCaption}
      />
    </section>
  );
};
