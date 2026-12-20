import { useEffect } from 'react';
import { X, Heart, Share2, Trash2, Pencil, ExternalLink } from 'lucide-react';
import {
  CATEGORY_LABELS,
  VideoClip,
  extractYouTubeId,
} from '../data/channelData';
import { SmartImage } from './SmartImage';

interface VideoLightboxModalProps {
  clip: VideoClip | null;
  isLiked: boolean;
  isAdmin: boolean;
  onClose: () => void;
  onToggleLike: (id: string) => void;
  onShare: (clip: VideoClip) => void;
  onEdit: (clip: VideoClip) => void;
  onDelete: (id: string) => void;
}

export function VideoLightboxModal({
  clip,
  isLiked,
  isAdmin,
  onClose,
  onToggleLike,
  onShare,
  onEdit,
  onDelete,
}: VideoLightboxModalProps) {
  useEffect(() => {
    if (!clip) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [clip, onClose]);

  if (!clip) return null;

  const youtubeId = clip.youtubeUrl ? extractYouTubeId(clip.youtubeUrl) : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/70 backdrop-blur-xs p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl rounded-xl bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col max-h-[92vh]">
        {/* Media Stage */}
        <div className="relative aspect-video w-full bg-on-surface shrink-0">
          {youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0`}
              title={clip.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          ) : (
            <>
              <SmartImage
                src={clip.thumbnail}
                alt={clip.title}
                fallbackLabel={clip.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                <span className="font-mono text-[12px] text-white/90 tabular-nums">
                  {clip.duration}
                </span>
                {isAdmin && (
                  <span className="font-body text-[12px] text-white/85">
                    YouTube link add karne par direct video yahan play hoga
                  </span>
                )}
              </div>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video preview"
            className="absolute top-3 right-3 rounded-full bg-on-surface/80 text-surface p-2 hover:bg-on-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Details & Actions */}
        <div className="p-6 overflow-y-auto flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[12px] text-on-surface-variant">
            <span>{CATEGORY_LABELS[clip.category]}</span>
            <span aria-hidden="true">·</span>
            <span className="text-secondary font-semibold">{clip.badge}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{clip.createdAt}</span>
          </div>

          <h3
            id="lightbox-title"
            className="font-headline text-[24px] leading-tight font-bold text-on-surface text-balance"
          >
            {clip.title}
          </h3>

          <p className="font-body text-[15px] leading-relaxed text-on-surface-variant">
            {clip.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-variant">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onToggleLike(clip.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                  isLiked
                    ? 'bg-secondary text-on-secondary'
                    : 'bg-surface-container-low border border-outline-variant text-on-surface hover:bg-surface-container'
                }`}
              >
                <Heart
                  className="w-4 h-4"
                  fill={isLiked ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{isLiked ? 'Liked' : 'Like'}</span>
              </button>

              <button
                type="button"
                onClick={() => onShare(clip)}
                className="inline-flex items-center gap-2 rounded-full bg-surface-container-low border border-outline-variant px-4 py-2 font-label text-[13px] font-semibold text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
              >
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>Share Link</span>
              </button>

              {clip.youtubeUrl && youtubeId && (
                <a
                  href={`https://www.youtube.com/watch?v=${youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-4 py-2 font-label text-[13px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  <span>YouTube Par Dekhein</span>
                </a>
              )}
            </div>

            {isAdmin && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(clip)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-low border border-outline-variant px-3.5 py-2 font-label text-[13px] font-semibold text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(clip.id)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-label text-[13px] font-semibold text-error hover:bg-error-container/60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-error"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
