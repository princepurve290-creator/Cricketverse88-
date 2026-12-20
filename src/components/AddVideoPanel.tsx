import React, { useState, useRef, useEffect } from 'react';
import { X, Upload, Link2 } from 'lucide-react';
import {
  ClipCategory,
  DEFAULT_THUMBNAIL_BY_CATEGORY,
  VideoClip,
  extractYouTubeId,
} from '../data/channelData';

interface AddVideoPanelProps {
  editingClip?: VideoClip | null;
  onSave: (clip: VideoClip, isEdit: boolean) => void;
  onClose: () => void;
}

const MAX_UPLOAD_BYTES = 1.5 * 1024 * 1024;

export function AddVideoPanel({
  editingClip = null,
  onSave,
  onClose,
}: AddVideoPanelProps) {
  const isEditing = Boolean(editingClip);

  const [title, setTitle] = useState(editingClip?.title ?? '');
  const [category, setCategory] = useState<ClipCategory>(
    editingClip?.category ?? 'rangdari'
  );
  const [duration, setDuration] = useState(editingClip?.duration ?? '');
  const [badge, setBadge] = useState(editingClip?.badge ?? '');
  const [youtubeUrl, setYoutubeUrl] = useState(editingClip?.youtubeUrl ?? '');
  const [description, setDescription] = useState(
    editingClip?.description ?? ''
  );
  const [customThumb, setCustomThumb] = useState<string | null>(
    editingClip?.thumbnail ?? null
  );
  const [fileName, setFileName] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTitle(editingClip?.title ?? '');
    setCategory(editingClip?.category ?? 'rangdari');
    setDuration(editingClip?.duration ?? '');
    setBadge(editingClip?.badge ?? '');
    setYoutubeUrl(editingClip?.youtubeUrl ?? '');
    setDescription(editingClip?.description ?? '');
    setCustomThumb(editingClip?.thumbnail ?? null);
    setFileName('');
    setError(null);
  }, [editingClip]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Sirf image file (JPG, PNG, WebP) choose karein.');
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setError('Thumbnail 1.5 MB se chhoti honi chahiye.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomThumb(reader.result);
        setFileName(file.name);
        setError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError('Video ya clip ka title zaroori hai.');
      return;
    }

    const trimmedUrl = youtubeUrl.trim();
    const ytId = trimmedUrl ? extractYouTubeId(trimmedUrl) : null;
    if (trimmedUrl && !ytId) {
      setError('Valid YouTube link dalein ya is field ko khali chhod dein.');
      return;
    }

    const resolvedThumb =
      fileName && customThumb
        ? customThumb
        : ytId && (!editingClip || trimmedUrl !== editingClip.youtubeUrl)
          ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`
          : customThumb || DEFAULT_THUMBNAIL_BY_CATEGORY[category];

    const savedClip: VideoClip = {
      id: editingClip?.id ?? `clip-${Date.now()}`,
      title: trimmedTitle,
      category,
      duration: duration.trim() || 'NEW',
      badge: badge.trim() || (isEditing ? editingClip!.badge : 'Just Added'),
      thumbnail: resolvedThumb,
      description:
        description.trim() ||
        'CricketVerse88 par naya add kiya gaya clip — dekhein aur share karein.',
      youtubeUrl: ytId ? trimmedUrl : undefined,
      createdAt: editingClip?.createdAt ?? new Date().toISOString().slice(0, 10),
      isUserAdded: editingClip?.isUserAdded ?? true,
    };

    onSave(savedClip, isEditing);
  };

  return (
    <div className="rounded-xl bg-surface-container-low border border-outline-variant p-6">
      <div className="flex items-center justify-between gap-4 mb-5">
        <div>
          <h3 className="font-title text-[18px] leading-6 font-semibold text-on-surface">
            {isEditing
              ? 'Video / Clip Edit Karein'
              : 'Naya Video ya Clip Add Karein'}
          </h3>
          <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
            {isEditing
              ? 'Details update karke save karein — changes turant localStorage mein save honge.'
              : 'Title aur category bharein — YouTube link ya apni thumbnail image bhi jod sakte hain.'}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close video form"
          className="rounded-full p-2 text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary shrink-0"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-5 flex flex-col gap-1.5">
            <label
              htmlFor="new-video-title"
              className="font-label text-[12px] font-semibold text-on-surface"
            >
              Video / Clip Title *
            </label>
            <input
              id="new-video-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (error) setError(null);
              }}
              placeholder="e.g., Bihari Rangdari Dialogue — Part 2"
              className="h-11 rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 font-body text-[14px] text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div className="md:col-span-3 flex flex-col gap-1.5">
            <label
              htmlFor="new-video-cat"
              className="font-label text-[12px] font-semibold text-on-surface"
            >
              Category
            </label>
            <select
              id="new-video-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as ClipCategory)}
              className="h-11 rounded-md border border-outline-variant bg-surface-container-lowest px-3 font-body text-[14px] text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            >
              <option value="rangdari">Rangdari Clips</option>
              <option value="entertainment">Entertainment</option>
              <option value="vlogs">Vlogs &amp; BTS</option>
            </select>
          </div>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label
              htmlFor="new-video-duration"
              className="font-label text-[12px] font-semibold text-on-surface"
            >
              Duration
            </label>
            <input
              id="new-video-duration"
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="05:30"
              className="h-11 rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 font-mono text-[13px] tabular-nums text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label
              htmlFor="new-video-badge"
              className="font-label text-[12px] font-semibold text-on-surface"
            >
              Tag
            </label>
            <input
              id="new-video-badge"
              type="text"
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              placeholder="Trending"
              className="h-11 rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 font-body text-[14px] text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 flex flex-col gap-1.5">
            <label
              htmlFor="new-video-url"
              className="font-label text-[12px] font-semibold text-on-surface"
            >
              YouTube Link (Optional)
            </label>
            <div className="relative">
              <Link2
                className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="new-video-url"
                type="url"
                value={youtubeUrl}
                onChange={(e) => {
                  setYoutubeUrl(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="https://youtube.com/watch?v=..."
                className="w-full h-11 rounded-md border border-outline-variant bg-surface-container-lowest pl-9 pr-3.5 font-body text-[14px] text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
              />
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col gap-1.5">
            <label
              htmlFor="new-video-desc"
              className="font-label text-[12px] font-semibold text-on-surface"
            >
              Chhota Description (Optional)
            </label>
            <input
              id="new-video-desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Clip ke baare mein ek line..."
              className="h-11 rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 font-body text-[14px] text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="text-[13px] font-label font-semibold text-error"
          >
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Upload custom thumbnail"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest px-4 py-2 font-label text-[13px] font-semibold text-on-surface hover:bg-surface-container transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            >
              <Upload className="w-4 h-4" aria-hidden="true" />
              <span>{fileName ? 'Image Badlein' : 'Thumbnail Upload'}</span>
            </button>
            {fileName && (
              <span className="font-mono text-[12px] text-on-surface-variant truncate max-w-[180px]">
                {fileName}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-5 py-2.5 font-label text-[14px] font-semibold text-on-surface-variant hover:bg-surface-container transition-colors whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-primary text-on-primary px-6 py-2.5 font-label text-[14px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              {isEditing ? 'Changes Save Karein' : 'Website Par Daalein'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
