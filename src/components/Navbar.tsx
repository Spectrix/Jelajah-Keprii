import React, { useEffect, useState } from 'react';

interface NavbarProps {
  brandTitle: string;
  brandSubtitle: string;
  contactHref: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  brandTitle,
  brandSubtitle,
  contactHref,
}) => {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;

      if (currentY <= 92) {
        setHidden(false);
        setScrolled(currentY > 10);
      } else if (delta > 6 && !mobileOpen) {
        setHidden(true);
        setScrolled(false);
      } else if (delta < -6) {
        setHidden(false);
        setScrolled(true);
      }

      lastScrollY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 overflow-hidden bg-[#FCFAF2] border-b border-[#172926]/10 transition-all duration-300 ease-out ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      } ${scrolled ? 'shadow-md' : ''}`}
    >
      <img
        src="img/navbar.jpeg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute inset-0 bg-[#FCFAF2]/85 backdrop-blur-sm pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-[76px] h-[92px] flex items-center justify-between">
        <a href="#" className="flex flex-col leading-tight group">
          <span className="text-[24px] sm:text-[25px] font-bold tracking-tight text-[#144538] group-hover:opacity-90 transition-opacity">
            {brandTitle}
          </span>
          <span className="text-[10px] font-semibold tracking-[0.14em] text-[#C7914A] uppercase">
            {brandSubtitle}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-12 lg:gap-20 text-[14px] font-medium text-[#172926]">
          <a href="#ragam-budaya" className="hover:text-[#C7914A] transition-colors">
            Ragam Budaya
          </a>
          <a href="#warisan-pilihan" className="hover:text-[#C7914A] transition-colors">
            Warisan
          </a>
          <a href="#tim-developer" className="hover:text-[#C7914A] transition-colors">
            Tentang
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contactHref}
            className="inline-flex items-center justify-center gap-2.5 bg-[#144538] hover:bg-[#0E2E26] text-white text-[14px] font-semibold px-6 h-[48px] rounded-[24px] shadow-sm transition-all active:scale-95"
          >
            <span>Contact us</span>
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Buka Menu"
            className="md:hidden w-11 h-11 rounded-full bg-[#F5EDDB] text-[#144538] flex items-center justify-center cursor-pointer"
          >
            ☰
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="relative z-10 md:hidden bg-[#FCFAF2]/95 border-t border-[#172926]/10 px-6 py-4 space-y-3 text-sm font-medium">
          <a href="#ragam-budaya" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-[#C7914A]">
            Ragam Budaya
          </a>
          <a href="#warisan-pilihan" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-[#C7914A]">
            Warisan
          </a>
          <a href="#tim-developer" onClick={() => setMobileOpen(false)} className="block py-1.5 hover:text-[#C7914A]">
            Tentang
          </a>
        </div>
      )}
    </header>
  );
};