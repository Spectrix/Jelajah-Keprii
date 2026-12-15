import React from 'react';
import type { WarisanPilihanItem } from '../types/culture';

interface HeritageCardProps {
  item: WarisanPilihanItem;
  onSelect: (id: string) => void;
}

export const HeritageCard: React.FC<HeritageCardProps> = ({ item, onSelect }) => {
  return (
    <article
      onClick={() => onSelect(item.id)}
      className="bg-[#E8F0E3] rounded-[16px] shadow-[0_4px_10px_rgba(0,0,0,0.08)] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer flex flex-col justify-between group"
    >
      <div>
        <div className="h-[150px] overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-5 space-y-2">
          <p className="text-[11px] font-bold tracking-wider text-[#C7914A] uppercase">
            {item.category}
          </p>
          <h3 className="text-[22px] sm:text-[23px] font-bold text-[#172926]">
            {item.title}
          </h3>
          <p className="text-[13px] text-[#637369] leading-[1.55]">
            {item.description}
          </p>
        </div>
      </div>
      <div className="px-5 pb-5">
        <span className="text-xs font-semibold text-[#144538] group-hover:underline">
          Baca cerita lengkap →
        </span>
      </div>
    </article>
  );
};