import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  ArrowUpRight,
  Calendar,
  Clock,
  Compass,
  Layers,
  MapPin,
  MessageCircle,
  Navigation,
  Pencil,
  Phone,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BranchInfo,
  PHONE_DISPLAY,
  PHONE_TEL_HREF,
  buildWhatsAppUrl,
  getSrinagarSalonStatus,
} from '../data/salonData';
import { useSalonCms } from '../context/SalonCmsContext';

const MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) || '';
const SRINAGAR_VIEWPORT_CENTER = { lat: 34.0837, lng: 74.7973 };

interface ResolvedPlace {
  lat: number;
  lng: number;
  displayName?: string;
  formattedAddress?: string;
  googleMapsURI?: string | null;
}

interface BranchLocatorProps {
  onBookBranch: (branchId: BranchInfo['id']) => void;
}

function isQuotaError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return (
    msg.includes('429') ||
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('OverQuotaMapError') ||
    msg.includes('QuotaExceededError')
  );
}

function DarkLuxuryGoogleMapEmbed({
  activeBranch,
  branchesCount,
}: {
  activeBranch: BranchInfo;
  branchesCount: number;
}) {
  const [zoomLevel, setZoomLevel] = useState<15 | 13>(15);
  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeBranch.mapsDirectionsQuery
  )}&t=m&z=${zoomLevel}&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className="relative h-[250px] md:h-[520px] w-full max-w-full rounded-[28px] overflow-hidden border border-white/[0.22] bg-[#070709] shadow-[0_16px_42px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.28)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeBranch.id}-${zoomLevel}-${activeBranch.mapsDirectionsQuery}`}
          initial={{ opacity: 0.3, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0.3 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <iframe
            title={`FOX — ${activeBranch.name} Srinagar Map`}
            src={embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0 pointer-events-auto"
            style={{
              filter:
                'invert(92%) hue-rotate(180deg) contrast(95%) sepia(25%) saturate(140%)',
            }}
          />
        </motion.div>
      </AnimatePresence>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[28px] shadow-[inset_0_0_36px_rgba(7,7,9,0.55)]"
      />

      {/* Single Compact Top Pill — Zero Bottom Overlap */}
      <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full liquid-glass-sheet border-[#F5D376]/35 text-[11px] font-medium text-white">
          <Compass className="w-3.5 h-3.5 text-[#F5D376] shrink-0" aria-hidden="true" />
          <span>Srinagar · {branchesCount} Branches</span>
        </div>

        <button
          type="button"
          onClick={() => setZoomLevel((z) => (z === 15 ? 13 : 15))}
          className="pointer-events-auto min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full liquid-glass-sheet hover:border-[#F5D376]/65 text-[11px] font-medium text-white hover:text-[#F5D376] transition-colors cursor-pointer"
        >
          <MapPin className="w-3.5 h-3.5 text-[#F5D376]" aria-hidden="true" />
          <span>{zoomLevel === 15 ? 'City View' : 'Street Zoom'}</span>
        </button>
      </div>
    </div>
  );
}

function LiveGoogleMapView({
  activeBranch,
  onPlaceResolved,
  resolvedPlaces,
}: {
  activeBranch: BranchInfo;
  onPlaceResolved: (branchId: string, place: ResolvedPlace) => void;
  resolvedPlaces: Record<string, ResolvedPlace>;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const apiStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const fetchedQueriesRef = useRef<Record<string, boolean>>({});
  const onPlaceResolvedRef = useRef(onPlaceResolved);
  onPlaceResolvedRef.current = onPlaceResolved;

  const activeBranchId = activeBranch.id;
  const activeSearchQuery = activeBranch.searchQuery;
  const activePlace = resolvedPlaces[activeBranchId];

  useEffect(() => {
    if (!placesLib || !placesLib.Place?.searchByText) return;
    if (fetchedQueriesRef.current[activeBranchId]) return;
    fetchedQueriesRef.current[activeBranchId] = true;

    let cancelled = false;
    const runSearch = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: activeSearchQuery,
          fields: ['displayName', 'location', 'formattedAddress', 'googleMapsURI'],
          locationBias: { center: SRINAGAR_VIEWPORT_CENTER, radius: 15000 },
          maxResultCount: 1,
        });
        if (cancelled) return;
        const first = places?.[0];
        if (first?.location) {
          onPlaceResolvedRef.current(activeBranchId, {
            lat: first.location.lat(),
            lng: first.location.lng(),
            displayName: first.displayName ?? undefined,
            formattedAddress: first.formattedAddress ?? undefined,
            googleMapsURI: first.googleMapsURI ?? null,
          });
        }
      } catch (err: unknown) {
        if (cancelled) return;
        if (isQuotaError(err)) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
      }
    };
    void runSearch();
    return () => {
      cancelled = true;
    };
  }, [placesLib, activeBranchId, activeSearchQuery]);

  useEffect(() => {
    if (!map) return;
    if (activePlace) {
      map.panTo({ lat: activePlace.lat, lng: activePlace.lng });
      map.setZoom(15);
    } else {
      map.panTo(SRINAGAR_VIEWPORT_CENTER);
      map.setZoom(12);
    }
    setInfoOpen(true);
  }, [map, activeBranchId, activePlace]);

  if (
    apiStatus === APILoadingStatus.FAILED ||
    apiStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="h-[250px] md:h-[520px] w-full max-w-full rounded-[28px] liquid-glass flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-7 h-7 text-[#F5D376] mb-3" />
        <p className="font-editorial text-2xl text-white">
          Interactive Pin View Unavailable
        </p>
        <p className="mt-2 text-sm text-stone-200 max-w-md">
          {activeBranch.fullAddress}
        </p>
      </div>
    );
  }

  return (
    <div className="h-[250px] md:h-[520px] w-full max-w-full rounded-[28px] overflow-hidden border border-white/[0.22] shadow-[0_16px_42px_rgba(0,0,0,0.55)] bg-[#0E0E13]">
      <GoogleMap
        defaultCenter={SRINAGAR_VIEWPORT_CENTER}
        defaultZoom={12}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        {activePlace && (
          <>
            <AdvancedMarker
              ref={markerRef}
              position={{ lat: activePlace.lat, lng: activePlace.lng }}
              title={activePlace.displayName || activeBranch.name}
              onClick={() => setInfoOpen(true)}
            >
              <Pin
                background="#D4AF37"
                borderColor="#060608"
                glyphColor="#060608"
                scale={1.15}
              />
            </AdvancedMarker>
            {infoOpen && marker && (
              <InfoWindow
                anchor={marker}
                maxWidth={250}
                onCloseClick={() => setInfoOpen(false)}
              >
                <div className="text-[#060608] p-1 font-sans">
                  <div className="font-semibold text-sm">
                    {activePlace.displayName || `FOX — ${activeBranch.name}`}
                  </div>
                  <p className="text-xs text-[#4A4640] mt-1 leading-snug">
                    {activePlace.formattedAddress || activeBranch.shortAddress}
                  </p>
                </div>
              </InfoWindow>
            )}
          </>
        )}
      </GoogleMap>
    </div>
  );
}

