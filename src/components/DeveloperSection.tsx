import React from 'react';
import type { DeveloperMember } from '../types/culture';

interface DeveloperSectionProps {
  members: DeveloperMember[];
  githubUrl: string;
}

export const DeveloperSection: React.FC<DeveloperSectionProps> = ({
  members,
  githubUrl,
}) => {
  return (
    <section id="tim-developer" className="bg-[#F5EDDB] py-16 lg:py-[76px]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-[84px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-3">
            <p className="text-[12px] sm:text-[13px] font-bold tracking-[0.06em] text-[#C7914A] uppercase">
              DI BALIK JELAJAH KEPRI
            </p>
            <h2 className="text-[32px] sm:text-[38px] font-bold text-[#172926] leading-[1.2]">
              Tim Developer
            </h2>
            <p className="text-[15px] sm:text-[16px] text-[#637369] pb-4">
              Kenali anggota tim di balik pengembangan situs Jelajah Kepri.
            </p>

            <div className="border-t border-[#E5DBC5] divide-y divide-[#E5DBC5]">
              {members.map((member) => (
                <div
                  key={member.number}
                  className="py-4 flex items-center gap-6 group hover:bg-[#FCFAF2]/50 px-2 rounded-lg transition-colors"
                >
                  <span className="text-[13px] font-bold text-[#C7914A] tracking-wider w-6">
                    {member.number}
                  </span>
                  <span className="text-[16px] font-bold text-[#172926] group-hover:text-[#144538] transition-colors">
                    {member.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex justify-start lg:justify-end">
            <div className="relative w-full max-w-[560px] rounded-[24px] bg-[#144538] overflow-hidden p-8 sm:p-11 shadow-xl">
              <img
                src="img/navbar.jpeg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute inset-0 bg-[#144538]/82 pointer-events-none" />

              <div className="relative z-10 space-y-3">
                <p className="text-[12px] font-bold tracking-[0.08em] text-[#DBB878] uppercase">
                  MEDIA SOSIAL
                </p>
                <h3 className="text-[32px] sm:text-[36px] font-bold text-white leading-tight">
                  Find Us
                </h3>
                <p className="text-[15px] text-[#E0EBDE] leading-relaxed max-w-[420px]">
                  Ikuti Jelajah Kepri untuk cerita dan kabar terbaru seputar budaya Kepulauan Riau.
                </p>

                <div className="pt-5 flex items-center gap-3.5">
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Jelajah Kepri"
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#C7914A] text-white hover:text-[#172926] border border-white/25 hover:border-[#C7914A] flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 active:scale-95 shadow-sm"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};