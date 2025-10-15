import Image from "next/image";
import { Button } from "@/components/ui/button";

export const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur border-b">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a
          href="#home"
          className="flex items-center gap-2"
          aria-label="Beranda Toko Emas"
        >
          <Image
            src="/logo.jpeg"
            alt="jr gold logo"
            width={90}
            height={90}
            className="rounded-full w-12 h-12 md:w-20 md:h-20"
          />
        </a>

        <div className="hidden md:flex items-center gap-6">
          <a href="#home" className="text-sm hover:text-accent">
            Home
          </a>
          <a href="#profile" className="text-sm hover:text-accent">
            Profil
          </a>
          <a href="#service" className="text-sm hover:text-accent">
            Layanan
          </a>
          <a href="#gallery" className="text-sm hover:text-accent">
            Galeri
          </a>
          <a href="#contact" className="text-sm hover:text-accent">
            Kontak
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a href="#gallery" aria-label="Lihat Koleksi">
            <Button className="cursor-pointer">Lihat Koleksi</Button>
          </a>
        </div>
      </nav>

      <div className="md:hidden border-t">
        <div className="mx-auto max-w-6xl px-4 py-2 flex items-center justify-between text-sm">
          <a href="#profile" className="hover:text-primary">
            Profil
          </a>
          <a href="#service" className="hover:text-primary">
            Layanan
          </a>
          <a href="#gallery" className="hover:text-primary">
            Galeri
          </a>
          <a href="#contact" className="hover:text-primary">
            Kontak
          </a>
        </div>
      </div>
    </header>
  );
};
