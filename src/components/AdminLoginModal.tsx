import React, { useState, useEffect, useRef } from 'react';
import { Lock, X } from 'lucide-react';
import { ADMIN_PASSCODE } from '../data/channelData';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AdminLoginModal({
  isOpen,
  onClose,
  onSuccess,
}: AdminLoginModalProps) {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setPasscode('');
    setError(null);
    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim().toLowerCase() === ADMIN_PASSCODE.toLowerCase()) {
      setPasscode('');
      setError(null);
      onSuccess();
    } else {
      setError('Galat passcode. Dobara try karein.');
      setPasscode('');
      inputRef.current?.focus();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/65 backdrop-blur-xs p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-sm rounded-xl bg-surface-container-lowest border border-outline-variant p-6 flex flex-col gap-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-surface-container-low border border-outline-variant flex items-center justify-center text-primary shrink-0">
              <Lock className="w-4 h-4" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="admin-login-title"
                className="font-headline text-[20px] leading-6 font-bold text-on-surface"
              >
                Admin Login
              </h2>
              <p className="font-body text-[13px] text-on-surface-variant mt-0.5">
                Content manage karne ke liye passcode dalein.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin login modal"
            className="rounded-full p-1.5 text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="admin-passcode-input"
              className="font-label text-[12px] font-semibold text-on-surface"
            >
              Passcode
            </label>
            <input
              ref={inputRef}
              id="admin-passcode-input"
              type="password"
              autoComplete="off"
              value={passcode}
              onChange={(e) => {
                setPasscode(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Enter passcode"
              className="h-11 rounded-md border border-outline-variant bg-surface-container-lowest px-3.5 font-body text-[14px] text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="font-label text-[13px] font-semibold text-error"
            >
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2 font-label text-[13px] font-semibold text-on-surface-variant hover:bg-surface-container transition-colors whitespace-nowrap shrink-0"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-full bg-primary text-on-primary px-5 py-2 font-label text-[13px] font-semibold hover:bg-primary-container transition-colors whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Unlock Admin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
