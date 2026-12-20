export type ClipCategory = 'rangdari' | 'entertainment' | 'vlogs';

export type FilterCategory = 'all' | ClipCategory;

export interface VideoClip {
  id: string;
  title: string;
  category: ClipCategory;
  duration: string;
  badge: string;
  thumbnail: string;
  description: string;
  youtubeUrl?: string;
  createdAt: string;
  isUserAdded?: boolean;
}

export const CHANNEL_ASSETS = {
  logo: '/assets/cricketverse-logo-round.png',
  banner:
    'https://lh3.googleusercontent.com/aida/ALJJyrC-WuQopUsUtDn1ohhJWv1z1mTWWkuKUOxrrvqdFuJJn4YRCS8Qy4l3sG6tuESDpGQ3WK32AMIJ4ijgkq5FOOL-uFh9yl9miiBNdllxPw3wXZS_C_t6cbid9N1S9a9uJ_e-RuuLZXahxBCc4-FtiRIHALF7VjanYVZRI4bvA2K620Ef9k0QNk93v3P_k53Ltpf7Am6dhpJrlgIupmL3X9HxFhXaNvSfMVh_h9RFKiRWi4UNdfkIBFwltiE',
  creatorPhoto:
    'https://lh3.googleusercontent.com/aida/ALJJyrBfPH3U98WklvJEYWb93hdp1Y2WZzfi4MKSoGPcqWJ2BAIfgZ6L27iMgLQMx6FfLJTbELSieiqJiQtaeAG0IhrI_Fkarw1xyxi0D4y443eGepf9ml5YiC4eO3VZHrvK4-4V0At8QdbVnwiocXmw5I_Zp2yuOq9nGjRc_x-fS1bS0LKhWpRKk9JeFyU5g4Nx6qg3qNwp3a5c74JUKBirAbZWcoOxAC7aoJm78L5A8pMZY935JygusApMJsQ',
  thumbRangdari:
    'https://lh3.googleusercontent.com/aida/ALJJyrA_wB-2_zm5R1_3A_PhzN-3cGvPBibKUMP6pdcLpvyO_V3NHJ8PIKK1cinpjSNlsxwPy14aMUn__KDbsWUHNtClSIONn5EE_T-DoX0Ddq-g_nurq5_QnGu8pKRNMLh2YNmX64Kk55Zkq8ic0zZEgf9_0U_yo2Res_I9GWaiHl8JTyYEk49jL784RT1uv2bScW64ZsEZnrmJpWBtd46QNX1uIDWz0pYQj9TQCqhCIQzVYe8LeYGEw0h9TA5aUA',
  thumbComedy:
    'https://lh3.googleusercontent.com/aida/ALJJyrBgK_FL9f9kT6X_s5fx87gQWFXmh_bgFDm1hU5qnUXG50xaRvQX7J4TYSgFDRwUVDqxMYr0lCAwLlCuWJLgSbjsy7DUTkRr8UF_x5VaKPCFA5guoTX36cAFYBTEGSIeo_4UIsrc6xf_Gi88_rhI-lEeSpVome-0Quy8yD_ZIfwC2K2YVa2XlcYAsx0aYAfQ0WoyxMiPdjOdB4OvPJpqBxiJOnXThGn2XWVIRzwF3x40aXwE2YXPLZ4L7kpK',
  thumbVlog:
    'https://lh3.googleusercontent.com/aida/ALJJyrDd5M092iFglJRITpgKgBGZepMvLqJ3AkCABuCtrCXPSoDfelp811xveRvJcosT-CJBZ_aq2aLFA2F9WVVqtvPZD47WNtr_vGMmJKAlQBAZ7enJc3htm2MchZICXS0Rqamwcq7e-XZz72LjbPPcoZ9uK03En4lI8MIczjLg2KXuEhQJZmI8U3edv2Og_VDdpH6ixi347BOqibD3aqWr3EkD9W7ci6vAlL31a9zJQ75OJR775aSjm65hD5U',
  thumbBts:
    'https://lh3.googleusercontent.com/aida/ALJJyrCi6vlENq9AAECf8mwGc2EeihBnKTYtbR5RNzDXCK9acXlmJdK1tzxak6pGv6gx-mViPBzQwx8uAYSN4Q3aBwnINiEVBk36wKNJkOlqP5dPFOgTGTHHs6XO5-L5yIEpBSCiCnRxC8EX6Ybk3arjHAwgJ-RvCNzx3U_yVzLdeH0A6vvMWcbpHJTicWWo8OwxWzvMtHC142l0imXv3LI_HkoLEbXSeo02ci-W6wTAlVdf-o66Drl33gIWIW8',
} as const;

