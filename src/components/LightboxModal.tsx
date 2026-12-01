import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Pencil, Check } from 'lucide-react';
import type { PhotoMemory } from '../data/photos';

interface LightboxModalProps {
  photo: PhotoMemory | null;
  caption: string;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSaveCaption: (id: string, newCaption: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photo,
  caption,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onSaveCaption,
}) => {
  const [editing, setEditing] = useState(false);
  const [draftCaption, setDraftCaption] = useState(caption);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setDraftCaption(caption);
    setEditing(false);
  }, [photo, caption]);

  // Prevent background scrolling while lightbox is open
  useEffect(() => {
    if (!photo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [photo]);

  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && !editing) onPrev();
      if (e.key === 'ArrowRight' && !editing) onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photo, editing, onClose, onPrev, onNext]);

  const handleSave = () => {
    if (!photo) return;
    onSaveCaption(photo.id, draftCaption.trim() || caption);
    setEditing(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (editing) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (editing || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (endX === null) return;
    const deltaX = endX - touchStartX.current;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) onPrev();
      else onNext();
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-8 bg-[#2E2220]/82 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Memory photograph viewer"
        >
          <motion.div
            className="relative w-full max-w-3xl max-h-[92dvh] overflow-y-auto bg-[var(--bg-main)] border border-[var(--border-subtle)] rounded-2xl p-3.5 sm:p-6 shadow-2xl overscroll-contain"
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar: Counter + Accessible Close Button */}
            <div className="flex items-center justify-between mb-2.5 sm:mb-3 px-0.5">
              <span className="font-body text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                Memory {currentIndex + 1} of {totalCount}
              </span>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close photograph"
                autoFocus
                className="w-11 h-11 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center justify-center hover:border-[var(--accent-primary)] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Container preserving full aspect ratio + swipe support */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className={`relative flex items-center justify-center bg-[var(--bg-section-light)] rounded-xl overflow-hidden border border-[var(--border-subtle)] touch-pan-y ${
                photo.rotateDeg === -90 || photo.rotateDeg === 90
                  ? 'w-full aspect-[16/9] max-h-[55dvh] sm:max-h-[62dvh]'
                  : ''
              }`}
              style={
                photo.rotateDeg === -90 || photo.rotateDeg === 90
                  ? { containerType: 'size' }
                  : undefined
              }
            >
              <img
                src={photo.src}
                alt={photo.alt}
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
                        objectFit: 'contain',
                        transform: `translate(-50%, -50%) rotate(${photo.rotateDeg}deg)`,
                      }
                    : undefined
                }
                className={
                  photo.rotateDeg === -90 || photo.rotateDeg === 90
                    ? ''
                    : 'max-h-[55dvh] sm:max-h-[62dvh] w-auto max-w-full object-contain'
                }
              />

              {/* Desktop / Tablet Side Arrows (hidden on narrow mobile to avoid overlapping faces) */}
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photograph"
                className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[var(--bg-surface)]/92 border border-[var(--border-subtle)] text-[var(--text-primary)] items-center justify-center hover:border-[var(--accent-primary)] transition-colors cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photograph"
                className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[var(--bg-surface)]/92 border border-[var(--border-subtle)] text-[var(--text-primary)] items-center justify-center hover:border-[var(--accent-primary)] transition-colors cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Touch Prev / Next Bar */}
            {totalCount > 1 && (
              <div className="mt-3 flex sm:hidden items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photograph"
                  className="inline-flex items-center justify-center gap-1.5 flex-1 min-h-[44px] rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-body uppercase tracking-[0.14em] text-[var(--text-primary)] active:bg-[var(--bg-secondary)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 text-[var(--accent-primary)]" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photograph"
                  className="inline-flex items-center justify-center gap-1.5 flex-1 min-h-[44px] rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-body uppercase tracking-[0.14em] text-[var(--text-primary)] active:bg-[var(--bg-secondary)] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4 text-[var(--accent-primary)]" />
                </button>
              </div>
            )}

            {/* Editable Caption Area */}
            <div className="mt-4 pt-1 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {editing ? (
                <div className="flex-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    value={draftCaption}
                    onChange={(e) => setDraftCaption(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSave();
                    }}
                    className="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[var(--bg-surface)] border border-[var(--accent-primary)] text-sm font-body text-[var(--text-primary)] focus:outline-none"
                    aria-label="Edit photo caption"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent-primary)] text-[var(--bg-surface)] px-5 py-2.5 min-h-[44px] text-xs font-body tracking-wider cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Save Caption
                  </button>
                </div>
              ) : (
                <>
                  <p className="font-heading italic text-lg sm:text-2xl text-[var(--text-primary)] leading-snug">
                    {caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => setEditing(true)}
                    className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs font-body text-[var(--text-secondary)] hover:text-[var(--accent-primary)] border border-[var(--border-subtle)] rounded-full px-3.5 py-2 min-h-[40px] transition-colors cursor-pointer shrink-0"
                  >
                    <Pencil className="w-3 h-3" />
                    Edit Caption
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
