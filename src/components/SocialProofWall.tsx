import { useEffect, useMemo, useState } from 'react';
import {
  Star,
  ArrowUpRight,
  PenLine,
  X,
  CheckCircle2,
  ShieldCheck,
  Pencil,
  Pin,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ClientReview } from '../data/salonData';
import { useSalonCms } from '../context/SalonCmsContext';

const GOOGLE_MAPS_REVIEW_URL =
  'https://www.google.com/maps/search/?api=1&query=FOX+The+Luxury+Salon+Sanat+Nagar+Srinagar';

export function SocialProofWall() {
  const { cmsData, addClientReview, liveEditMode, openStudioEditor } = useSalonCms();
  const [modalOpen, setModalOpen] = useState(false);

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [authorName, setAuthorName] = useState('');
  const [branch, setBranch] = useState<string>(
    cmsData.branches[0]?.name || 'Sanat Nagar Flagship'
  );
  const [stylist, setStylist] = useState<string>(cmsData.artisans[0]?.name || 'Mehak');
  const [serviceTag, setServiceTag] = useState<string>('');
  const [quote, setQuote] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [justPublished, setJustPublished] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const allReviews = useMemo(() => {
    return [...cmsData.reviews].sort(
      (a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))
    );
  }, [cmsData.reviews]);

  const handlePublishReview = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQuote = quote.trim();
    const cleanName = authorName.trim();

    if (!cleanName) {
      setFormError('Please enter your name before publishing.');
      return;
    }
    if (cleanQuote.length < 12) {
      setFormError(
        'Please share a brief note about your visit (at least 12 characters).'
      );
      return;
    }

    const newReview: ClientReview = {
      id: `client-${Date.now()}`,
      author: cleanName,
      branch,
      rating,
      service: serviceTag.trim() || 'Salon Visit',
      artistMentioned: stylist === 'General Salon Experience' ? 'FOX Team' : stylist,
      quote: cleanQuote,
      source: 'client',
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    addClientReview(newReview);

    setAuthorName('');
    setServiceTag('');
    setQuote('');
    setRating(5);
    setFormError(null);
    setJustPublished(true);
    window.setTimeout(() => {
      setJustPublished(false);
      setModalOpen(false);
    }, 1000);
  };

  return (
    <div className="space-y-5">
      {/* Compact Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#F8F6F2]">
          <ShieldCheck className="w-4 h-4 text-[#E5C158] shrink-0" aria-hidden="true" />
          <span className="font-semibold text-[#E5C158] tabular-nums">4.5★</span>
          <span className="text-[#DDD7CE]">
            Sample Verified Reviews · 450+ Srinagar Ratings
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {liveEditMode && (
            <button
              type="button"
              onClick={() => openStudioEditor('reviews')}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#E5C158]/18 border border-[#E5C158]/60 text-xs font-semibold text-[#E5C158] hover:bg-[#E5C158] hover:text-[#060608] cursor-pointer whitespace-nowrap"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Moderate Reviews</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setFormError(null);
              setJustPublished(false);
              setModalOpen(true);
            }}
            className="btn-sheen min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-xs sm:text-sm font-semibold hover:shadow-[0_0_24px_rgba(229,193,88,0.42)] transition-all whitespace-nowrap cursor-pointer"
          >
            <PenLine className="w-4 h-4" aria-hidden="true" />
            <span>Write a Review</span>
          </button>

          <a
            href={GOOGLE_MAPS_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full liquid-glass-tile text-xs sm:text-sm font-medium text-[#F8F6F2] hover:border-[#E5C158]/60 hover:text-[#E5C158] transition-colors whitespace-nowrap"
          >
            <span>Google Maps</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Vertical Full-Width Readable Cards on Mobile -> 2/3-Column Grid on Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {allReviews.map((review) => (
          <article
            key={review.id}
            className="liquid-glass-lite rounded-[28px] p-5 sm:p-6 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                  className="flex items-center gap-1 text-[#E5C158]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {review.pinned && (
                    <Pin
                      className="w-3.5 h-3.5 text-[#E5C158] mr-1"
                      aria-label="Pinned review"
                    />
                  )}
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < review.rating
                          ? 'fill-[#E5C158] text-[#E5C158]'
                          : 'text-white/20'
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <span
                  className={`text-[11px] font-medium ${
                    review.source === 'client'
                      ? 'text-[#E8B4B8]'
                      : 'text-[#E5C158]'
                  }`}
                >
                  {review.source === 'client'
                    ? 'Live Client Review'
                    : 'Sample Verified Review'}
                </span>
              </div>

              <blockquote className="mt-4 font-editorial text-xl leading-relaxed text-[#F8F6F2]">
                “{review.quote}”
              </blockquote>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#F8F6F2]">
                  {review.author}
                </span>
                {review.createdAt && (
                  <span className="text-[11px] text-[#DDD7CE]/75 tabular-nums">
                    {review.createdAt}
                  </span>
                )}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#DDD7CE]/85">
                <span className="text-[#E5C158] font-medium">
                  {review.artistMentioned}
                </span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span>{review.service}</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="text-[#DDD7CE]/75">{review.branch}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Native Mobile Bottom-Sheet / Desktop Liquid Glass Modal for "Write a Review" */}
      <AnimatePresence>
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="write-review-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-[#060608]/80 backdrop-blur-md"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: '100%' }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="relative z-10 w-full sm:max-w-lg rounded-t-[32px] sm:rounded-[32px] liquid-glass-sheet border-t sm:border border-white/20 px-5 pb-safe pt-3 sm:p-7 max-h-[88svh] overflow-y-auto"
            >
              <div
                aria-hidden="true"
                className="w-10 h-1.5 rounded-full bg-white/25 mx-auto mb-3 sm:hidden"
              />

              <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/12">
                <div>
                  <p className="text-xs font-medium text-[#E5C158]">
                    Share Your Experience
                  </p>
                  <h3
                    id="write-review-title"
                    className="mt-1 font-editorial text-2xl sm:text-3xl text-[#F8F6F2]"
                  >
                    Write a Client Review
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close review modal"
                  className="w-11 h-11 rounded-full flex items-center justify-center liquid-glass-tile text-[#F8F6F2] hover:border-[#E5C158] hover:text-[#E5C158] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {justPublished ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="w-12 h-12 text-[#E5C158] mx-auto mb-3" />
                  <p className="font-editorial text-2xl text-[#F8F6F2]">
                    Thank You for Your Review
                  </p>
                  <p className="mt-2 text-sm text-[#DDD7CE]">
                    Your experience is now live on the FOX Srinagar wall.
                  </p>
                </div>
              ) : (
                <form onSubmit={handlePublishReview} className="mt-4 space-y-4">
                  <div>
                    <p className="text-xs text-[#DDD7CE] mb-2">Your Rating</p>
                    <div className="flex items-center gap-2">
                      {[1, 2, 3, 4, 5].map((starVal) => {
                        const filled = starVal <= (hoverRating || rating);
                        return (
                          <button
                            key={starVal}
                            type="button"
                            onClick={() => setRating(starVal)}
                            onMouseEnter={() => setHoverRating(starVal)}
                            onMouseLeave={() => setHoverRating(0)}
                            aria-label={`Rate ${starVal} star${starVal > 1 ? 's' : ''}`}
                            className="w-11 h-11 rounded-full flex items-center justify-center liquid-glass-tile hover:border-[#E5C158]/60 transition-all cursor-pointer"
                          >
                            <Star
                              className={`w-5 h-5 transition-colors ${
                                filled
                                  ? 'fill-[#E5C158] text-[#E5C158]'
                                  : 'text-white/25'
                              }`}
                            />
                          </button>
                        );
                      })}
                      <span className="ml-1 text-xs text-[#E5C158] tabular-nums">
                        {rating}.0 / 5.0
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="rev-name" className="block text-xs text-[#DDD7CE] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        id="rev-name"
                        type="text"
                        required
                        maxLength={48}
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        placeholder="e.g., Amina S."
                        className="w-full min-h-[44px] rounded-[20px] liquid-glass-tile px-4 py-2.5 text-sm text-[#F8F6F2] placeholder:text-[#DDD7CE]/55 focus:outline-none focus:border-[#E5C158]/65"
                      />
                    </div>
                    <div>
                      <label htmlFor="rev-service" className="block text-xs text-[#DDD7CE] mb-1.5">
                        Service Experienced
                      </label>
                      <input
                        id="rev-service"
                        type="text"
                        maxLength={48}
                        value={serviceTag}
                        onChange={(e) => setServiceTag(e.target.value)}
                        placeholder="e.g., Global Color, Bridal"
                        className="w-full min-h-[44px] rounded-[20px] liquid-glass-tile px-4 py-2.5 text-sm text-[#F8F6F2] placeholder:text-[#DDD7CE]/55 focus:outline-none focus:border-[#E5C158]/65"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="rev-branch" className="block text-xs text-[#DDD7CE] mb-1.5">
                        Branch Visited
                      </label>
                      <select
                        id="rev-branch"
                        value={branch}
                        onChange={(e) => setBranch(e.target.value)}
                        className="w-full min-h-[44px] rounded-[20px] bg-[#14141A] border border-white/16 px-4 py-2.5 text-sm text-[#F8F6F2] focus:outline-none focus:border-[#E5C158]/65"
                      >
                        {cmsData.branches.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="rev-stylist" className="block text-xs text-[#DDD7CE] mb-1.5">
                        Tag Your Specialist
                      </label>
                      <select
                        id="rev-stylist"
                        value={stylist}
                        onChange={(e) => setStylist(e.target.value)}
                        className="w-full min-h-[44px] rounded-[20px] bg-[#14141A] border border-white/16 px-4 py-2.5 text-sm text-[#F8F6F2] focus:outline-none focus:border-[#E5C158]/65"
                      >
                        {cmsData.artisans.map((a) => (
                          <option key={a.id} value={a.name}>
                            {a.name}
                          </option>
                        ))}
                        <option value="General Salon Experience">
                          General Salon Experience
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rev-quote" className="block text-xs text-[#DDD7CE] mb-1.5">
                      Your Experience *
                    </label>
                    <textarea
                      id="rev-quote"
                      rows={3}
                      required
                      maxLength={420}
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      placeholder="Share what you loved about your stylist, treatment, or salon ambiance..."
                      className="w-full rounded-[20px] liquid-glass-tile px-4 py-3 text-sm text-[#F8F6F2] placeholder:text-[#DDD7CE]/55 focus:outline-none focus:border-[#E5C158]/65 resize-none"
                    />
                  </div>

                  {formError && (
                    <p className="text-xs text-[#E8B4B8] px-1">{formError}</p>
                  )}

                  <div className="pt-1 flex flex-col sm:flex-row items-center gap-2.5 pb-2">
                    <button
                      type="submit"
                      className="btn-sheen min-h-[48px] w-full sm:flex-1 py-3 px-6 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-sm font-semibold cursor-pointer"
                    >
                      Publish Review Live
                    </button>
                    <a
                      href={GOOGLE_MAPS_REVIEW_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[48px] w-full sm:w-auto inline-flex items-center justify-center gap-1.5 py-3 px-5 rounded-full liquid-glass-tile text-xs font-medium text-[#F8F6F2] hover:border-[#E5C158]/55 hover:text-[#E5C158] whitespace-nowrap"
                    >
                      <span>Post on Google</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
