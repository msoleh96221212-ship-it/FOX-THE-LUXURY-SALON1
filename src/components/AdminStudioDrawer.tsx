import { useState } from 'react';
import {
  X,
  Plus,
  Trash2,
  Pin,
  ShieldCheck,
  Home,
  Sparkles,
  Users,
  Star,
  MapPin,
  Film,
  Camera,
  SlidersHorizontal,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Artisan,
  ClientReview,
  MEDIA_LIBRARY,
  RealSalonPhoto,
  ReelCard,
  SALON_IMAGES,
  SERVICE_CATEGORIES,
  ServiceCategory,
  ServiceItem,
  normalizeYouTubeUrl,
} from '../data/salonData';
import { CmsEditorTab, useSalonCms } from '../context/SalonCmsContext';
import { CmsImagePicker } from './CmsImagePicker';

const STUDIO_TABS: Array<{ id: CmsEditorTab; label: string; Icon: typeof Home }> = [
  { id: 'overview', label: 'Home', Icon: Home },
  { id: 'services', label: 'Services & Quiz', Icon: Sparkles },
  { id: 'gallery', label: 'Artisans & Media', Icon: Users },
  { id: 'reviews', label: 'Reviews & VIP', Icon: Star },
  { id: 'branches', label: 'Branches', Icon: MapPin },
];

