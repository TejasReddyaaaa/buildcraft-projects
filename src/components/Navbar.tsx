import { CalendarCheck } from 'lucide-react';

interface NavbarProps {
  onBookSlotClick: () => void;
}

export function Navbar({ onBookSlotClick }: NavbarProps) {
  return (
    <header className="md:sticky md:top-0 z-40 bg-[#05070B]/92 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          BuildCraft
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-400"
        >
          <a
            href="#domains"
            className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Domains
          </a>
          <a
            href="#projects"
            className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Best Project
          </a>
          <a
            href="#pricing"
            className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Pricing
          </a>
          <a
            href="#book-slot"
            className="hover:text-white hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Book Slot
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onBookSlotClick}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-sm font-semibold text-[#05070B] bg-emerald-400 hover:bg-emerald-300 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book Your Slot</span>
          </button>
        </div>
      </div>
    </header>
  );
}
