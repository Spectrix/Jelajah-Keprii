import React, { useEffect, useState } from 'react';
import type { CultureDetailItem } from '../types/culture';
import { pantunList } from '../data/cultureData';

interface CultureModalProps {
  item: CultureDetailItem | null;
  onClose: () => void;
}

export const CultureModal: React.FC<CultureModalProps> = ({ item, onClose }) => {
  const [pantunIndex, setPantunIndex] = useState(0);

  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose]);

  if (!item) return null;

  const currentPantun = pantunList[pantunIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 bg-[#FCFAF2] overflow-y-auto"
    >
      <div className="min-h-screen flex flex-col justify-between">
        <div className="sticky top-0 z-20 bg-[#FCFAF2]/95 backdrop-blur-md border-b border-[#172926]/5">
          <div className="max-w-[1280px] mx-auto px-6 md:px-12 h-[84px] flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="flex flex-col leading-tight text-left group cursor-pointer"
            >
              <span className="text-[23px] sm:text-[25px] font-bold tracking-tight text-[#144538]">
                JELAJAH
              </span>
              <span className="text-[10px] font-semibold tracking-[0.14em] text-[#C7914A] uppercase">
                KEPULAUAN RIAU
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-2 bg-[#144538] hover:bg-[#0E2E26] text-white text-[14px] font-semibold px-6 py-2.5 rounded-full shadow-sm transition-all cursor-pointer active:scale-95"
            >
              <span>←</span>
              <span>Kembali</span>
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="bg-[#144538] text-white">
            <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-[12px] sm:text-[13px] font-bold tracking-[0.08em] text-[#D1C49C] uppercase">
                  {item.kategori}
                </p>
                <h2 className="text-4xl md:text-[54px] font-bold leading-[1.12] tracking-tight text-white">
                  {item.judul}
                </h2>
                <p className="text-[#E0EBDE] text-base md:text-lg leading-relaxed max-w-xl pt-1">
                  {item.ringkasan}
                </p>
              </div>

              <div className="lg:col-span-6 flex justify-start lg:justify-end">
                <img
                  src={item.gambar}
                  alt={item.judul}
                  className="rounded-[28px] w-full max-w-[560px] h-[280px] sm:h-[340px] md:h-[400px] object-cover shadow-lg"
                />
              </div>
            </div>
          </div>

          <div className="bg-[#F5EDDB] py-10 md:py-12">
            <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#FCFAF2] rounded-[20px] p-6 md:p-7 shadow-sm space-y-2">
                <p className="text-[11px] font-bold tracking-[0.06em] text-[#C7914A] uppercase">
                  {item.info1Label}
                </p>
                <p className="text-[15px] md:text-[16px] font-bold text-[#172926] leading-snug">
                  {item.info1Value}
                </p>
              </div>
              <div className="bg-[#FCFAF2] rounded-[20px] p-6 md:p-7 shadow-sm space-y-2">
                <p className="text-[11px] font-bold tracking-[0.06em] text-[#C7914A] uppercase">
                  {item.info2Label}
                </p>
                <p className="text-[15px] md:text-[16px] font-bold text-[#172926] leading-snug">
                  {item.info2Value}
                </p>
              </div>
              <div className="bg-[#FCFAF2] rounded-[20px] p-6 md:p-7 shadow-sm space-y-2">
                <p className="text-[11px] font-bold tracking-[0.06em] text-[#C7914A] uppercase">
                  {item.info3Label}
                </p>
                <p className="text-[15px] md:text-[16px] font-bold text-[#172926] leading-snug">
                  {item.info3Value}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-[#FCFAF2] py-12 md:py-16 flex-1">
            <div className="max-w-[1280px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-6 space-y-10">
                <div className="space-y-2.5">
                  <p className="text-[12px] font-bold tracking-[0.06em] text-[#C7914A] uppercase">
                    SEJARAH
                  </p>
                  <h3 className="text-2xl md:text-[28px] font-bold text-[#172926]">
                    Asal-usul
                  </h3>
                  <p className="text-[15px] md:text-[16px] text-[#637369] leading-[1.7] pt-1">
                    {item.asalUsul}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <p className="text-[12px] font-bold tracking-[0.06em] text-[#C7914A] uppercase">
                    NILAI
                  </p>
                  <h3 className="text-2xl md:text-[28px] font-bold text-[#172926]">
                    Makna bagi masyarakat
                  </h3>
                  <p className="text-[15px] md:text-[16px] text-[#637369] leading-[1.7] pt-1">
                    {item.makna}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="bg-[#E8F0E3] rounded-[24px] p-8 md:p-10">
                  <p className="text-[12px] font-bold tracking-[0.06em] text-[#C7914A] uppercase">
                    CIRI UTAMA
                  </p>
                  <h3 className="text-2xl md:text-[28px] font-bold text-[#172926] mt-1.5 mb-6">
                    Ciri khas
                  </h3>
                  <ul className="space-y-4">
                    {item.ciriKhas.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3.5 text-[15px] md:text-[16px] text-[#3B4D45] leading-relaxed"
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-[#C7914A] mt-2 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  {item.interactivePantun && (
                    <div className="mt-6 pt-5 border-t border-[#144538]/15 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#C7914A]">
                          CONTOH BAIT PANTUN
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPantunIndex((prev) => (prev + 1) % pantunList.length)
                          }
                          className="text-xs font-semibold bg-[#144538] text-white px-3 py-1 rounded-full hover:bg-[#0E2E26] transition-colors cursor-pointer"
                        >
                          Acak Pantun
                        </button>
                      </div>
                      <p className="text-sm font-semibold text-[#172926] whitespace-pre-line leading-relaxed italic">
                        "{currentPantun.bait}"
                      </p>
                      <p className="text-xs text-[#637369]">{currentPantun.makna}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};