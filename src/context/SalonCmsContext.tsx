import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  ClientReview,
  DEFAULT_CMS_DATA,
  SalonCmsData,
  isSafeMediaUrl,
} from '../data/salonData';

export type CmsEditorTab = 'overview' | 'services' | 'gallery' | 'reviews' | 'branches';

const CMS_STORAGE_KEY = 'fox_luxury_salon_cms_v2';
const LEGACY_REVIEWS_KEY = 'fox_salon_client_reviews_v1';

function sanitizeLoadedCms(raw: unknown): SalonCmsData {
  if (!raw || typeof raw !== 'object') return DEFAULT_CMS_DATA;
  const parsed = raw as Partial<SalonCmsData>;

  const overview = {
    ...DEFAULT_CMS_DATA.overview,
    ...(parsed.overview && typeof parsed.overview === 'object' ? parsed.overview : {}),
  };
  if (!isSafeMediaUrl(overview.heroImage)) {
    overview.heroImage = DEFAULT_CMS_DATA.overview.heroImage;
  }
  if (!isSafeMediaUrl(overview.suiteImage)) {
    overview.suiteImage = DEFAULT_CMS_DATA.overview.suiteImage;
  }

  return {
    overview,
    services:
      Array.isArray(parsed.services) && parsed.services.length > 0
        ? parsed.services
        : DEFAULT_CMS_DATA.services,
    quizPrompts: {
      ...DEFAULT_CMS_DATA.quizPrompts,
      ...(parsed.quizPrompts && typeof parsed.quizPrompts === 'object'
        ? parsed.quizPrompts
        : {}),
    },
    artisans:
      Array.isArray(parsed.artisans) && parsed.artisans.length > 0
        ? parsed.artisans
        : DEFAULT_CMS_DATA.artisans,
    transformations:
      Array.isArray(parsed.transformations) && parsed.transformations.length > 0
        ? parsed.transformations
        : DEFAULT_CMS_DATA.transformations,
    videoReels:
      Array.isArray(parsed.videoReels) && parsed.videoReels.length > 0
        ? parsed.videoReels
        : DEFAULT_CMS_DATA.videoReels,
    realGallery:
      Array.isArray(parsed.realGallery) && parsed.realGallery.length > 0
        ? parsed.realGallery
        : DEFAULT_CMS_DATA.realGallery,
    reviews:
      Array.isArray(parsed.reviews) && parsed.reviews.length > 0
        ? parsed.reviews
        : DEFAULT_CMS_DATA.reviews,
    vipPass: {
      ...DEFAULT_CMS_DATA.vipPass,
      ...(parsed.vipPass && typeof parsed.vipPass === 'object' ? parsed.vipPass : {}),
    },
    branches:
      Array.isArray(parsed.branches) && parsed.branches.length > 0
        ? parsed.branches
        : DEFAULT_CMS_DATA.branches,
  };
}

