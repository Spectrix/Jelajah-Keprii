import React from 'react';
import type { RagamBudayaItem } from '../types/culture';

interface CultureCardProps {
  item: RagamBudayaItem;
  onSelect: (id: string) => void;
}

export const CultureCard: React.FC<CultureCardProps> = ({ item, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(item.id)}
      className="bg-white rounded-[18px] shadow-[0_4px_12px_rgba(0,0,0,0.08)] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer flex flex-col justify-between group"
    >
      <div>
        <div className="relative h-[205px] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-5 left-5 bg-[#FCFAF2] text-[#144538] text-[10px] font-bold tracking-wider px-4 py-1.5 rounded-[14px] shadow-sm uppercase">
            {item.badge}
          </span>
        </div>
        <div className="p-6 pb-3 space-y-2">
          <p className="text-[12px] font-semibold tracking-wider text-[#C7914A] uppercase">
            {item.subtitle}
          </p>
          <h3 className="text-[24px] sm:text-[25px] font-bold text-[#172926]">
            {item.title}
          </h3>
          <p className="text-[13px] text-[#637369] leading-[1.6]">
            {item.description}
          </p>
        </div>
      </div>
      <div className="px-6 pb-6 pt-2">
        <span className="inline-flex items-center text-[14px] font-semibold text-[#144538] group-hover:text-[#C7914A] transition-colors">
          {item.ctaText} &nbsp;
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </span>
      </div>
    </article>
  );
};