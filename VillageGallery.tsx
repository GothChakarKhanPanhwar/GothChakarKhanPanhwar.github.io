import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  FolderGit2,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import {
  FALLBACK_GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  GalleryPhoto,
} from '../data/villageData';

interface CommentEntry {
  id: string;
  name: string;
  text: string;
  createdAt: string;
  reported?: boolean;
}

const HEARTS_STORAGE_KEY = 'gckp_gallery_hearts_v1';
const USER_LIKED_STORAGE_KEY = 'gckp_gallery_user_liked_v1';
const COMMENTS_STORAGE_KEY = 'gckp_gallery_comments_v1';

const PAGE_SIZE = 6;

const loadJsonStorage = <T,>(key: string, fallback: T): T => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const VillageGallery: React.FC = () => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(FALLBACK_GALLERY_ITEMS);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showUploadGuide, setShowUploadGuide] = useState<boolean>(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  // Heart reactions state (persisted locally unless optional Supabase is configured)
  const [heartCounts, setHeartCounts] = useState<Record<string, number>>(() =>
    loadJsonStorage<Record<string, number>>(HEARTS_STORAGE_KEY, {})
  );
  const [likedByUser, setLikedByUser] = useState<Record<string, boolean>>(() =>
    loadJsonStorage<Record<string, boolean>>(USER_LIKED_STORAGE_KEY, {})
  );
  const [animatingHeart, setAnimatingHeart] = useState<string | null>(null);

  // Local demo comments state (clearly labeled as local-only)
  const [commentsByPhoto, setCommentsByPhoto] = useState<Record<string, CommentEntry[]>>(() =>
    loadJsonStorage<Record<string, CommentEntry[]>>(COMMENTS_STORAGE_KEY, {})
  );
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [commentFeedback, setCommentFeedback] = useState<{
    type: 'error' | 'success';
    text: string;
  } | null>(null);

  // Dynamically load /data/gallery.json so GitHub Pages owners never edit HTML/CSS
  useEffect(() => {
    let active = true;
    fetch('./data/gallery.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('Unable to load gallery.json');
        return res.json();
      })
      .then((data: unknown) => {
        if (!active || !Array.isArray(data) || data.length === 0) return;
        const sanitized = data.filter(
          (item): item is GalleryPhoto =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.image === 'string' &&
            typeof item.title === 'string'
        );
        if (sanitized.length > 0) {
          setPhotos(sanitized);
        }
      })
      .catch(() => {
        // Keep verified fallback gallery items if static manifest isn't reachable
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'All') return photos;
    return photos.filter(
      (p) => p.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [photos, activeCategory]);

  const displayedPhotos = filteredPhotos.slice(0, visibleCount);
  const activePhoto = selectedIndex !== null ? filteredPhotos[selectedIndex] ?? null : null;

  const persistHearts = (counts: Record<string, number>, liked: Record<string, boolean>) => {
    try {
      window.localStorage.setItem(HEARTS_STORAGE_KEY, JSON.stringify(counts));
      window.localStorage.setItem(USER_LIKED_STORAGE_KEY, JSON.stringify(liked));
    } catch {
      // Storage unavailable (private browsing)
    }
  };

  const toggleHeart = (photoId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const currentlyLiked = Boolean(likedByUser[photoId]);
    const currentCount = heartCounts[photoId] ?? 0;
    const nextLiked = { ...likedByUser, [photoId]: !currentlyLiked };
    const nextCounts = {
      ...heartCounts,
      [photoId]: currentlyLiked ? Math.max(0, currentCount - 1) : currentCount + 1,
    };
    setLikedByUser(nextLiked);
    setHeartCounts(nextCounts);
    persistHearts(nextCounts, nextLiked);
    setAnimatingHeart(photoId);
    window.setTimeout(() => {
      setAnimatingHeart((prev) => (prev === photoId ? null : prev));
    }, 340);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setCommentFeedback(null);
  }, []);

  const goPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
    setCommentFeedback(null);
  }, [filteredPhotos.length]);

  const goNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
    setCommentFeedback(null);
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIndex, closeLightbox, goPrev, goNext]);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePhoto) return;

    // Basic honeypot spam protection
    if (honeypot.trim().length > 0) {
      setCommentFeedback({ type: 'error', text: 'Submission blocked by spam check.' });
      return;
    }

    const cleanName = commentName.trim();
    const cleanText = commentText.trim();

    if (cleanName.length < 2 || cleanName.length > 60) {
      setCommentFeedback({
        type: 'error',
        text: 'Please enter a valid name (2–60 characters).',
      });
      return;
    }
    if (cleanText.length < 3 || cleanText.length > 500) {
      setCommentFeedback({
        type: 'error',
        text: 'Please enter a comment between 3 and 500 characters.',
      });
      return;
    }

    const blockedTerms = ['http://', 'https://', 'casino', 'viagra'];
    const lowerText = cleanText.toLowerCase();
    if (blockedTerms.some((term) => lowerText.includes(term))) {
      setCommentFeedback({
        type: 'error',
        text: 'Links and promotional text are not allowed in comments.',
      });
      return;
    }

    const newEntry: CommentEntry = {
      id: `c-${Date.now()}`,
      name: cleanName,
      text: cleanText,
      createdAt: new Date().toLocaleString('en-PK', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    const existing = commentsByPhoto[activePhoto.id] ?? [];
    const updated = {
      ...commentsByPhoto,
      [activePhoto.id]: [newEntry, ...existing],
    };
    setCommentsByPhoto(updated);
    try {
      window.localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
    setCommentName('');
    setCommentText('');
    setCommentFeedback({
      type: 'success',
      text: 'Comment saved locally in your browser (demonstration mode).',
    });
  };

  const handleReportComment = (photoId: string, commentId: string) => {
    const existing = commentsByPhoto[photoId] ?? [];
    const updated = {
      ...commentsByPhoto,
      [photoId]: existing.map((item) =>
        item.id === commentId ? { ...item, reported: true } : item
      ),
    };
    setCommentsByPhoto(updated);
    try {
      window.localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
  };

  const renderPhotoFallback = (title: string) => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0F4C36]/10 via-[#E7F0EB] to-[#F6EED9] p-6 text-center">
      <ImageIcon className="w-8 h-8 text-[#0F4C36]/60 mb-2" aria-hidden="true" />
      <p className="text-xs font-medium text-[#0F3B2A]">{title}</p>
    </div>
  );

  return (
    <section id="gallery" className="py-20 lg:py-24 bg-[#F3F7F4] border-y border-[#DCE5DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#7F5D17] mb-2">
              Village Photo Archive · Static GitHub Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0F3B2A] leading-tight">
              Explore Our Village Gallery
            </h2>
            <p className="mt-3 text-base text-[#3D5247] leading-relaxed">
              Beautiful Moments, Places, People and Memories of Goth Chakar Khan Panhwar.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowUploadGuide((prev) => !prev)}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2.5 rounded-lg border border-[#CBD7CE] bg-white text-sm font-medium text-[#0F4C36] hover:bg-[#E7F0EB] transition-colors whitespace-nowrap min-h-[42px]"
          >
            <FolderGit2 className="w-4 h-4 text-[#9F7520]" aria-hidden="true" />
            <span>{showUploadGuide ? 'Hide Photo Upload Guide' : 'How to Add Photos'}</span>
          </button>
        </div>

        {/* Simple GitHub Mobile Photo Upload Guide (No Login / No Admin Panel) */}
        {showUploadGuide && (
          <div className="mb-10 rounded-2xl bg-white border border-[#DCE5DE] p-6 sm:p-8 animate-fade-in">
            <h3 className="font-serif text-2xl font-semibold text-[#0F3B2A] mb-2">
              Simple Photo Upload Method (No Login or Admin Panel)
            </h3>
            <p className="text-sm text-[#3D5247] mb-4 max-w-3xl leading-relaxed">
              To keep this website secure and simple for GitHub Pages, there is no login, password,
              or admin dashboard. New photos are added directly through the GitHub mobile app or
              Android browser and published after committing changes.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-[#283B32]">
              <ol className="list-decimal list-inside space-y-2 leading-relaxed">
                <li>
                  Upload your image file into <code className="font-mono text-xs bg-[#F3F7F4] px-1.5 py-0.5 rounded">/assets/gallery/</code> inside the GitHub repository.
                </li>
                <li>
                  Open <code className="font-mono text-xs bg-[#F3F7F4] px-1.5 py-0.5 rounded">/data/gallery.json</code> and tap the Edit (pencil) icon.
                </li>
                <li>
                  Add a new entry with the exact filename, title, description, category, and date.
                </li>
                <li>Commit the changes. GitHub Pages automatically updates the gallery after publishing.</li>
              </ol>
              <pre className="rounded-xl bg-[#092117] text-[#E0C37F] p-4 text-xs font-mono overflow-x-auto leading-relaxed">
{`{
  "id": "village-002",
  "image": "assets/gallery/village-002.jpg",
  "title": "Village View",
  "description": "A beautiful view of our village.",
  "category": "Village Views",
  "date": "2026-12-19"
}`}
              </pre>
            </div>
            <p className="mt-4 text-xs text-[#5A6F63]">
              Note: Full 10-step Android instructions are included in <code className="font-mono">ANDROID_PHOTO_UPLOAD_TUTORIAL.md</code> inside the project source package. Heart counts and comments below currently run in local browser demonstration mode unless optional Supabase backend tables are connected.
            </p>
          </div>
        )}

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery photo categories"
          className="flex flex-wrap gap-2 mb-8"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveCategory(category);
                  setVisibleCount(PAGE_SIZE);
                  setSelectedIndex(null);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-medium transition-colors whitespace-nowrap min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C36] ${
                  isSelected
                    ? 'bg-[#0F4C36] text-white'
                    : 'bg-white text-[#3D5247] border border-[#DCE5DE] hover:border-[#0F4C36]/40 hover:text-[#0F4C36]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {displayedPhotos.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#DCE5DE] py-16 px-6 text-center">
            <ImageIcon className="w-9 h-9 text-[#5A6F63] mx-auto mb-3" aria-hidden="true" />
            <h3 className="font-serif text-2xl font-semibold text-[#0F3B2A]">
              No photographs in {activeCategory} yet
            </h3>
            <p className="text-sm text-[#5A6F63] mt-2 max-w-md mx-auto">
              Upload new images into <code className="font-mono">/assets/gallery/</code> and list them in{' '}
              <code className="font-mono">/data/gallery.json</code> under &ldquo;{activeCategory}&rdquo; to display them here.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-5 px-4 py-2 rounded-lg bg-[#0F4C36] text-white text-sm font-medium hover:bg-[#0B3928] transition-colors"
            >
              Show All Photos
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedPhotos.map((photo, idx) => {
                const isLiked = Boolean(likedByUser[photo.id]);
                const count = heartCounts[photo.id] ?? 0;
                const commentCount = (commentsByPhoto[photo.id] ?? []).filter(
                  (c) => !c.reported
                ).length;

                return (
                  <article
                    key={photo.id}
                    className="group rounded-2xl bg-white border border-[#DCE5DE] overflow-hidden flex flex-col transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(15,76,54,0.08)]"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(idx)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#E7F0EB] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0F4C36]"
                      aria-label={`Open full view of ${photo.title}`}
                    >
                      {brokenImages[photo.id] ? (
                        renderPhotoFallback(photo.title)
                      ) : (
                        <img
                          src={`./${photo.image.replace(/^\/+/, '')}`}
                          alt={photo.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [photo.id]: true }))
                          }
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      )}
                    </button>

                    <div className="p-5 flex-1 flex flex-col">
                      <div className="flex items-center gap-2 text-xs text-[#5A6F63] mb-2">
                        <span className="font-medium text-[#7F5D17]">{photo.category}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={photo.date} className="tabular-nums">
                          {photo.date}
                        </time>
                      </div>

                      <h3 className="font-serif text-xl font-semibold text-[#0F3B2A] leading-snug">
                        <button
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          className="text-start hover:text-[#176146] transition-colors"
                        >
                          {photo.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm text-[#3D5247] leading-relaxed line-clamp-2 flex-1">
                        {photo.description}
                      </p>

                      {/* Heart Reaction (Only reaction allowed) + Comment Count */}
                      <div className="mt-4 pt-3 border-t border-[#EDF2EE] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={(e) => toggleHeart(photo.id, e)}
                          aria-pressed={isLiked}
                          aria-label={isLiked ? `Remove heart from ${photo.title}` : `Send heart to ${photo.title}`}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors min-h-[36px] ${
                            isLiked
                              ? 'bg-red-50 text-red-700'
                              : 'text-[#3D5247] hover:bg-[#F3F7F4]'
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 transition-colors ${
                              isLiked ? 'fill-red-600 text-red-600' : 'text-[#5A6F63]'
                            } ${animatingHeart === photo.id ? 'animate-heart-pop' : ''}`}
                            aria-hidden="true"
                          />
                          <span className="tabular-nums">{count}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedIndex(idx)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-[#3D5247] hover:bg-[#F3F7F4] transition-colors min-h-[36px]"
                          aria-label={`View ${commentCount} comments on ${photo.title}`}
                        >
                          <MessageCircle className="w-4 h-4 text-[#5A6F63]" aria-hidden="true" />
                          <span className="tabular-nums">{commentCount}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {filteredPhotos.length > visibleCount && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="px-6 py-3 rounded-lg bg-[#0F4C36] text-white text-sm font-semibold hover:bg-[#0B3928] transition-colors min-h-[44px]"
                >
                  Load More Photos
                </button>
              </div>
            )}

            <p className="mt-8 text-xs text-[#5A6F63] text-center">
              Heart reactions and visitor comments currently use local browser demonstration storage and are not shared across devices until optional Supabase backend integration is configured.
            </p>
          </>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#092117]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-6xl bg-white rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo lightbox"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-white/90 text-[#0F3B2A] hover:bg-white shadow flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C36]"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left: Image Viewer */}
            <div className="lg:col-span-7 relative bg-[#092117] flex items-center justify-center min-h-[260px] max-h-[55vh] lg:max-h-[92vh]">
              {brokenImages[activePhoto.id] ? (
                renderPhotoFallback(activePhoto.title)
              ) : (
                <img
                  src={`./${activePhoto.image.replace(/^\/+/, '')}`}
                  alt={activePhoto.title}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({ ...prev, [activePhoto.id]: true }))
                  }
                  className="w-full h-full object-contain max-h-[55vh] lg:max-h-[92vh]"
                />
              )}

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Right: Metadata, Heart & Comments */}
            <div className="lg:col-span-5 flex flex-col max-h-[45vh] lg:max-h-[92vh] overflow-y-auto p-5 sm:p-6">
              <div className="flex items-center gap-2 text-xs text-[#5A6F63] mb-2 pr-10">
                <span className="font-medium text-[#7F5D17]">{activePhoto.category}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={activePhoto.date} className="tabular-nums">
                  {activePhoto.date}
                </time>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {selectedIndex + 1} / {filteredPhotos.length}
                </span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-[#0F3B2A] leading-snug">
                {activePhoto.title}
              </h3>
              <p className="mt-2 text-sm text-[#3D5247] leading-relaxed">
                {activePhoto.description}
              </p>

              {/* Heart Action */}
              <div className="mt-4 pb-4 border-b border-[#DCE5DE] flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => toggleHeart(activePhoto.id)}
                  aria-pressed={Boolean(likedByUser[activePhoto.id])}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold border transition-colors min-h-[40px] ${
                    likedByUser[activePhoto.id]
                      ? 'bg-red-50 border-red-200 text-red-700'
                      : 'bg-white border-[#CBD7CE] text-[#0F3B2A] hover:bg-[#F3F7F4]'
                  }`}
                >
                  <Heart
                    className={`w-4 h-4 ${
                      likedByUser[activePhoto.id] ? 'fill-red-600 text-red-600' : 'text-[#5A6F63]'
                    } ${animatingHeart === activePhoto.id ? 'animate-heart-pop' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{likedByUser[activePhoto.id] ? 'Hearted' : 'Send Heart'}</span>
                  <span className="tabular-nums">({heartCounts[activePhoto.id] ?? 0})</span>
                </button>
              </div>

              {/* Comments Section (Honest Local Demonstration Notice) */}
              <div className="mt-4 flex-1 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0F3B2A]">
                    Comments ({(commentsByPhoto[activePhoto.id] ?? []).filter((c) => !c.reported).length})
                  </h4>
                  <span className="text-[11px] font-medium text-[#7F5D17]">
                    Local Demo Mode
                  </span>
                </div>

                <p className="text-xs text-[#5A6F63] bg-[#F3F7F4] rounded-lg px-3 py-2 leading-relaxed">
                  Comments entered here are stored only inside this browser for demonstration. They
                  are not shared with other visitors until optional Supabase integration is set up.
                  Email addresses are never requested or displayed.
                </p>

                <form onSubmit={handleCommentSubmit} className="space-y-3" noValidate>
                  {/* Honeypot field hidden from human visitors */}
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />
                  <div>
                    <label htmlFor="visitor-name" className="block text-xs font-medium text-[#283B32] mb-1">
                      Your Name
                    </label>
                    <input
                      id="visitor-name"
                      type="text"
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                      maxLength={60}
                      placeholder="Enter your name"
                      className="w-full px-3 py-2 rounded-lg border border-[#CBD7CE] text-sm text-[#12231B] focus:outline-none focus:ring-2 focus:ring-[#0F4C36]"
                    />
                  </div>
                  <div>
                    <label htmlFor="visitor-comment" className="block text-xs font-medium text-[#283B32] mb-1">
                      Comment
                    </label>
                    <textarea
                      id="visitor-comment"
                      rows={2}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      maxLength={500}
                      placeholder="Share a respectful note about this photograph"
                      className="w-full px-3 py-2 rounded-lg border border-[#CBD7CE] text-sm text-[#12231B] focus:outline-none focus:ring-2 focus:ring-[#0F4C36] resize-none"
                    />
                  </div>
                  {commentFeedback && (
                    <p
                      className={`text-xs font-medium ${
                        commentFeedback.type === 'error' ? 'text-red-700' : 'text-[#0F4C36]'
                      }`}
                    >
                      {commentFeedback.text}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0F4C36] text-white text-xs font-semibold hover:bg-[#0B3928] transition-colors min-h-[38px]"
                  >
                    <Send className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Post Comment</span>
                  </button>
                </form>

                {/* Comment List */}
                <div className="space-y-3 pt-2">
                  {(commentsByPhoto[activePhoto.id] ?? []).length === 0 ? (
                    <p className="text-xs text-[#5A6F63] italic">
                      No comments yet for this photograph.
                    </p>
                  ) : (
                    (commentsByPhoto[activePhoto.id] ?? []).map((entry) =>
                      entry.reported ? (
                        <div
                          key={entry.id}
                          className="rounded-lg bg-[#F3F7F4] px-3 py-2 text-xs text-[#5A6F63] italic"
                        >
                          This comment was flagged for review and hidden.
                        </div>
                      ) : (
                        <div
                          key={entry.id}
                          className="rounded-lg border border-[#E7ECE8] bg-[#FAFBF9] p-3"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <span className="text-xs font-semibold text-[#0F3B2A]">
                                {entry.name}
                              </span>
                              <span className="text-[11px] text-[#5A6F63] mx-1.5">·</span>
                              <span className="text-[11px] text-[#5A6F63] tabular-nums">
                                {entry.createdAt}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleReportComment(activePhoto.id, entry.id)}
                              title="Report inappropriate comment"
                              aria-label={`Report comment by ${entry.name}`}
                              className="text-[#5A6F63] hover:text-red-700 p-1 rounded transition-colors"
                            >
                              <Flag className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="text-xs text-[#283B32] mt-1.5 leading-relaxed">
                            {entry.text}
                          </p>
                        </div>
                      )
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
