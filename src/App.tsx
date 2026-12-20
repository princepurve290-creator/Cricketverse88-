import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Bell,
  BellRing,
  Play,
  PlayCircle,
  Plus,
  Tv,
  Check,
  Heart,
  Lock,
  LogOut,
  Pencil,
  Trash2,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  CATEGORY_LABELS,
  CHANNEL_ASSETS,
  FILTER_TABS,
  FilterCategory,
  STORAGE_KEYS,
  VideoClip,
  loadStoredBoolean,
  loadStoredClips,
  loadStoredIds,
  saveStoredBoolean,
  saveStoredClips,
  saveStoredIds,
} from './data/channelData';
import { SmartImage } from './components/SmartImage';
import { AddVideoPanel } from './components/AddVideoPanel';
import { VideoLightboxModal } from './components/VideoLightboxModal';
import { AdminLoginModal } from './components/AdminLoginModal';

export default function App() {
  const [clips, setClips] = useState<VideoClip[]>(() => loadStoredClips());
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [isSubscribed, setIsSubscribed] = useState<boolean>(() =>
    loadStoredBoolean(STORAGE_KEYS.subscribed)
  );
  const [likedIds, setLikedIds] = useState<string[]>(() =>
    loadStoredIds(STORAGE_KEYS.likedIds)
  );
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isAddPanelOpen, setIsAddPanelOpen] = useState(false);
  const [editingClip, setEditingClip] = useState<VideoClip | null>(null);
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    saveStoredClips(clips);
  }, [clips]);

  useEffect(() => {
    saveStoredBoolean(STORAGE_KEYS.subscribed, isSubscribed);
  }, [isSubscribed]);

  useEffect(() => {
    saveStoredIds(STORAGE_KEYS.likedIds, likedIds);
  }, [likedIds]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const filteredClips = useMemo(() => {
    if (activeFilter === 'all') return clips;
    return clips.filter((clip) => clip.category === activeFilter);
  }, [clips, activeFilter]);

  const selectedClip = useMemo(
    () => clips.find((clip) => clip.id === selectedClipId) ?? null,
    [clips, selectedClipId]
  );

  const handleToggleSubscribe = () => {
    setIsSubscribed((prev) => {
      const next = !prev;
      showToast(
        next
          ? 'CricketVerse88 subscribe ho gaya! Naye clips yahan milenge.'
          : 'Subscription hata diya gaya.'
      );
      return next;
    });
  };

  const handleSaveClip = (savedClip: VideoClip, isEdit: boolean) => {
    if (!isAdmin) return;
    if (isEdit) {
      setClips((prev) =>
        prev.map((clip) => (clip.id === savedClip.id ? savedClip : clip))
      );
      showToast(`"${savedClip.title}" update ho gaya!`);
    } else {
      setClips((prev) => [savedClip, ...prev]);
      setActiveFilter('all');
      showToast(`"${savedClip.title}" website par add ho gaya!`);
    }
    setIsAddPanelOpen(false);
    setEditingClip(null);
  };

  const handleOpenAddPanel = () => {
    if (!isAdmin) return;
    setEditingClip(null);
    setIsAddPanelOpen((prev) => (editingClip ? true : !prev));
  };

  const handleStartEditClip = (clip: VideoClip) => {
    if (!isAdmin) return;
    setSelectedClipId(null);
    setEditingClip(clip);
    setIsAddPanelOpen(true);
    const videosEl = document.getElementById('videos');
    if (videosEl) videosEl.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteClip = (id: string) => {
    if (!isAdmin) return;
    setClips((prev) => prev.filter((clip) => clip.id !== id));
    setLikedIds((prev) => prev.filter((likedId) => likedId !== id));
    if (editingClip?.id === id) {
      setEditingClip(null);
      setIsAddPanelOpen(false);
    }
    setSelectedClipId(null);
    showToast('Clip hata diya gaya.');
  };

  const handleAdminUnlock = () => {
    setIsAdmin(true);
    setIsAdminModalOpen(false);
    showToast('Admin mode unlock ho gaya.');
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    setIsAddPanelOpen(false);
    setEditingClip(null);
    showToast('Admin mode lock ho gaya.');
  };

  const handleToggleLike = (id: string) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleShareClip = async (clip: VideoClip) => {
    const shareText = clip.youtubeUrl
      ? clip.youtubeUrl
      : `${window.location.origin}${window.location.pathname}#videos`;
    try {
      await navigator.clipboard.writeText(shareText);
      showToast('Link copy ho gaya — ab share karein!');
    } catch {
      showToast('Link ready hai: address bar se copy karein.');
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      {/* 1. Top Header: Clean 3-Zone Bar */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
        <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            <SmartImage
              src={CHANNEL_ASSETS.logo}
              alt="CricketVerse88 channel logo"
              fallbackVariant="avatar"
              className="w-11 h-11 rounded-full object-contain shrink-0 drop-shadow-sm"
            />
            <span className="font-headline text-[21px] leading-none font-extrabold tracking-[-0.03em]">
              <span className="text-on-surface">Cricket</span>
              <span className="text-primary">Verse</span>
              <span className="text-secondary">88</span>
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8"
          >
            <a
              href="#top"
              className="font-label text-[14px] font-semibold text-on-surface hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </a>
            <a
              href="#videos"
              className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              Videos &amp; Clips
            </a>
            <a
              href="#about"
              className="font-label text-[14px] font-semibold text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap shrink-0"
            >
              Mere Baare Mein
            </a>
          </nav>

          <button
            type="button"
            onClick={handleToggleSubscribe}
            aria-pressed={isSubscribed}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-label text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              isSubscribed
                ? 'bg-surface-container border border-outline-variant text-on-surface hover:bg-surface-container-high'
                : 'bg-primary text-on-primary hover:bg-primary-container'
            }`}
          >
            {isSubscribed ? (
              <BellRing className="w-4 h-4 text-primary" aria-hidden="true" />
            ) : (
              <Bell className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{isSubscribed ? 'Subscribed' : 'Subscribe Karo'}</span>
          </button>
        </div>
      </header>

      <main
        id="top"
        className="flex-1 w-full max-w-[1280px] mx-auto px-6 py-8 flex flex-col gap-12"
      >
        {/* 2. Channel Banner + Quick Actions */}
        <section
          aria-label="Channel banner and quick actions"
          className="flex flex-col gap-6"
        >
          <div className="rounded-xl overflow-hidden border border-outline-variant bg-surface-container-highest aspect-[21/9] max-h-[400px] w-full">
            <SmartImage
              src={CHANNEL_ASSETS.banner}
              alt="CricketVerse88 official channel banner — Multi-Genre Content Hub"
              fallbackVariant="banner"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-5 min-w-0">
              <SmartImage
                src={CHANNEL_ASSETS.logo}
                alt="CricketVerse88 avatar"
                fallbackVariant="avatar"
                className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-full object-contain shrink-0 drop-shadow-md"
              />
              <div className="flex flex-col gap-1 min-w-0">
                <h1 className="font-headline text-[30px] sm:text-[36px] leading-[1.08] font-extrabold tracking-[-0.035em] text-balance">
                  <span className="text-on-surface">Cricket</span>
                  <span className="text-primary">Verse</span>
                  <span className="text-secondary">88</span>
                </h1>
                <p className="font-mono text-[12px] font-medium text-on-surface-variant tracking-tight">
                  <span className="text-primary font-semibold">@cricketverse88</span>{' '}
                  <span aria-hidden="true" className="mx-1">·</span> Multi-Genre
                  Entertainment
                </p>
                <p className="font-body text-[14px] leading-5 text-on-surface-variant max-w-prose mt-0.5">
                  Rangdari clips, desi entertainment, aur viral videos — ek
                  click mein subscribe karein aur saare naye clips dekhein.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleToggleSubscribe}
                aria-pressed={isSubscribed}
                className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-label text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  isSubscribed
                    ? 'bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-container'
                    : 'bg-primary text-on-primary hover:bg-primary-container'
                }`}
              >
                {isSubscribed ? (
                  <Check className="w-4 h-4 text-primary" aria-hidden="true" />
                ) : (
                  <Tv className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {isSubscribed ? 'Subscribed!' : 'Subscribe Channel'}
                </span>
              </button>

              <a
                href="#videos"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary text-on-secondary px-6 py-3 font-label text-[14px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                <PlayCircle className="w-4 h-4" aria-hidden="true" />
                <span>Videos Dekho</span>
              </a>
            </div>
          </div>
        </section>

        {/* 3. Videos & Clips Section */}
        <section
          id="videos"
          aria-label="Videos and clips"
          className="flex flex-col gap-6 pt-8 border-t border-outline-variant scroll-mt-24"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="flex flex-col gap-1.5">
              <h2 className="font-headline text-[30px] sm:text-[40px] leading-tight font-bold text-on-surface tracking-tight text-balance">
                Videos &amp; Rangdari Clips
              </h2>
              <p className="font-body text-[16px] leading-6 text-on-surface-variant">
                {isAdmin
                  ? 'Admin mode active — clips add, edit, ya delete karein.'
                  : 'Apne pasand ke clips aur trending videos dekhein.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="tablist"
                aria-label="Clip categories"
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-surface-container-low border border-outline-variant"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`rounded-full px-4 py-2 font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                        isActive
                          ? 'bg-on-surface text-surface'
                          : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {isAdmin && (
                <>
                  <button
                    type="button"
                    onClick={handleOpenAddPanel}
                    aria-expanded={isAddPanelOpen && !editingClip}
                    className="inline-flex items-center gap-1.5 rounded-full bg-secondary text-on-secondary px-4 py-2.5 font-label text-[13px] font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>Naya Video Add Karein</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleAdminLogout}
                    className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2.5 font-label text-[13px] font-semibold text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                  >
                    <LogOut className="w-4 h-4" aria-hidden="true" />
                    <span>Exit Admin</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {isAdmin && isAddPanelOpen && (
            <AddVideoPanel
              editingClip={editingClip}
              onSave={handleSaveClip}
              onClose={() => {
                setIsAddPanelOpen(false);
                setEditingClip(null);
              }}
            />
          )}

          {filteredClips.length === 0 ? (
            <div className="rounded-xl bg-surface-container-low border border-outline-variant py-14 px-6 text-center flex flex-col items-center gap-3">
              <p className="font-title text-[16px] font-semibold text-on-surface">
                Is category mein abhi koi clip nahi hai.
              </p>
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingClip(null);
                    setIsAddPanelOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary text-on-primary px-5 py-2.5 font-label text-[14px] font-semibold hover:bg-primary-container transition-colors"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Pehla Clip Add Karein</span>
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
              {filteredClips.map((clip) => {
                const isLiked = likedIds.includes(clip.id);
                return (
                  <article
                    key={clip.id}
                    className="group rounded-lg bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col h-full transition-colors hover:border-primary"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedClipId(clip.id)}
                      className="text-left flex flex-col flex-1 w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary"
                    >
                      <div className="relative aspect-video bg-surface-container-high w-full overflow-hidden">
                        <SmartImage
                          src={clip.thumbnail}
                          alt={clip.title}
                          fallbackLabel={clip.title}
                          className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                          <span className="w-11 h-11 rounded-full bg-on-surface/80 text-surface flex items-center justify-center opacity-0 scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-150">
                            <Play
                              className="w-5 h-5 translate-x-[1px]"
                              fill="currentColor"
                              aria-hidden="true"
                            />
                          </span>
                        </div>
                        <span className="absolute bottom-2 right-2 rounded-sm bg-on-surface/85 text-surface px-2 py-0.5 font-mono text-[12px] font-medium tabular-nums">
                          {clip.duration}
                        </span>
                      </div>

                      <div className="p-4 flex flex-col justify-between flex-1 gap-3 w-full">
                        <h3 className="font-title text-[16px] leading-[22px] font-semibold text-on-surface group-hover:text-primary transition-colors text-balance">
                          {clip.title}
                        </h3>
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span className="font-mono text-[12px] text-on-surface-variant truncate">
                            {CATEGORY_LABELS[clip.category]}
                            <span className="mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-label text-secondary font-semibold">
                              {clip.badge}
                            </span>
                          </span>
                          {isLiked && (
                            <Heart
                              className="w-3.5 h-3.5 text-secondary shrink-0"
                              fill="currentColor"
                              aria-label="Liked"
                            />
                          )}
                        </div>
                      </div>
                    </button>

                    {isAdmin && (
                      <div className="px-4 py-2.5 border-t border-outline-variant bg-surface-container-low/70 flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleStartEditClip(clip)}
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1 font-label text-[12px] font-semibold text-on-surface hover:bg-surface-container transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                        >
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteClip(clip.id)}
                          className="inline-flex items-center gap-1 rounded-full px-3 py-1 font-label text-[12px] font-semibold text-error hover:bg-error-container/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-error"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Delete</span>
                        </button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 4. Mere Baare Mein (Creator Image + Channel Story) */}
        <section
          id="about"
          aria-label="About creator and channel"
          className="rounded-xl bg-surface-container-low border border-outline-variant p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center scroll-mt-24"
        >
          <div className="lg:col-span-4">
            <div className="rounded-lg overflow-hidden border border-outline-variant aspect-square bg-surface-container-high">
              <SmartImage
                src={CHANNEL_ASSETS.creatorPhoto}
                alt="CricketVerse88 creator photo"
                fallbackVariant="portrait"
                fallbackLabel="CricketVerse88 Creator"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[12px] font-medium text-primary">
                Mere Baare Mein <span aria-hidden="true">·</span> Creator
              </span>
              <h2 className="font-headline text-[28px] sm:text-[40px] leading-tight font-bold text-on-surface tracking-tight text-balance">
                CricketVerse88 — Multi-Genre Hub
              </h2>
            </div>

            <p className="font-body text-[16px] leading-relaxed text-on-surface-variant max-w-prose">
              Namaste! CricketVerse88 sirf ek naam hai — is channel par aapko
              milta hai pure entertainment, rangdari style clips, comedy skits,
              aur multi-genre videos. Aap yahan aasani se naye clips dekh sakte
              hain, channel subscribe kar sakte hain, aur aage aur bhi naye
              features aur videos judte rahenge.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-outline-variant">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="flex flex-col gap-1 pt-2">
                  <span
                    className={`font-mono text-[16px] font-semibold ${
                      item.accent === 'secondary'
                        ? 'text-secondary'
                        : 'text-primary'
                    }`}
                  >
                    {item.title}
                  </span>
                  <p className="font-body text-[14px] leading-5 text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-outline-variant bg-surface-container-low mt-12">
        <div className="max-w-[1280px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <SmartImage
              src={CHANNEL_ASSETS.logo}
              alt="CricketVerse88 icon"
              fallbackVariant="avatar"
              className="w-9 h-9 rounded-full object-contain shrink-0 drop-shadow-sm"
            />
            <span className="font-headline text-[19px] leading-none font-extrabold tracking-[-0.03em]">
              <span className="text-on-surface">Cricket</span>
              <span className="text-primary">Verse</span>
              <span className="text-secondary">88</span>
            </span>
            <span className="font-body text-[14px] text-on-surface-variant">
              · Multi-Genre Content Hub
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#top"
              className="font-label text-[13px] font-semibold text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              YouTube Channel
            </a>
            <a
              href="#videos"
              className="font-label text-[13px] font-semibold text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              All Clips
            </a>
            <a
              href="#about"
              className="font-label text-[13px] font-semibold text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
            >
              About
            </a>
            <span aria-hidden="true" className="text-outline-variant select-none">
              |
            </span>
            {isAdmin ? (
              <button
                type="button"
                onClick={handleAdminLogout}
                className="inline-flex items-center gap-1.5 font-label text-[12px] font-semibold text-primary hover:text-primary-container transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Admin Logout</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsAdminModalOpen(true)}
                className="inline-flex items-center gap-1 font-label text-[12px] font-medium text-outline hover:text-on-surface-variant transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
              >
                <Lock className="w-3 h-3" aria-hidden="true" />
                <span>Admin</span>
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Video Lightbox Modal */}
      <VideoLightboxModal
        clip={selectedClip}
        isLiked={selectedClip ? likedIds.includes(selectedClip.id) : false}
        isAdmin={isAdmin}
        onClose={() => setSelectedClipId(null)}
        onToggleLike={handleToggleLike}
        onShare={handleShareClip}
        onEdit={handleStartEditClip}
        onDelete={handleDeleteClip}
      />

      {/* Discreet Admin Login Modal */}
      <AdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onSuccess={handleAdminUnlock}
      />

      {/* Inline Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-inverse-surface text-inverse-on-surface px-5 py-2.5 font-label text-[13px] font-semibold shadow-md whitespace-nowrap max-w-[90vw] truncate"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
