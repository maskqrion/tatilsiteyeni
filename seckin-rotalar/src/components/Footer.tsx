import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-playfair font-bold mb-6">Seçkin Rotalar</h2>
        <div className="flex justify-center space-x-8 mb-6 text-gray-400">
          <Link href="#" className="hover:text-white transition-colors">Instagram</Link>
          <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
          <Link href="#" className="hover:text-white transition-colors">Facebook</Link>
        </div>
        <p className="text-sm text-gray-500">© 2026 Seçkin Rotalar. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}