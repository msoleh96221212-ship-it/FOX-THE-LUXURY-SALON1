import { useState } from 'react';
import { ArrowRight, RotateCcw, MessageSquare, Pencil } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useSalonCms } from '../context/SalonCmsContext';

interface RitualQuizProps {
  onBookRecommendation: (preset: {
    serviceName: string;
    artist: string;
    category: string;
  }) => void;
  onAskConcierge: (prompt: string) => void;
}

type ConcernKey = 'frizz' | 'color' | 'bridal-glow' | 'skin-fatigue' | 'mens-grooming';
type OccasionKey = 'wedding' | 'seasonal' | 'event' | 'routine';
type FinishKey = 'silk' | 'dimension' | 'glass-skin' | 'precision';

interface Recommendation {
  ritualName: string;
  category: string;
  artist: string;
  duration: string;
  quoteLabel: string;
  rationale: string;
  homecareTip: string;
}

function computePrescription(
  concern: ConcernKey,
  occasion: OccasionKey,
  finish: FinishKey
): Recommendation {
  if (concern === 'mens-grooming') {
    if (occasion === 'wedding') {
      return {
        ritualName: 'The Kashmiri Groom Pre-Wedding Ritual',
        category: 'Men’s Luxury Grooming',
        artist: 'Malkit & Shubham',
        duration: '150 min',
        quoteLabel: 'Consultation Quote',
        rationale:
          'Combines bespoke scissor architecture, razor-sharp beard sculpting, eucalyptus hot towel therapy, and a Skeyndor clarifying facial for wedding photography.',
        homecareTip: 'Schedule 48 hours prior to the ceremony for settled skin radiance.',
      };
    }
    return {
      ritualName: 'Executive Precision Haircut & Hot Towel Beard Ritual',
      category: 'Men’s Luxury Grooming',
      artist: 'Malkit',
      duration: '75 min',
      quoteLabel: 'Ask for Price',
      rationale:
        'Tailored crown geometry and razor-clean beard contours finished with cedarwood oil and relaxing scalp wash.',
      homecareTip: 'Maintain crisp contours every 3–4 weeks at Sanat Nagar or Sonwar Bagh.',
    };
  }

  if (concern === 'bridal-glow' || occasion === 'wedding') {
    if (finish === 'glass-skin') {
      return {
        ritualName: 'Skeyndor Clinical Power C+ & Bridal Airbrush Prep',
        category: 'Skin & Anti-Aging Spa',
        artist: 'Leeza & Saiqa’s Skin Team',
        duration: '90 min',
        quoteLabel: 'Consultation Quote',
        rationale:
          'Builds hydrated, luminous canvas skin with Spanish clinical antioxidants so your airbrush bridal makeup wears weightlessly for 16+ hours.',
        homecareTip: 'Begin 3–4 weeks before your Nikah or Walima for optimal barrier glow.',
      };
    }
    return {
      ritualName: 'Signature Kashmiri Airbrush Bridal Couture & Hair Architecture',
      category: 'Bridal & Makeup',
      artist: 'Leeza & Palavi',
      duration: '180 min',
      quoteLabel: 'Consultation Quote',
      rationale:
        'Camera-tested luminous airbrush artistry by Leeza paired with Palavi’s secure bridal dupatta draping inside our private hijabi-friendly suite.',
      homecareTip: 'Reserve a complimentary bridal consultation with Saiqa 6 weeks in advance.',
    };
  }

  if (concern === 'color' || finish === 'dimension') {
    return {
      ritualName: 'Hand-Painted Global Balayage & Bond Gloss',
      category: 'Hair Artistry',
      artist: 'Mehak',
      duration: '180 min',
      quoteLabel: 'Consultation Quote',
      rationale:
        'Custom-blended multidimensional ribbons crafted by Mehak with internal bond-protection to neutralize brassiness and add natural movement.',
      homecareTip: 'Pair with sulfate-free color care and an infrared gloss refresh every 8 weeks.',
    };
  }

  if (concern === 'skin-fatigue' || finish === 'glass-skin') {
    return {
      ritualName: 'Detox Steam & Skeyndor Hydra-Barrier Facial',
      category: 'Skin & Anti-Aging Spa',
      artist: 'Saiqa’s Skin Team',
      duration: '75 min',
      quoteLabel: 'Ask for Price',
      rationale:
        'Reverses Srinagar’s dry mountain air dehydration through gentle ultrasonic purification, botanical steam, and deep hyaluronic peptide infusion.',
      homecareTip: 'Ideal monthly maintenance paired with SPF 50 protection.',
    };
  }

  if (finish === 'precision') {
    return {
      ritualName: 'Director’s Long Layers, Precision Cut & Infrared Hair Spa',
      category: 'Hair Artistry',
      artist: 'Shubham & Ibrahim',
      duration: '90 min',
      quoteLabel: 'Ask for Price',
      rationale:
        'Removes split ends with architectural layers while our infrared mist dome restores bounce and cuticle smoothness.',
      homecareTip: 'Air-dries effortlessly with natural movement between salon blowouts.',
    };
  }

  return {
    ritualName: 'Couture Keratin & Nanoplastia Smoothing',
    category: 'Hair Artistry',
    artist: 'Mehak',
    duration: '150 min',
    quoteLabel: 'Consultation Quote',
    rationale:
      'Tames stubborn frizz and humidity swell while sealing luminous mirror-shine into every strand for effortless mornings.',
    homecareTip: 'Follow with FOX’s botanical scalp care shampoos available at our studio bar.',
  };
}

