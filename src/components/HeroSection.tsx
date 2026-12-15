import React, { useRef, useState } from 'react';
import { heroDances } from '../data/cultureData';

interface HeroSectionProps {
  onSelectDance: (danceId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectDance }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const goToSlide = (index: number) => {
    const clamped = (index + heroDances.length) % heroDances.length;
    setActiveSlide(clamped);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: clamped * trackRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    if (!trackRef.current) return;
    const width = trackRef.current.clientWidth;
    if (width > 0) {
      const index = Math.round(trackRef.current.scrollLeft / width);
      if (index !== activeSlide && index >= 0 && index < heroDances.length) {
        setActiveSlide(index);
      }
    }
  };

  const currentDance = heroDances[activeSlide] || heroDances[0];

  return (
    <section className="relative overflow-hidden bg-[#143D31]">
      <img
        src="img/navbar.jpeg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F2F26]/90 via-[#143D31]/80 to-[#0F2F26]/65 pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-[84px] py-14 lg:py-0 lg:h-[690px] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 text-left">
            <p className="text-[13px] sm:text-[14px] font-semibold tracking-[0.08em] text-[#D1C49C] uppercase">
              WARISAN MELAYU • KEPULAUAN RIAU
            </p>
            <h1 className="text-[42px] sm:text-[52px] lg:text-[58px] font-bold text-white leading-[1.12] tracking-tight">
              Budaya terjaga,
              <br />
              cerita berlanjut.
            </h1>
            <p className="text-[16px] sm:text-[19px] text-[#E0EBDE] leading-[1.6] max-w-[580px]">
              Kenali tarian, permainan rakyat, seni, dan adat Melayu yang hidup di tengah masyarakat Kepulauan Riau.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-6 sm:gap-8">
              <a
                href="#ragam-budaya"
                className="inline-flex items-center justify-center bg-[#C7914A] hover:bg-[#d8a158] text-[#172926] text-[15px] sm:text-[16px] font-semibold px-7 h-[54px] rounded-[27px] shadow-lg transition-all active:scale-95"
              >
                Jelajahi budaya &nbsp;→
              </a>
              <a
                href="#warisan-pilihan"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#D1C49C] text-[15px] font-medium transition-colors group"
              >
                <span>Temukan cerita tradisi</span>
                <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-start lg:justify-end">
            <div className="relative w-full max-w-[600px] h-[380px] sm:h-[460px] lg:h-[555px] rounded-[28px] overflow-hidden shadow-2xl border border-white/15 bg-[#0E2E26] select-none">
              <div
                ref={trackRef}
                onScroll={handleScroll}
                className="w-full h-full flex overflow-x-auto snap-x snap-mandatory scroll-smooth"
              >
                {heroDances.map((dance) => (
                  <div
                    key={dance.id}
                    onClick={() => onSelectDance(dance.id)}
                    className="w-full h-full shrink-0 snap-center relative cursor-pointer group"
                  >
                    <img
                      src={dance.image}
                      alt={dance.alt}
                      draggable={false}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/25" />
                  </div>
                ))}
              </div>

              <div className="absolute top-5 left-6 right-6 z-20 flex items-center justify-between pointer-events-none">
                <span className="bg-black/45 backdrop-blur-md text-white/95 text-[11px] font-semibold tracking-wider px-3.5 py-1.5 rounded-full border border-white/15">
                  0{activeSlide + 1} / 0{heroDances.length} • GESER TARI
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 z-20 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectDance(currentDance.id)}
                  className="inline-flex items-center gap-2 bg-[#FCFAF2] hover:bg-white text-[#144538] text-[12px] sm:text-[13px] font-bold tracking-wide px-5 h-[44px] rounded-full shadow-lg transition-all cursor-pointer active:scale-95"
                >
                  <span>{currentDance.badge}</span>
                  <span className="text-[#C7914A]">→</span>
                </button>

                <div className="flex items-center gap-2 bg-black/45 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/15">
                  <div className="flex items-center gap-1.5 pr-1">
                    {heroDances.map((dance, idx) => (
                      <button
                        key={dance.id}
                        type="button"
                        onClick={() => goToSlide(idx)}
                        aria-label={`Slide ${idx + 1}`}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          idx === activeSlide
                            ? 'w-6 bg-[#C7914A]'
                            : 'w-2 bg-white/50 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlide - 1)}
                    aria-label="Sebelumnya"
                    className="w-7 h-7 rounded-full bg-white/15 hover:bg-[#C7914A] text-white hover:text-[#172926] flex items-center justify-center text-xs transition-colors cursor-pointer"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    onClick={() => goToSlide(activeSlide + 1)}
                    aria-label="Berikutnya"
                    className="w-7 h-7 rounded-full bg-white/15 hover:bg-[#C7914A] text-white hover:text-[#172926] flex items-center justify-center text-xs transition-colors cursor-pointer"
                  >
                    ›
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};