export const CATEGORY_LABELS: Record<ClipCategory, string> = {
  rangdari: 'Rangdari Clips',
  entertainment: 'Entertainment',
  vlogs: 'Vlogs & BTS',
};

export const FILTER_TABS: Array<{ id: FilterCategory; label: string }> = [
  { id: 'all', label: 'Sabhi' },
  { id: 'rangdari', label: 'Rangdari Clips' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'vlogs', label: 'Vlogs & BTS' },
];

export const DEFAULT_THUMBNAIL_BY_CATEGORY: Record<ClipCategory, string> = {
  rangdari: CHANNEL_ASSETS.thumbRangdari,
  entertainment: CHANNEL_ASSETS.thumbComedy,
  vlogs: CHANNEL_ASSETS.thumbVlog,
};

export const INITIAL_CLIPS: VideoClip[] = [
  {
    id: 'clip-1',
    title: 'Asli Rangdari Swag — Special Viral Clip',
    category: 'rangdari',
    duration: '04:15',
    badge: 'Trending',
    thumbnail: CHANNEL_ASSETS.thumbRangdari,
    description:
      'Pure Bihari rangdari style dialogues aur full swag wala special viral clip CricketVerse88 par.',
    createdAt: '2026-11-12',
  },
  {
    id: 'clip-2',
    title: 'Chai Tapri Pe Hungama — Desi Entertainment',
    category: 'entertainment',
    duration: '11:30',
    badge: 'Popular',
    thumbnail: CHANNEL_ASSETS.thumbComedy,
    description:
      'Chai tapri ki masti, doston ki nok-jhok aur non-stop desi comedy entertainment episode.',
    createdAt: '2026-11-08',
  },
  {
    id: 'clip-3',
    title: 'Evening Street Vlog & Public Reactions',
    category: 'vlogs',
    duration: '15:10',
    badge: 'New',
    thumbnail: CHANNEL_ASSETS.thumbVlog,
    description:
      'Shaam ke street vibe, mazedaar public reactions aur real local stories ek vlog mein.',
    createdAt: '2026-11-04',
  },
  {
    id: 'clip-4',
    title: 'Behind The Scenes — Shoot Ke Mazedaar Kisse',
    category: 'vlogs',
    duration: '08:45',
    badge: 'BTS',
    thumbnail: CHANNEL_ASSETS.thumbBts,
    description:
      'Camera ke peeche ki asli masti, retakes aur studio shoot ke mazedaar kisse.',
    createdAt: '2026-10-29',
  },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Rangdari Clips',
    accent: 'primary' as const,
    description: 'Bihari swag, dialogues aur short viral clips.',
  },
  {
    title: 'Entertainment',
    accent: 'secondary' as const,
    description: 'Multi-genre videos, reactions aur comedy.',
  },
  {
    title: 'Fresh Drops',
    accent: 'primary' as const,
    description: 'Naye videos aur clips regular updates ke saath.',
  },
];

export const ADMIN_PASSCODE = 'the prince';

export const STORAGE_KEYS = {
  clips: 'cv88_clips_v1',
  subscribed: 'cv88_subscribed_v1',
  likedIds: 'cv88_liked_v1',
} as const;

export function extractYouTubeId(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0];
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[A-Za-z0-9_-]{11}$/.test(vParam)) return vParam;

      const segments = parsed.pathname.split('/').filter(Boolean);
      const markerIdx = segments.findIndex((s) =>
        ['embed', 'shorts', 'live'].includes(s)
      );
      if (markerIdx !== -1 && segments[markerIdx + 1]) {
        const id = segments[markerIdx + 1];
        return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
      }
    }
  } catch {
    return null;
  }

  return null;
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/')) return true;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function loadStoredClips(): VideoClip[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.clips);
    if (!raw) return INITIAL_CLIPS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return INITIAL_CLIPS;
    return parsed.filter(
      (item): item is VideoClip =>
        item &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        ['rangdari', 'entertainment', 'vlogs'].includes(item.category)
    );
  } catch {
    return INITIAL_CLIPS;
  }
}

export function saveStoredClips(clips: VideoClip[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.clips, JSON.stringify(clips));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadStoredBoolean(key: string): boolean {
  try {
    return localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

export function saveStoredBoolean(key: string, value: boolean): void {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Ignore storage errors cleanly
  }
}

export function loadStoredIds(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

export function saveStoredIds(key: string, ids: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage errors cleanly
  }
}
