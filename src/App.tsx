import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CultureCard } from './components/CultureCard';
import { HeritageCard } from './components/HeritageCard';
import { CultureModal } from './components/CultureModal';
import { DeveloperSection } from './components/DeveloperSection';
import {
  ragamBudayaList,
  warisanPilihanList,
  pantunList,
  developerMembers,
  detailCatalog,
} from './data/cultureData';
import type { CultureDetailItem } from './types/culture';
import './App.css';

const GITHUB_URL = 'https://github.com/Spectrix/Jelajah-Keprii';

export function App() {
  const [selectedCulture, setSelectedCulture] = useState<CultureDetailItem | null>(
    null
  );
  const [pantunIndex, setPantunIndex] = useState<number>(0);

  const handleSelectById = (id: string) => {
    const detail = detailCatalog[id];
    if (detail) {
      setSelectedCulture(detail);
    }
  };

  const handleRandomPantun = () => {
    if (pantunList.length <= 1) return;
    let nextIndex = Math.floor(Math.random() * pantunList.length);
    if (nextIndex === pantunIndex) {
      nextIndex = (pantunIndex + 1) % pantunList.length;
    }
    setPantunIndex(nextIndex);
  };

  const activePantun = pantunList[pantunIndex] ?? {
    bait: 'Pulau Penyengat tempat bersejarah,\nMasjid kuning berdiri megah.\nAdat Melayu dijunjung ramah,\nHidup rukun penuh berkah.',
    makna: 'Pantun penyambutan dan kebanggaan atas warisan Pulau Penyengat.',
  };

  return (
    <div className="min-h-screen bg-[#FCFAF2] text-[#172926] selection:bg-[#144538] selection:text-[#FCFAF2]">
      <Navbar
        brandTitle="JELAJAH"
        brandSubtitle="KEPULAUAN RIAU"
        contactHref="#tim-developer"
      />

      <main>
        <HeroSection onSelectDance={handleSelectById} />

        <section
          id="ragam-budaya"
          className="mx-auto max-w-[1440px] px-6 py-20 sm:px-12 lg:px-[84px] lg:py-24"
        >
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C7914A]">
                Ragam Budaya
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#172926] sm:text-4xl">
                Jelajahi Budaya Kepulauan Riau
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#637369]">
              Klik kartu untuk membaca cerita tradisi, filosofi, serta detail
              budaya pesisir dan pulau di Kepulauan Riau.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ragamBudayaList.map((item) => (
              <CultureCard
                key={item.id}
                item={item}
                onSelect={handleSelectById}
              />
            ))}
          </div>
        </section>

        <section
          id="cerita-tradisi"
          className="border-y border-[#E5DBC5] bg-[#F5EDDB]/70 py-16"
        >
          <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C7914A]">
              Pantun &amp; Cerita Tradisi
            </p>
            <h2 className="mt-2 text-2xl font-bold text-[#172926] sm:text-3xl">
              Untaian Kata Melayu Kepri
            </h2>

            <div className="mt-8 rounded-2xl border border-[#E5DBC5] bg-[#FCFAF2] p-6 shadow-sm sm:p-8">
              <p className="whitespace-pre-line text-base font-medium leading-relaxed text-[#172926] sm:text-lg">
                {activePantun.bait}
              </p>
              {activePantun.makna && (
                <p className="mt-4 border-t border-dashed border-[#E5DBC5] pt-4 text-sm italic text-[#637369]">
                  {activePantun.makna}
                </p>
              )}
              <button
                type="button"
                onClick={handleRandomPantun}
                className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#144538] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0E2E26]"
              >
                Acak Pantun Lain
              </button>
            </div>
          </div>
        </section>

        <section
          id="warisan-pilihan"
          className="mx-auto max-w-[1440px] px-6 py-20 sm:px-12 lg:px-[84px] lg:py-24"
        >
          <div className="mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#C7914A]">
              Jejak Sejarah
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#172926] sm:text-4xl">
              Warisan Pilihan
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {warisanPilihanList.map((heritage) => (
              <HeritageCard
                key={heritage.id}
                item={heritage}
                onSelect={handleSelectById}
              />
            ))}
          </div>
        </section>

        <DeveloperSection
          members={developerMembers}
          githubUrl={GITHUB_URL}
        />
      </main>

      <footer className="relative overflow-hidden bg-[#143D31] py-8 text-center text-sm text-[#E0EBDE]">
        <img
          src="img/navbar.jpeg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6">
          Jelajah Kepulauan Riau — Warisan Budaya &amp; Tradisi Melayu.
        </div>
      </footer>

      <CultureModal
        item={selectedCulture}
        onClose={() => setSelectedCulture(null)}
      />
    </div>
  );
}

export default App;