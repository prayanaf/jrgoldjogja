import Image from "next/image";
import { ibmPlex } from "@/app/layout";
import { Button } from "@/components/ui/button";

export const Hero = () => {
  return (
    <section
      id={`home`}
      aria-labelledby="home-title"
      className="relative overflow-hidden bg-secondary"
    >
      <div className="mx-auto flex min-h-[520px] max-w-6xl flex-col md:flex-row">
        <div className="relative flex-1 px-6 py-14 md:px-10 md:py-20">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-24 md:block md:w-40 z-0" />
          <div className="relative z-10 max-w-xl">
            <h1
              id={`home-title`}
              className="mt-3 text-3xl font-bold text-balance md:text-5xl"
            >
              <span className={`text-accent ${ibmPlex.className}`}>
                {process.env.NEXT_PUBLIC_SITE_NAME}{" "}
              </span>
              Jual Beli Emas Harga Terbaik di Yogyakarta
            </h1>

            <p className="mt-4 text-pretty text-muted-foreground">
              {process.env.NEXT_PUBLIC_SITE_NAME} hadir sebagai solusi
              terpercaya untuk jual beli emas batangan, perhiasan, dan emas
              antik dengan proses transparan, cepat, dan harga terbaik di
              Yogyakarta.
            </p>
            <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <Button className="border bg-yellow-400 text-foreground hover:bg-yellow-300 hover:text-background">
                <a href="#profile" aria-label="Pelajari Profil Toko">
                  Hubungi Kami
                </a>
              </Button>
              <Button className="bg-foreground text-background hover:bg-accent">
                <a href="#galeri" aria-label="Lihat Galeri Produk">
                  Lihat Koleksi
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className="relative min-h-[360px] flex-1">
          <Image
            src="/emas-perhiasan-hero.jpg"
            alt="JRGold. Display perhiasan emas di etalase toko"
            fill
            priority
            className="object-cover object-center select-none"
          />

          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-l from-background/10 via-background/0 to-primary/70 md:block md:to-primary/60" />

          <div className="pointer-events-none absolute inset-0">
            <svg
              className="absolute right-16 bottom-16 opacity-90"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z"
                className="fill-accent"
              />
            </svg>
            <div className="absolute bottom-[-3rem] right-[-3rem] h-40 w-40 rounded-full bg-accent/40 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};