export function RitualQuiz({ onBookRecommendation, onAskConcierge }: RitualQuizProps) {
  const { cmsData, liveEditMode, openStudioEditor } = useSalonCms();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [concern, setConcern] = useState<ConcernKey | null>(null);
  const [occasion, setOccasion] = useState<OccasionKey | null>(null);
  const [finish, setFinish] = useState<FinishKey | null>(null);

  const prescription =
    concern && occasion && finish
      ? computePrescription(concern, occasion, finish)
      : null;

  const resetQuiz = () => {
    setStep(1);
    setConcern(null);
    setOccasion(null);
    setFinish(null);
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-xs text-[#DDD7CE] mb-2 px-1 tabular-nums">
          <span>
            {step <= 3 ? `Diagnostic Question ${step} of 3` : 'Your Bespoke Prescription'}
          </span>
          <div className="flex items-center gap-2">
            {liveEditMode && (
              <button
                type="button"
                onClick={() => openStudioEditor('services')}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E5C158]/18 border border-[#E5C158]/60 text-[10px] font-semibold text-[#E5C158] cursor-pointer"
              >
                <Pencil className="w-2.5 h-2.5" />
                <span>Edit Quiz</span>
              </button>
            )}
            <span className="text-[#E5C158] font-medium">
              {step === 4 ? '100%' : `${Math.round((step / 3) * 100)}%`}
            </span>
          </div>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C158]"
            animate={{ width: `${step === 4 ? 100 : (step / 3) * 100}%` }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>
      </div>

      {/* Liquid Glass Step Container */}
      <div className="liquid-glass rounded-[28px] p-5 sm:p-8 overflow-hidden">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="quiz-step-1"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
            >
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#F8F6F2]">
                {cmsData.quizPrompts.step1Prompt}
              </h3>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    key: 'frizz' as ConcernKey,
                    title: 'Frizz, Dryness & Unruly Texture',
                    desc: 'Seeking silk smoothness and humidity control',
                  },
                  {
                    key: 'color' as ConcernKey,
                    title: 'Dull Tone or Hair Color Refresh',
                    desc: 'Balayage, luminous highlights, or global gloss',
                  },
                  {
                    key: 'bridal-glow' as ConcernKey,
                    title: 'Bridal Couture & Wedding Readiness',
                    desc: 'Nikah, Mehndi, Walima & pre-bridal radiance',
                  },
                  {
                    key: 'skin-fatigue' as ConcernKey,
                    title: 'Dehydrated Skin or Scalp Fatigue',
                    desc: 'Clinical Skeyndor glow & botanical spa revival',
                  },
                  {
                    key: 'mens-grooming' as ConcernKey,
                    title: 'Men’s Precision Cut & Grooming',
                    desc: 'Tailored cut, beard architecture & hot towel care',
                  },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setConcern(opt.key);
                      setStep(2);
                    }}
                    className="liquid-glass-lite min-h-[72px] text-left p-4 rounded-[20px] hover:-translate-y-0.5 cursor-pointer group"
                  >
                    <div className="font-semibold text-sm text-[#F8F6F2] group-hover:text-[#E5C158] transition-colors">
                      {opt.title}
                    </div>
                    <p className="mt-1 text-xs text-[#DDD7CE]/85">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="quiz-step-2"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F8F6F2]">
                  {cmsData.quizPrompts.step2Prompt}
                </h3>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="min-h-[40px] px-4 py-1.5 rounded-full liquid-glass-tile text-xs text-[#F8F6F2] hover:border-[#E5C158]/55 hover:text-[#E5C158] cursor-pointer whitespace-nowrap"
                >
                  Back
                </button>
              </div>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    key: 'wedding' as OccasionKey,
                    title: 'Wedding · Nikah · Walima',
                    desc: 'Bride, groom, or close family celebration',
                  },
                  {
                    key: 'event' as OccasionKey,
                    title: 'Engagement, Dinner or Gala',
                    desc: 'Camera-ready editorial polish',
                  },
                  {
                    key: 'seasonal' as OccasionKey,
                    title: 'Kashmir Seasonal Renewal',
                    desc: 'Restoring moisture and radiance between seasons',
                  },
                  {
                    key: 'routine' as OccasionKey,
                    title: 'Unhurried Monthly Self-Care',
                    desc: 'Quiet maintenance in our luxury lounge',
                  },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setOccasion(opt.key);
                      setStep(3);
                    }}
                    className="liquid-glass-lite min-h-[72px] text-left p-4 rounded-[20px] hover:-translate-y-0.5 cursor-pointer group"
                  >
                    <div className="font-semibold text-sm text-[#F8F6F2] group-hover:text-[#E5C158] transition-colors">
                      {opt.title}
                    </div>
                    <p className="mt-1 text-xs text-[#DDD7CE]/85">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="quiz-step-3"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F8F6F2]">
                  {cmsData.quizPrompts.step3Prompt}
                </h3>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="min-h-[40px] px-4 py-1.5 rounded-full liquid-glass-tile text-xs text-[#F8F6F2] hover:border-[#E5C158]/55 hover:text-[#E5C158] cursor-pointer whitespace-nowrap"
                >
                  Back
                </button>
              </div>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  {
                    key: 'silk' as FinishKey,
                    title: 'Mirror-Silk Smoothness',
                    desc: 'Sleek, weightless shine with zero frizz',
                  },
                  {
                    key: 'dimension' as FinishKey,
                    title: 'Sun-Lit Dimensional Color',
                    desc: 'Luminous ribbons and rich tonal depth',
                  },
                  {
                    key: 'glass-skin' as FinishKey,
                    title: 'Luminous Glass-Skin Radiance',
                    desc: 'Plump, clarified, camera-ready complexion',
                  },
                  {
                    key: 'precision' as FinishKey,
                    title: 'Architectural Cut & Volume',
                    desc: 'Tailored movement and sharp modern geometry',
                  },
                ].map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setFinish(opt.key);
                      setStep(4);
                    }}
                    className="liquid-glass-lite min-h-[72px] text-left p-4 rounded-[20px] hover:-translate-y-0.5 cursor-pointer group"
                  >
                    <div className="font-semibold text-sm text-[#F8F6F2] group-hover:text-[#E5C158] transition-colors">
                      {opt.title}
                    </div>
                    <p className="mt-1 text-xs text-[#DDD7CE]/85">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && prescription && (
            <motion.div
              key="quiz-step-4"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                <span className="text-xs font-semibold text-[#E5C158]">
                  Recommended FOX Ritual
                </span>
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full liquid-glass-tile text-xs text-[#DDD7CE] hover:text-[#F8F6F2] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Retake Quiz</span>
                </button>
              </div>

              <h3 className="mt-4 font-editorial text-2xl sm:text-3xl font-medium text-[#F8F6F2] leading-tight">
                {prescription.ritualName}
              </h3>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#DDD7CE]">
                <span>Specialist: {prescription.artist}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="tabular-nums">{prescription.duration}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#E5C158] font-medium">
                  {prescription.quoteLabel}
                </span>
              </div>

              <p className="mt-4 text-sm text-[#F8F6F2]/90 leading-relaxed">
                {prescription.rationale}
              </p>

              <p className="mt-2.5 text-xs text-[#DDD7CE]/80 italic">
                Concierge Note: {prescription.homecareTip}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onBookRecommendation({
                      serviceName: prescription.ritualName,
                      artist: prescription.artist,
                      category: prescription.category,
                    })
                  }
                  className="btn-sheen min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#C8A22B] text-[#060608] text-sm font-semibold hover:shadow-[0_0_24px_rgba(229,193,88,0.45)] transition-all whitespace-nowrap cursor-pointer"
                >
                  <span>Book This Ritual</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onAskConcierge(
                      `The ritual quiz recommended "${prescription.ritualName}" with ${prescription.artist}. Can you tell me what to expect and how to prepare?`
                    )
                  }
                  className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-full liquid-glass-tile text-[#F8F6F2] text-sm font-medium hover:border-[#E5C158]/55 hover:text-[#E5C158] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-[#E5C158]" aria-hidden="true" />
                  <span>Ask FOX AI</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