export function AdminStudioDrawer() {
  const {
    cmsData,
    updateCms,
    studioDrawerOpen,
    closeStudioEditor,
    editorTab,
    openStudioEditor,
    focusedItemId,
  } = useSalonCms();

  const [gallerySub, setGallerySub] = useState<'artisans' | 'sliders' | 'video' | 'photos'>(
    'artisans'
  );

  const inputCls =
    'w-full min-h-[40px] rounded-xl bg-white/[0.06] border border-white/[0.14] px-3.5 py-2 text-xs sm:text-sm text-[#FAF8F5] placeholder:text-[#9E968C] focus:outline-none focus:border-[#D4AF37]/65';
  const selectCls =
    'w-full min-h-[40px] rounded-xl bg-[#181820] border border-white/[0.14] px-3 py-2 text-xs sm:text-sm text-[#FAF8F5] focus:outline-none focus:border-[#D4AF37]/65';

  // --- Add Helpers ---
  const handleAddService = () => {
    const nextCode = String(cmsData.services.length + 1).padStart(2, '0');
    const newItem: ServiceItem = {
      id: `svc-${Date.now()}`,
      code: nextCode,
      category: 'Hair Artistry',
      name: 'New Bespoke Salon Ritual',
      description: 'Tailored luxury treatment performed at FOX — The Luxury Salon, Srinagar.',
      duration: '60 min',
      quoteLabel: 'Consultation Quote',
      specialist: 'Mehak',
      image: MEDIA_LIBRARY[0].src,
      fallbackCategory: 'hair',
      isSampleLook: false,
    };
    updateCms((prev) => ({ ...prev, services: [newItem, ...prev.services] }));
  };

  const handleAddArtisan = () => {
    const newArtisan: Artisan = {
      id: `artisan-${Date.now()}`,
      name: 'New Senior Artist',
      role: 'Senior Stylist & Specialist',
      specialty: 'Bespoke hair styling, color & luxury salon artistry.',
      experienceNote: 'Srinagar Flagship Specialist',
      signatureService: cmsData.services[0]?.name || 'Bespoke Consultation',
      image: SALON_IMAGES.hairArtistry.src,
      fallbackCategory: 'hair',
      isSampleLook: false,
      imageAlt: 'FOX Senior Salon Artisan',
      monogram: 'FX',
    };
    updateCms((prev) => ({ ...prev, artisans: [newArtisan, ...prev.artisans] }));
  };

  const handleAddReel = () => {
    const newReel: ReelCard = {
      id: `reel-${Date.now()}`,
      title: 'New Salon Showcase Reel',
      subtitle: 'FOX — The Luxury Salon Srinagar',
      duration: '00:45',
      embedUrl: 'https://www.youtube.com/embed/Hf6abfL1la4',
      thumbnail: SALON_IMAGES.heroInterior.src,
    };
    updateCms((prev) => ({ ...prev, videoReels: [newReel, ...prev.videoReels] }));
  };

  const handleAddGalleryPhoto = () => {
    const newPhoto: RealSalonPhoto = {
      id: `photo-${Date.now()}`,
      title: 'New Studio Highlight',
      caption: 'FOX — The Luxury Salon Srinagar',
      swapPath: '/images/custom.jpg',
      src: SALON_IMAGES.heroInterior.src,
      alt: 'FOX — The Luxury Salon Srinagar interior',
      isSampleLook: false,
    };
    updateCms((prev) => ({ ...prev, realGallery: [newPhoto, ...prev.realGallery] }));
  };

  const handleAddReview = () => {
    const newRev: ClientReview = {
      id: `rev-${Date.now()}`,
      author: 'Srinagar Studio Guest',
      branch: cmsData.branches[0]?.name || 'Sanat Nagar Flagship',
      rating: 5,
      service: 'Global Hair Color & Styling',
      artistMentioned: 'Mehak',
      quote: 'Spotless luxury ambiance and genuinely attentive artistry from start to finish.',
      source: 'verified',
      pinned: true,
    };
    updateCms((prev) => ({ ...prev, reviews: [newRev, ...prev.reviews] }));
  };

  return (
    <AnimatePresence>
      {studioDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end md:items-stretch md:justify-end md:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="FOX Partner & Staff Studio CMS Editor"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeStudioEditor}
            className="fixed inset-0 bg-[#060609]/76 backdrop-blur-md"
            aria-hidden="true"
          />

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full md:max-w-2xl liquid-glass-sheet text-[#F8F6F2] border-t md:border border-white/20 rounded-t-[32px] md:rounded-[28px] max-h-[92svh] md:max-h-none md:h-full flex flex-col overflow-hidden"
          >
            {/* Mobile Drag Handle Bar */}
            <div
              aria-hidden="true"
              className="w-10 h-1.5 rounded-full bg-white/25 mx-auto mt-3 mb-1 md:hidden shrink-0"
            />

            {/* Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-white/12 flex items-center justify-between gap-4 shrink-0">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E5C158]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Live Auto-Save Active · Sample Salon CMS</span>
                </div>
                <h2 className="mt-1 font-editorial text-2xl sm:text-3xl text-[#F8F6F2]">
                  Partner &amp; Staff Studio CMS
                </h2>
              </div>
              <button
                type="button"
                onClick={closeStudioEditor}
                aria-label="Close Studio Editor"
                className="w-10 h-10 rounded-full flex items-center justify-center liquid-glass-tile text-[#F8F6F2] hover:border-[#E5C158] hover:text-[#E5C158] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Unclipped 5-View Editor Tabs */}
            <div className="px-4 sm:px-6 py-3 border-b border-white/10 shrink-0 overflow-x-auto no-scrollbar">
              <div className="inline-flex items-center gap-1 p-1 rounded-full liquid-glass-tile whitespace-nowrap">
                {STUDIO_TABS.map(({ id, label, Icon }) => {
                  const active = editorTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => openStudioEditor(id)}
                      className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#060608] font-semibold'
                          : 'text-[#F8F6F2]/85 hover:text-[#E5C158]'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Editor Content */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
              {/* TAB 1: OVERVIEW */}
              {editorTab === 'overview' && (
                <div className="space-y-5">
                  <div className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 sm:p-5 space-y-3.5">
                    <h3 className="font-editorial text-xl text-[#E8CF7A]">
                      Hero Banner &amp; Status Strip
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#9E968C] mb-1">
                          Schedule Pill Text
                        </label>
                        <input
                          type="text"
                          value={cmsData.overview.heroScheduleLabel}
                          onChange={(e) =>
                            updateCms((p) => ({
                              ...p,
                              overview: { ...p.overview, heroScheduleLabel: e.target.value },
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#9E968C] mb-1">
                          Branches Pill Text
                        </label>
                        <input
                          type="text"
                          value={cmsData.overview.heroBranchesLabel}
                          onChange={(e) =>
                            updateCms((p) => ({
                              ...p,
                              overview: { ...p.overview, heroBranchesLabel: e.target.value },
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#9E968C] mb-1">
                        Hero Headline
                      </label>
                      <input
                        type="text"
                        value={cmsData.overview.heroHeadline}
                        onChange={(e) =>
                          updateCms((p) => ({
                            ...p,
                            overview: { ...p.overview, heroHeadline: e.target.value },
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#9E968C] mb-1">
                        Hero Subtitle
                      </label>
                      <textarea
                        rows={3}
                        value={cmsData.overview.heroSubtitle}
                        onChange={(e) =>
                          updateCms((p) => ({
                            ...p,
                            overview: { ...p.overview, heroSubtitle: e.target.value },
                          }))
                        }
                        className={`${inputCls} resize-none`}
                      />
                    </div>
                    <CmsImagePicker
                      label="Hero Background Photo"
                      value={cmsData.overview.heroImage}
                      contextTitle={cmsData.overview.heroHeadline}
                      contextDescription={cmsData.overview.heroSubtitle}
                      contextCategory="interior"
                      onChange={(newUrl) =>
                        updateCms((p) => ({
                          ...p,
                          overview: { ...p.overview, heroImage: newUrl },
                        }))
                      }
                    />
                  </div>

                  <div className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 sm:p-5 space-y-3.5">
                    <h3 className="font-editorial text-xl text-[#E8CF7A]">
                      Private Hijabi-Friendly Suite Highlight
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#9E968C] mb-1">
                          Suite Badge
                        </label>
                        <input
                          type="text"
                          value={cmsData.overview.suiteBadge}
                          onChange={(e) =>
                            updateCms((p) => ({
                              ...p,
                              overview: { ...p.overview, suiteBadge: e.target.value },
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#9E968C] mb-1">
                          Host Attribution Line
                        </label>
                        <input
                          type="text"
                          value={cmsData.overview.suiteHostLine}
                          onChange={(e) =>
                            updateCms((p) => ({
                              ...p,
                              overview: { ...p.overview, suiteHostLine: e.target.value },
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#9E968C] mb-1">
                        Suite Title
                      </label>
                      <input
                        type="text"
                        value={cmsData.overview.suiteTitle}
                        onChange={(e) =>
                          updateCms((p) => ({
                            ...p,
                            overview: { ...p.overview, suiteTitle: e.target.value },
                          }))
                        }
                        className={inputCls}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#9E968C] mb-1">
                        Suite Description
                      </label>
                      <textarea
                        rows={2}
                        value={cmsData.overview.suiteDescription}
                        onChange={(e) =>
                          updateCms((p) => ({
                            ...p,
                            overview: { ...p.overview, suiteDescription: e.target.value },
                          }))
                        }
                        className={`${inputCls} resize-none`}
                      />
                    </div>
                    <CmsImagePicker
                      label="Private Suite Image"
                      value={cmsData.overview.suiteImage}
                      contextTitle={cmsData.overview.suiteTitle}
                      contextDescription={cmsData.overview.suiteDescription}
                      contextCategory="skin"
                      onChange={(newUrl) =>
                        updateCms((p) => ({
                          ...p,
                          overview: { ...p.overview, suiteImage: newUrl },
                        }))
                      }
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: SERVICES & QUIZ */}
              {editorTab === 'services' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-editorial text-xl text-[#E8CF7A]">
                        Services Menu ({cmsData.services.length})
                      </h3>
                      <p className="text-[11px] text-[#9E968C]">
                        Changes sync immediately to Service Cards, Booking Drawer &amp; FOX AI Concierge.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddService}
                      className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#D4AF37] text-[#08080A] text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Service</span>
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {cmsData.services.map((svc) => {
                      const highlighted = focusedItemId === svc.id;
                      return (
                        <div
                          key={svc.id}
                          className={`rounded-3xl p-4 border space-y-3 ${
                            highlighted
                              ? 'bg-[#D4AF37]/[0.08] border-[#D4AF37]/65'
                              : 'bg-white/[0.03] border-white/[0.10]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#E8CF7A]">
                              #{svc.code} · {svc.category}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCms((p) => ({
                                  ...p,
                                  services: p.services.filter((s) => s.id !== svc.id),
                                }))
                              }
                              aria-label={`Delete ${svc.name}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] hover:bg-[#D9A79C]/20 text-[11px] text-[#F2C7BE] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </button>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <input
                              type="text"
                              value={svc.name}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  services: p.services.map((s) =>
                                    s.id === svc.id ? { ...s, name: e.target.value } : s
                                  ),
                                }))
                              }
                              placeholder="Service title"
                              className={inputCls}
                            />
                            <select
                              value={svc.category}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  services: p.services.map((s) =>
                                    s.id === svc.id
                                      ? { ...s, category: e.target.value as ServiceCategory }
                                      : s
                                  ),
                                }))
                              }
                              className={selectCls}
                            >
                              {SERVICE_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="grid grid-cols-3 gap-2.5">
                            <input
                              type="text"
                              value={svc.duration}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  services: p.services.map((s) =>
                                    s.id === svc.id ? { ...s, duration: e.target.value } : s
                                  ),
                                }))
                              }
                              placeholder="Duration"
                              className={inputCls}
                            />
                            <input
                              type="text"
                              value={svc.specialist}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  services: p.services.map((s) =>
                                    s.id === svc.id ? { ...s, specialist: e.target.value } : s
                                  ),
                                }))
                              }
                              placeholder="Lead Artist"
                              className={inputCls}
                            />
                            <select
                              value={svc.quoteLabel}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  services: p.services.map((s) =>
                                    s.id === svc.id
                                      ? {
                                          ...s,
                                          quoteLabel: e.target.value as
                                            | 'Consultation Quote'
                                            | 'Ask for Price',
                                        }
                                      : s
                                  ),
                                }))
                              }
                              className={selectCls}
                            >
                              <option value="Consultation Quote">Consultation Quote</option>
                              <option value="Ask for Price">Ask for Price</option>
                            </select>
                          </div>

                          <textarea
                            rows={2}
                            value={svc.description}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                services: p.services.map((s) =>
                                  s.id === svc.id ? { ...s, description: e.target.value } : s
                                ),
                              }))
                            }
                            placeholder="Description"
                            className={`${inputCls} resize-none`}
                          />

                          <CmsImagePicker
                            label="Service Card Photo"
                            value={svc.image}
                            contextTitle={svc.name}
                            contextDescription={svc.description}
                            contextCategory={svc.category}
                            onChange={(newUrl, meta) =>
                              updateCms((p) => ({
                                ...p,
                                services: p.services.map((s) =>
                                  s.id === svc.id
                                    ? {
                                        ...s,
                                        image: newUrl,
                                        isSampleLook: meta?.isRealSalonPhoto
                                          ? false
                                          : s.isSampleLook,
                                      }
                                    : s
                                ),
                              }))
                            }
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Ritual Quiz Prompts */}
                  <div className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 sm:p-5 space-y-3">
                    <h3 className="font-editorial text-xl text-[#E8CF7A]">
                      Find Your Ritual Quiz Prompts
                    </h3>
                    {(['step1Prompt', 'step2Prompt', 'step3Prompt'] as const).map(
                      (field, idx) => (
                        <div key={field}>
                          <label className="block text-[11px] text-[#9E968C] mb-1">
                            Question {idx + 1}
                          </label>
                          <input
                            type="text"
                            value={cmsData.quizPrompts[field]}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                quizPrompts: { ...p.quizPrompts, [field]: e.target.value },
                              }))
                            }
                            className={inputCls}
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: ARTISANS, SLIDERS, VIDEO & PHOTOS */}
              {editorTab === 'gallery' && (
                <div className="space-y-5">
                  <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white/[0.04] border border-white/[0.10]">
                    {[
                      { id: 'artisans' as const, label: 'Artisans', Icon: Users },
                      { id: 'sliders' as const, label: 'Before/After', Icon: SlidersHorizontal },
                      { id: 'video' as const, label: 'YouTube Video', Icon: Film },
                      { id: 'photos' as const, label: 'Salon Photos', Icon: Camera },
                    ].map(({ id, label, Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setGallerySub(id)}
                        className={`min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${
                          gallerySub === id
                            ? 'bg-[#D4AF37] text-[#08080A] font-semibold'
                            : 'text-[#FAF8F5]/80 hover:text-[#E8CF7A]'
                        }`}
                      >
                        <Icon className="w-3 h-3" />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>

                  {gallerySub === 'artisans' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-editorial text-xl text-[#E8CF7A]">
                          Master Artisans ({cmsData.artisans.length})
                        </h3>
                        <button
                          type="button"
                          onClick={handleAddArtisan}
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-[#08080A] text-xs font-semibold cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Artisan</span>
                        </button>
                      </div>

                      {cmsData.artisans.map((art) => (
                        <div
                          key={art.id}
                          className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-[#E8CF7A]">
                              {art.name}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCms((p) => ({
                                  ...p,
                                  artisans: p.artisans.filter((a) => a.id !== art.id),
                                }))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] text-[11px] text-[#F2C7BE] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </button>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <input
                              type="text"
                              value={art.name}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  artisans: p.artisans.map((a) =>
                                    a.id === art.id ? { ...a, name: e.target.value } : a
                                  ),
                                }))
                              }
                              placeholder="Name"
                              className={inputCls}
                            />
                            <input
                              type="text"
                              value={art.role}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  artisans: p.artisans.map((a) =>
                                    a.id === art.id ? { ...a, role: e.target.value } : a
                                  ),
                                }))
                              }
                              placeholder="Role"
                              className={`${inputCls} sm:col-span-2`}
                            />
                          </div>
                          <textarea
                            rows={2}
                            value={art.specialty}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                artisans: p.artisans.map((a) =>
                                  a.id === art.id ? { ...a, specialty: e.target.value } : a
                                ),
                              }))
                            }
                            placeholder="Specialty"
                            className={`${inputCls} resize-none`}
                          />
                          <CmsImagePicker
                            label="Artisan Portrait / Look"
                            value={art.image}
                            contextTitle={`${art.name} — ${art.role}`}
                            contextDescription={art.specialty}
                            contextCategory={art.fallbackCategory}
                            onChange={(newUrl, meta) =>
                              updateCms((p) => ({
                                ...p,
                                artisans: p.artisans.map((a) =>
                                  a.id === art.id
                                    ? {
                                        ...a,
                                        image: newUrl,
                                        isSampleLook: meta?.isRealSalonPhoto
                                          ? false
                                          : a.isSampleLook,
                                      }
                                    : a
                                ),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {gallerySub === 'sliders' && (
                    <div className="space-y-3.5">
                      <h3 className="font-editorial text-xl text-[#E8CF7A]">
                        Before &amp; After Transformations ({cmsData.transformations.length})
                      </h3>
                      {cmsData.transformations.map((item) => (
                        <div
                          key={item.id}
                          className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 space-y-3"
                        >
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <input
                              type="text"
                              value={item.title}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  transformations: p.transformations.map((t) =>
                                    t.id === item.id ? { ...t, title: e.target.value } : t
                                  ),
                                }))
                              }
                              placeholder="Transformation title"
                              className={inputCls}
                            />
                            <input
                              type="text"
                              value={item.artist}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  transformations: p.transformations.map((t) =>
                                    t.id === item.id ? { ...t, artist: e.target.value } : t
                                  ),
                                }))
                              }
                              placeholder="Artist"
                              className={inputCls}
                            />
                          </div>
                          <textarea
                            rows={2}
                            value={item.summary}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                transformations: p.transformations.map((t) =>
                                  t.id === item.id ? { ...t, summary: e.target.value } : t
                                ),
                              }))
                            }
                            className={`${inputCls} resize-none`}
                          />
                          <CmsImagePicker
                            label="After / Main Transformation Image"
                            value={item.image}
                            contextTitle={item.title}
                            contextDescription={item.summary}
                            contextCategory={item.fallbackCategory}
                            onChange={(newUrl, meta) =>
                              updateCms((p) => ({
                                ...p,
                                transformations: p.transformations.map((t) =>
                                  t.id === item.id
                                    ? {
                                        ...t,
                                        image: newUrl,
                                        isSampleLook: meta?.isRealSalonPhoto
                                          ? false
                                          : t.isSampleLook,
                                      }
                                    : t
                                ),
                              }))
                            }
                          />
                          <CmsImagePicker
                            label="Optional Separate Before Image (leave empty for tone-compare)"
                            value={item.beforeImage || ''}
                            contextTitle={`Before ${item.title}`}
                            contextCategory={item.fallbackCategory}
                            onChange={(newUrl) =>
                              updateCms((p) => ({
                                ...p,
                                transformations: p.transformations.map((t) =>
                                  t.id === item.id ? { ...t, beforeImage: newUrl } : t
                                ),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {gallerySub === 'video' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-editorial text-xl text-[#E8CF7A]">
                            Salon Tour &amp; YouTube Videos ({cmsData.videoReels.length})
                          </h3>
                          <p className="text-[11px] text-[#9E968C]">
                            Paste any youtube.com/watch, youtu.be, Shorts, or .mp4 URL — auto-converts to embed!
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleAddReel}
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-[#08080A] text-xs font-semibold cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Video</span>
                        </button>
                      </div>

                      {cmsData.videoReels.map((reel) => (
                        <div
                          key={reel.id}
                          className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-[#E8CF7A]">
                              {reel.title}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCms((p) => ({
                                  ...p,
                                  videoReels: p.videoReels.filter((r) => r.id !== reel.id),
                                }))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] text-[11px] text-[#F2C7BE] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </button>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <input
                              type="text"
                              value={reel.title}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  videoReels: p.videoReels.map((r) =>
                                    r.id === reel.id ? { ...r, title: e.target.value } : r
                                  ),
                                }))
                              }
                              placeholder="Video title"
                              className={`${inputCls} sm:col-span-2`}
                            />
                            <input
                              type="text"
                              value={reel.duration}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  videoReels: p.videoReels.map((r) =>
                                    r.id === reel.id ? { ...r, duration: e.target.value } : r
                                  ),
                                }))
                              }
                              placeholder="01:15"
                              className={inputCls}
                            />
                          </div>
                          <input
                            type="url"
                            value={reel.embedUrl}
                            onChange={(e) => {
                              const raw = e.target.value;
                              const normalized = normalizeYouTubeUrl(raw) || raw;
                              updateCms((p) => ({
                                ...p,
                                videoReels: p.videoReels.map((r) =>
                                  r.id === reel.id ? { ...r, embedUrl: normalized } : r
                                ),
                              }));
                            }}
                            placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                            className={inputCls}
                          />
                          <CmsImagePicker
                            label="Video Thumbnail"
                            value={reel.thumbnail}
                            contextTitle={reel.title}
                            contextCategory="interior"
                            onChange={(newUrl) =>
                              updateCms((p) => ({
                                ...p,
                                videoReels: p.videoReels.map((r) =>
                                  r.id === reel.id ? { ...r, thumbnail: newUrl } : r
                                ),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {gallerySub === 'photos' && (
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-editorial text-xl text-[#E8CF7A]">
                          Real Salon Photos Gallery ({cmsData.realGallery.length})
                        </h3>
                        <button
                          type="button"
                          onClick={handleAddGalleryPhoto}
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-[#08080A] text-xs font-semibold cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Photo</span>
                        </button>
                      </div>

                      {cmsData.realGallery.map((photo) => (
                        <div
                          key={photo.id}
                          className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 space-y-3"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold text-[#E8CF7A]">
                              {photo.title}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCms((p) => ({
                                  ...p,
                                  realGallery: p.realGallery.filter((g) => g.id !== photo.id),
                                }))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] text-[11px] text-[#F2C7BE] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Remove</span>
                            </button>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            <input
                              type="text"
                              value={photo.title}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  realGallery: p.realGallery.map((g) =>
                                    g.id === photo.id ? { ...g, title: e.target.value } : g
                                  ),
                                }))
                              }
                              className={inputCls}
                            />
                            <input
                              type="text"
                              value={photo.caption}
                              onChange={(e) =>
                                updateCms((p) => ({
                                  ...p,
                                  realGallery: p.realGallery.map((g) =>
                                    g.id === photo.id ? { ...g, caption: e.target.value } : g
                                  ),
                                }))
                              }
                              className={inputCls}
                            />
                          </div>
                          <CmsImagePicker
                            label="Gallery Image"
                            value={photo.src}
                            contextTitle={photo.title}
                            contextDescription={photo.caption}
                            contextCategory="interior"
                            onChange={(newUrl) =>
                              updateCms((p) => ({
                                ...p,
                                realGallery: p.realGallery.map((g) =>
                                  g.id === photo.id ? { ...g, src: newUrl } : g
                                ),
                              }))
                            }
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: REVIEWS & VIP PASS */}
              {editorTab === 'reviews' && (
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-editorial text-xl text-[#E8CF7A]">
                      Client Reviews Moderation ({cmsData.reviews.length})
                    </h3>
                    <button
                      type="button"
                      onClick={handleAddReview}
                      className="min-h-[36px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D4AF37] text-[#08080A] text-xs font-semibold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Verified Review</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {cmsData.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateCms((p) => ({
                                  ...p,
                                  reviews: p.reviews.map((r) =>
                                    r.id === rev.id ? { ...r, pinned: !r.pinned } : r
                                  ),
                                }))
                              }
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] border cursor-pointer ${
                                rev.pinned
                                  ? 'bg-[#D4AF37]/20 border-[#D4AF37]/60 text-[#E8CF7A]'
                                  : 'bg-white/[0.04] border-white/[0.12] text-[#9E968C]'
                              }`}
                            >
                              <Pin className="w-3 h-3" />
                              <span>{rev.pinned ? 'Pinned Top' : 'Pin'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                updateCms((p) => ({
                                  ...p,
                                  reviews: p.reviews.map((r) =>
                                    r.id === rev.id
                                      ? {
                                          ...r,
                                          source:
                                            r.source === 'verified' ? 'client' : 'verified',
                                        }
                                      : r
                                  ),
                                }))
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.12] text-[11px] text-[#FAF8F5]/85 cursor-pointer"
                            >
                              <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
                              <span>
                                {rev.source === 'verified'
                                  ? 'Verified Badge'
                                  : 'Approve as Verified'}
                              </span>
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              updateCms((p) => ({
                                ...p,
                                reviews: p.reviews.filter((r) => r.id !== rev.id),
                              }))
                            }
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] text-[11px] text-[#F2C7BE] cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" />
                            <span>Delete</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <input
                            type="text"
                            value={rev.author}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                reviews: p.reviews.map((r) =>
                                  r.id === rev.id ? { ...r, author: e.target.value } : r
                                ),
                              }))
                            }
                            placeholder="Author"
                            className={inputCls}
                          />
                          <input
                            type="text"
                            value={rev.artistMentioned}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                reviews: p.reviews.map((r) =>
                                  r.id === rev.id
                                    ? { ...r, artistMentioned: e.target.value }
                                    : r
                                ),
                              }))
                            }
                            placeholder="Specialist"
                            className={inputCls}
                          />
                          <select
                            value={rev.rating}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                reviews: p.reviews.map((r) =>
                                  r.id === rev.id
                                    ? { ...r, rating: Number(e.target.value) }
                                    : r
                                ),
                              }))
                            }
                            className={selectCls}
                          >
                            {[5, 4, 3, 2, 1].map((n) => (
                              <option key={n} value={n}>
                                {n} Stars
                              </option>
                            ))}
                          </select>
                        </div>

                        <textarea
                          rows={2}
                          value={rev.quote}
                          onChange={(e) =>
                            updateCms((p) => ({
                              ...p,
                              reviews: p.reviews.map((r) =>
                                r.id === rev.id ? { ...r, quote: e.target.value } : r
                              ),
                            }))
                          }
                          className={`${inputCls} resize-none`}
                        />
                      </div>
                    ))}
                  </div>

                  {/* VIP Pass Customizer */}
                  <div className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 sm:p-5 space-y-3">
                    <h3 className="font-editorial text-xl text-[#E8CF7A]">
                      FOX Privé Priority Lounge Pass
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-[11px] text-[#9E968C] mb-1">
                          Access Tier Label
                        </label>
                        <input
                          type="text"
                          value={cmsData.vipPass.accessTierLabel}
                          onChange={(e) =>
                            updateCms((p) => ({
                              ...p,
                              vipPass: { ...p.vipPass, accessTierLabel: e.target.value },
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#9E968C] mb-1">
                          Concierge Line on Pass
                        </label>
                        <input
                          type="text"
                          value={cmsData.vipPass.passPhone}
                          onChange={(e) =>
                            updateCms((p) => ({
                              ...p,
                              vipPass: { ...p.vipPass, passPhone: e.target.value },
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#9E968C] mb-1">
                        Privé Perks (one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={cmsData.vipPass.privePerks.join('\n')}
                        onChange={(e) =>
                          updateCms((p) => ({
                            ...p,
                            vipPass: {
                              ...p.vipPass,
                              privePerks: e.target.value
                                .split('\n')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            },
                          }))
                        }
                        className={`${inputCls} resize-none`}
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-[#9E968C] mb-1">
                        Gift Invitation Experiences (one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={cmsData.vipPass.giftExperiences.join('\n')}
                        onChange={(e) =>
                          updateCms((p) => ({
                            ...p,
                            vipPass: {
                              ...p.vipPass,
                              giftExperiences: e.target.value
                                .split('\n')
                                .map((s) => s.trim())
                                .filter(Boolean),
                            },
                          }))
                        }
                        className={`${inputCls} resize-none`}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: BRANCHES */}
              {editorTab === 'branches' && (
                <div className="space-y-4">
                  <h3 className="font-editorial text-xl text-[#E8CF7A]">
                    Srinagar Studios &amp; Map Queries ({cmsData.branches.length})
                  </h3>
                  {cmsData.branches.map((branch) => (
                    <div
                      key={branch.id}
                      className="rounded-3xl bg-white/[0.03] border border-white/[0.10] p-4 space-y-3"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] text-[#9E968C] mb-1">
                            Branch Name
                          </label>
                          <input
                            type="text"
                            value={branch.name}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                branches: p.branches.map((b) =>
                                  b.id === branch.id ? { ...b, name: e.target.value } : b
                                ),
                              }))
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-[#9E968C] mb-1">
                            Phone Number
                          </label>
                          <input
                            type="text"
                            value={branch.phone}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                branches: p.branches.map((b) =>
                                  b.id === branch.id ? { ...b, phone: e.target.value } : b
                                ),
                              }))
                            }
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-[#9E968C] mb-1">
                          Full Street Address
                        </label>
                        <input
                          type="text"
                          value={branch.fullAddress}
                          onChange={(e) =>
                            updateCms((p) => ({
                              ...p,
                              branches: p.branches.map((b) =>
                                b.id === branch.id
                                  ? {
                                      ...b,
                                      fullAddress: e.target.value,
                                      shortAddress: e.target.value,
                                    }
                                  : b
                              ),
                            }))
                          }
                          className={inputCls}
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[11px] text-[#9E968C] mb-1">
                            Hours
                          </label>
                          <input
                            type="text"
                            value={branch.hours}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                branches: p.branches.map((b) =>
                                  b.id === branch.id ? { ...b, hours: e.target.value } : b
                                ),
                              }))
                            }
                            className={inputCls}
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-[#9E968C] mb-1">
                            Coordinates Label
                          </label>
                          <input
                            type="text"
                            value={branch.geoCoordsLabel}
                            onChange={(e) =>
                              updateCms((p) => ({
                                ...p,
                                branches: p.branches.map((b) =>
                                  b.id === branch.id
                                    ? { ...b, geoCoordsLabel: e.target.value }
                                    : b
                                ),
                              }))
                            }
                            className={inputCls}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] text-[#9E968C] mb-1">
                          Google Maps Embed &amp; Directions Query
                        </label>
                        <input
                          type="text"
                          value={branch.mapsDirectionsQuery}
                          onChange={(e) =>
                            updateCms((p) => ({
                              ...p,
                              branches: p.branches.map((b) =>
                                b.id === branch.id
                                  ? { ...b, mapsDirectionsQuery: e.target.value }
                                  : b
                              ),
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