export function BranchLocator({ onBookBranch }: BranchLocatorProps) {
  const { cmsData, liveEditMode, openStudioEditor } = useSalonCms();
  const branches = cmsData.branches;

  const [selectedBranchId, setSelectedBranchId] = useState<BranchInfo['id']>(
    branches[0]?.id || 'sanat-nagar'
  );
  const [mapMode, setMapMode] = useState<'dark-luxury' | 'interactive'>('dark-luxury');
  const [resolvedPlaces, setResolvedPlaces] = useState<
    Record<string, ResolvedPlace>
  >({});
  const [liveStatus, setLiveStatus] = useState(() => getSrinagarSalonStatus());

  useEffect(() => {
    const id = window.setInterval(
      () => setLiveStatus(getSrinagarSalonStatus()),
      60_000
    );
    return () => window.clearInterval(id);
  }, []);

  const activeBranch =
    branches.find((b) => b.id === selectedBranchId) ?? branches[0];

  const handlePlaceResolved = useCallback(
    (branchId: string, place: ResolvedPlace) => {
      setResolvedPlaces((prev) => ({ ...prev, [branchId]: place }));
    },
    []
  );

  if (!activeBranch) return null;

  const directionsHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    activeBranch.mapsDirectionsQuery
  )}`;

  const branchWhatsAppHref = buildWhatsAppUrl(
    `Hello FOX — The Luxury Salon (${activeBranch.name})! I would like to check appointment availability or request a consultation quote.`
  );

  return (
    <section className="relative pt-2 md:pt-4 pb-6 px-4 sm:px-6 lg:px-8 w-full max-w-full">
      <div className="max-w-7xl mx-auto w-full max-w-full space-y-4">
        {/* Luminous Glass Header */}
        <div className="liquid-glass rounded-[28px] p-4 sm:p-6 space-y-3.5 w-full max-w-full">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#F5D376]">
                {branches.length} Srinagar Studios · Interactive Branch Locator
              </p>
              <h1 className="mt-1 font-editorial text-[clamp(1.65rem,4vw,2.75rem)] font-medium text-white leading-tight">
                Srinagar Branches &amp; Map
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
              {liveEditMode && (
                <button
                  type="button"
                  onClick={() => openStudioEditor('branches')}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5D376]/18 border border-[#F5D376]/60 text-xs font-semibold text-[#F5D376] hover:bg-[#F5D376] hover:text-[#070709] cursor-pointer whitespace-nowrap"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Branches</span>
                </button>
              )}

              <div className="inline-flex flex-wrap items-center gap-2 px-3.5 py-1.5 rounded-full liquid-glass-tile text-xs tabular-nums">
                <span className="font-semibold text-[#F5D376]">
                  {liveStatus.statusText}
                </span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-white">10 AM – 9 PM</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-stone-200">{liveStatus.istTimeFormatted}</span>
              </div>
            </div>
          </div>

          {/* 3 Branch Switcher Pills Directly Above Map — Zero Horizontal Overflow */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 w-full">
            <div
              role="tablist"
              aria-label="FOX Srinagar Branches"
              className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 rounded-[22px] sm:rounded-full liquid-glass-tile w-full sm:w-auto"
            >
              {branches.map((branch) => {
                const isSelected = branch.id === activeBranch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedBranchId(branch.id)}
                    className={`relative min-h-[42px] px-2 sm:px-5 py-2 rounded-[18px] sm:rounded-full text-[11px] sm:text-sm font-medium transition-colors text-center cursor-pointer truncate ${
                      isSelected
                        ? 'text-[#070709] font-semibold'
                        : 'text-white/90 hover:text-[#F5D376]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeBranchTabPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-[18px] sm:rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B]"
                      />
                    )}
                    <span className="relative z-10 sm:hidden">{branch.shortName}</span>
                    <span className="relative z-10 hidden sm:inline">{branch.name}</span>
                  </button>
                );
              })}
            </div>

            {MAPS_API_KEY && (
              <button
                type="button"
                onClick={() =>
                  setMapMode((m) => (m === 'dark-luxury' ? 'interactive' : 'dark-luxury'))
                }
                className="min-h-[40px] self-start sm:self-auto inline-flex items-center gap-2 px-3.5 py-2 rounded-full liquid-glass-tile hover:border-[#F5D376]/55 text-xs font-medium text-white hover:text-[#F5D376] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Layers className="w-3.5 h-3.5 text-[#F5D376]" aria-hidden="true" />
                <span>
                  {mapMode === 'dark-luxury'
                    ? 'Standard Pin Map'
                    : 'Dark-Gold Luxury Map'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Clean Stacked Layout on Mobile (Map on Top, Branch Card Below in Normal Flow) -> Side-by-Side on Desktop */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-3.5 lg:gap-5 items-stretch w-full max-w-full">
          <div className="lg:col-span-7 lg:order-2 w-full max-w-full">
            {mapMode === 'dark-luxury' || !MAPS_API_KEY ? (
              <DarkLuxuryGoogleMapEmbed
                activeBranch={activeBranch}
                branchesCount={branches.length}
              />
            ) : (
              <APIProvider
                apiKey={MAPS_API_KEY}
                language="en"
                region="IN"
                libraries={['marker', 'places']}
              >
                <LiveGoogleMapView
                  activeBranch={activeBranch}
                  onPlaceResolved={handlePlaceResolved}
                  resolvedPlaces={resolvedPlaces}
                />
              </APIProvider>
            )}
          </div>

          <div className="lg:col-span-5 lg:order-1 flex w-full max-w-full">
            <div className="liquid-glass rounded-[28px] p-5 sm:p-7 flex flex-col justify-between w-full max-w-full">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#F5D376]">
                    {activeBranch.tierLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-stone-200 tabular-nums">
                    <span
                      aria-hidden="true"
                      className={`w-2 h-2 rounded-full ${
                        liveStatus.isOpen ? 'bg-emerald-400' : 'bg-[#F5D376]'
                      }`}
                    />
                    {liveStatus.isOpen
                      ? `Currently Open · ${liveStatus.istTimeFormatted}`
                      : 'Currently Closed · Opens 10:00 AM'}
                  </span>
                </div>

                <h2 className="mt-2 font-editorial text-2xl sm:text-3xl font-medium text-white">
                  {activeBranch.name}
                </h2>
                <p className="mt-1 text-xs text-stone-200">
                  {activeBranch.driveFromCenter}
                </p>

                <div className="mt-4 space-y-3 text-xs sm:text-sm text-stone-200">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-[#F5D376] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="leading-relaxed text-white">
                        {activeBranch.fullAddress}
                      </p>
                      <p className="text-xs text-stone-200/90 mt-0.5">
                        {activeBranch.landmark}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 tabular-nums">
                    <Clock
                      className="w-4 h-4 text-[#F5D376] shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-stone-200">{activeBranch.hours}</span>
                  </div>

                  <div className="flex items-center gap-2.5 tabular-nums">
                    <Phone
                      className="w-4 h-4 text-[#F5D376] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={PHONE_TEL_HREF}
                      className="text-white hover:text-[#F5D376] underline underline-offset-4 decoration-[#F5D376]/50"
                    >
                      {activeBranch.phone || PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-white/15">
                  <p className="text-xs text-stone-200 mb-2.5">Studio Highlights</p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeBranch.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-3 py-1 rounded-full liquid-glass-tile text-[11px] text-white"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15 space-y-2.5">
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href={PHONE_TEL_HREF}
                    className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-full liquid-glass-tile text-xs font-medium text-white hover:border-[#F5D376]/60 hover:text-[#F5D376] transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#F5D376] shrink-0" aria-hidden="true" />
                    <span>Call</span>
                  </a>

                  <a
                    href={branchWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-full liquid-glass-tile text-xs font-medium text-white hover:border-[#F5D376]/60 hover:text-[#F5D376] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle
                      className="w-3.5 h-3.5 text-[#F5D376] shrink-0"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-1.5 px-2.5 py-2.5 rounded-full liquid-glass-tile text-xs font-medium text-white hover:border-[#F5D376]/60 hover:text-[#F5D376] transition-colors whitespace-nowrap"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#F5D376] shrink-0" aria-hidden="true" />
                    <span>Directions</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onBookBranch(activeBranch.id)}
                  className="btn-sheen min-h-[48px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5D376] to-[#C8A22B] text-[#070709] text-xs sm:text-sm font-semibold hover:shadow-[0_0_24px_rgba(245,211,118,0.45)] transition-all whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Book This Branch</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
