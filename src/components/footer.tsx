import Image from "next/image";
import { ibmPlex } from "@/app/layout";

export const Footer = () => {
  return (
    <footer className="border-t bg-background/80 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:justify-between">
          <a
            href="#home"
            className="flex items-center gap-2"
            aria-label="Beranda Toko Emas"
          >
            <Image
              src="/logo.jpeg"
              alt="jr gold logo"
              width={20}
              height={0}
              className="rounded-full w-8 h-8"
            />
            <span className={`text-accent ${ibmPlex.className}`}>
              {process.env.NEXT_PUBLIC_SITE_NAME}
            </span>
          </a>

          <nav
            aria-label="Footer"
            className="flex flex-wrap items-center justify-center gap-4 md:gap-6 text-sm"
          >
            <a href="#home" className="hover:text-accent">
              Home
            </a>
            <a href="#profile" className="hover:text-accent">
              Profil
            </a>
            <a href="#service" className="hover:text-accent">
              Layanan
            </a>
            <a href="#gallery" className="hover:text-accent">
              Galeri
            </a>
            <a href="#contact" className="hover:text-accent">
              Kontak
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t pt-6 text-xs text-muted-foreground md:flex-row">
          <p>
            © 2025 {process.env.NEXT_PUBLIC_SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
