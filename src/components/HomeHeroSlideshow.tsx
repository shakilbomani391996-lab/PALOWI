import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const slides = [
  {
    src: '/assets/optimized/home-script-street.webp',
    descriptionEn: 'Black-and-white streetwear editorial',
    descriptionSw: 'Picha ya mavazi ya mtaa yenye rangi nyeusi na nyeupe',
    framing: 'object-cover object-[50%_6%]',
  },
  {
    src: '/assets/optimized/home-script-black-tee.webp',
    descriptionEn: 'Black Script tee street portrait',
    descriptionSw: 'Picha ya mtaa ya t-sheti nyeusi ya Script',
    framing: 'object-cover object-[50%_6%]',
  },
  {
    src: '/assets/optimized/home-script-grey-set.webp',
    descriptionEn: 'Grey Script tee and shorts set',
    descriptionSw: 'Seti ya t-sheti na bukta ya kijivu ya Script',
    framing: 'object-cover object-[50%_3%]',
  },
  {
    src: '/assets/optimized/home-script-collection.webp',
    descriptionEn: 'Six black and white Script tees from the collection',
    descriptionSw: 'T-sheti sita nyeusi na nyeupe za Script Collection',
    framing: 'object-contain lg:object-right',
  },
];

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
const controlClass =
  'grid size-11 place-items-center text-white transition-colors hover:bg-white/20 focus-visible:outline-white focus-visible:outline-offset-[-3px]';

export function HomeHeroSlideshow() {
  const { isSw, t } = useLanguage();
  const [{ current, previous }, setSlide] = useState({ current: 0, previous: -1 });
  const [isPlaying, setIsPlaying] = useState(() => (
    typeof window !== 'undefined' && !window.matchMedia(reducedMotionQuery).matches
  ));

  const advance = useCallback((step: number) => {
    setSlide(({ current }) => ({
      current: (current + step + slides.length) % slides.length,
      previous: current,
    }));
  }, []);

  useEffect(() => {
    const preference = window.matchMedia(reducedMotionQuery);
    const pauseForReducedMotion = (event: MediaQueryListEvent) => {
      if (event.matches) setIsPlaying(false);
    };
    preference.addEventListener('change', pauseForReducedMotion);
    return () => preference.removeEventListener('change', pauseForReducedMotion);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) advance(1);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [advance, isPlaying]);

  const navigate = (step: number) => {
    setIsPlaying(false);
    advance(step);
  };

  const activeSlide = slides[current];
  const slideDesc = isSw ? activeSlide.descriptionSw : activeSlide.descriptionEn;

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(17rem,91vw,29rem)] lg:inset-y-0 lg:h-auto"
      >
        <div className="absolute inset-y-0 right-0 isolate w-full overflow-hidden lg:w-[62%]">
          {slides.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt=""
              decoding="async"
              fetchPriority={index === 0 ? 'high' : 'low'}
              className={`absolute inset-0 h-full w-full bg-[#1a1a1d] ${slide.framing} ${
                index === current
                  ? `z-10 ${previous >= 0 ? 'home-hero-slide-enter' : ''}`
                  : index === previous
                    ? ''
                    : 'invisible'
              }`}
            />
          ))}
        </div>
        <div className="home-hero-scrim absolute inset-0" />
      </div>

      <div className="absolute inset-x-4 top-[clamp(15rem,76vw,26rem)] z-20 flex items-end justify-between gap-3 sm:inset-x-6 lg:inset-x-auto lg:top-auto lg:right-12 lg:bottom-10 lg:gap-6">
        <div>
          <p className="text-xs font-semibold text-[#5c8dff] tracking-[0.04em]">
            {t('Script Collection · Studio Drop', 'Script Collection · Toleo la Studio')}
          </p>
          <p
            aria-live={isPlaying ? 'off' : 'polite'}
            aria-atomic="true"
            className="mt-1 font-mono text-xs tabular-nums text-white"
          >
            <span aria-hidden="true">
              {String(current + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
            </span>
            <span className="sr-only">
              {t(
                `Photo ${current + 1} of ${slides.length}: ${slideDesc}`,
                `Picha ${current + 1} kati ya ${slides.length}: ${slideDesc}`
              )}
            </span>
          </p>
        </div>
        <div
          role="group"
          aria-label={t('Background slideshow controls', 'Vidhibiti vya mfululizo wa picha')}
          className="flex shrink-0 divide-x divide-white/25 border border-white/35 bg-[#050506]/90"
        >
          <button
            type="button"
            className={controlClass}
            aria-label={t('Previous photo', 'Picha iliyopita')}
            onClick={() => navigate(-1)}
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            className={controlClass}
            aria-label={
              isPlaying
                ? t('Pause slideshow', 'Sitisha mfululizo wa picha')
                : t('Play slideshow', 'Anza mfululizo wa picha')
            }
            onClick={() => setIsPlaying((playing) => !playing)}
          >
            {isPlaying ? (
              <Pause aria-hidden="true" className="size-4" />
            ) : (
              <Play aria-hidden="true" className="size-4" />
            )}
          </button>
          <button
            type="button"
            className={controlClass}
            aria-label={t('Next photo', 'Picha inayofuata')}
            onClick={() => navigate(1)}
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </>
  );
}