function loadInitialCmsData(): SalonCmsData {
  if (typeof window === 'undefined') return DEFAULT_CMS_DATA;
  try {
    const saved = window.localStorage.getItem(CMS_STORAGE_KEY);
    if (saved) {
      return sanitizeLoadedCms(JSON.parse(saved));
    }
    // Migrate any client reviews saved under the v1 key
    const legacyRaw = window.localStorage.getItem(LEGACY_REVIEWS_KEY);
    if (legacyRaw) {
      const legacyParsed = JSON.parse(legacyRaw) as unknown;
      if (Array.isArray(legacyParsed) && legacyParsed.length > 0) {
        const validLegacy = legacyParsed.filter(
          (r): r is ClientReview =>
            Boolean(r) &&
            typeof (r as ClientReview).id === 'string' &&
            typeof (r as ClientReview).quote === 'string'
        );
        if (validLegacy.length > 0) {
          return {
            ...DEFAULT_CMS_DATA,
            reviews: [...validLegacy, ...DEFAULT_CMS_DATA.reviews],
          };
        }
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_CMS_DATA;
}

interface SalonCmsContextValue {
  cmsData: SalonCmsData;
  updateCms: (updater: (prev: SalonCmsData) => SalonCmsData) => void;
  addClientReview: (review: ClientReview) => void;
  resetToDefaults: () => void;
  exportCmsJson: () => string;
  importCmsJson: (raw: string) => { ok: boolean; error?: string };

  // Partner & Staff Auth (In-memory Bearer token only — never written to localStorage)
  adminToken: string | null;
  adminEmail: string | null;
  isAdmin: boolean;
  authModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  signInSuccess: (token: string, email: string) => void;
  signOut: () => Promise<void>;

  // Live Edit Mode & Studio Drawer
  liveEditMode: boolean;
  setLiveEditMode: (active: boolean) => void;
  studioDrawerOpen: boolean;
  editorTab: CmsEditorTab;
  focusedItemId: string | null;
  openStudioEditor: (tab?: CmsEditorTab, itemId?: string | null) => void;
  closeStudioEditor: () => void;
}

const SalonCmsContext = createContext<SalonCmsContextValue | null>(null);

export function SalonCmsProvider({ children }: { children: ReactNode }) {
  const [cmsData, setCmsData] = useState<SalonCmsData>(loadInitialCmsData);
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [liveEditMode, setLiveEditMode] = useState(false);
  const [studioDrawerOpen, setStudioDrawerOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<CmsEditorTab>('overview');
  const [focusedItemId, setFocusedItemId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(cmsData));
    } catch {
      // Ignore quota exceeded
    }
  }, [cmsData]);

  const updateCms = useCallback(
    (updater: (prev: SalonCmsData) => SalonCmsData) => {
      setCmsData((prev) => updater(prev));
    },
    []
  );

  const addClientReview = useCallback((review: ClientReview) => {
    setCmsData((prev) => ({
      ...prev,
      reviews: [review, ...prev.reviews],
    }));
  }, []);

  const resetToDefaults = useCallback(() => {
    setCmsData(DEFAULT_CMS_DATA);
    try {
      window.localStorage.removeItem(CMS_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const exportCmsJson = useCallback(() => {
    return JSON.stringify(cmsData, null, 2);
  }, [cmsData]);

  const importCmsJson = useCallback((raw: string): { ok: boolean; error?: string } => {
    try {
      const parsed = JSON.parse(raw) as unknown;
      if (!parsed || typeof parsed !== 'object') {
        return { ok: false, error: 'Invalid JSON file format.' };
      }
      const next = sanitizeLoadedCms(parsed);
      setCmsData(next);
      return { ok: true };
    } catch {
      return { ok: false, error: 'Could not parse JSON. Please verify the file contents.' };
    }
  }, []);

  const openAuthModal = useCallback(() => setAuthModalOpen(true), []);
  const closeAuthModal = useCallback(() => setAuthModalOpen(false), []);

  const signInSuccess = useCallback((token: string, email: string) => {
    setAdminToken(token);
    setAdminEmail(email);
    setAuthModalOpen(false);
    setLiveEditMode(true);
  }, []);

  const signOut = useCallback(async () => {
    const token = adminToken;
    setAdminToken(null);
    setAdminEmail(null);
    setLiveEditMode(false);
    setStudioDrawerOpen(false);
    if (token) {
      try {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        // Ignore network errors on sign-out
      }
    }
  }, [adminToken]);

  const openStudioEditor = useCallback(
    (tab?: CmsEditorTab, itemId?: string | null) => {
      if (tab) setEditorTab(tab);
      setFocusedItemId(itemId ?? null);
      setStudioDrawerOpen(true);
    },
    []
  );

  const closeStudioEditor = useCallback(() => {
    setStudioDrawerOpen(false);
    setFocusedItemId(null);
  }, []);

  const value = useMemo<SalonCmsContextValue>(
    () => ({
      cmsData,
      updateCms,
      addClientReview,
      resetToDefaults,
      exportCmsJson,
      importCmsJson,
      adminToken,
      adminEmail,
      isAdmin: Boolean(adminToken),
      authModalOpen,
      openAuthModal,
      closeAuthModal,
      signInSuccess,
      signOut,
      liveEditMode: Boolean(adminToken) && liveEditMode,
      setLiveEditMode,
      studioDrawerOpen: Boolean(adminToken) && studioDrawerOpen,
      editorTab,
      focusedItemId,
      openStudioEditor,
      closeStudioEditor,
    }),
    [
      cmsData,
      updateCms,
      addClientReview,
      resetToDefaults,
      exportCmsJson,
      importCmsJson,
      adminToken,
      adminEmail,
      authModalOpen,
      openAuthModal,
      closeAuthModal,
      signInSuccess,
      signOut,
      liveEditMode,
      studioDrawerOpen,
      editorTab,
      focusedItemId,
      openStudioEditor,
      closeStudioEditor,
    ]
  );

  return (
    <SalonCmsContext.Provider value={value}>
      {children}
    </SalonCmsContext.Provider>
  );
}

export function useSalonCms(): SalonCmsContextValue {
  const ctx = useContext(SalonCmsContext);
  if (!ctx) {
    throw new Error('useSalonCms must be used inside SalonCmsProvider');
  }
  return ctx;
}
