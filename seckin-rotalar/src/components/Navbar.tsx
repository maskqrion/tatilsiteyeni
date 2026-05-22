import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-black/5 dark:border-white/10 bg-surface-light/70 dark:bg-background-dark/70 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="font-playfair text-2xl font-bold text-primary dark:text-secondary">
          Seçkin Rotalar
        </Link>

        <div className="hidden md:flex items-center space-x-8 font-inter text-sm font-medium tracking-wide uppercase">
          <Link href="/" className="hover:text-primary dark:hover:text-secondary transition-colors">
            Ana Sayfa
          </Link>
          <Link href="/kesfet" className="hover:text-primary dark:hover:text-secondary transition-colors">
            Keşfet
          </Link>
          <Link href="/rotalar" className="hover:text-primary dark:hover:text-secondary transition-colors">
            Rotalar
          </Link>
        </div>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}
