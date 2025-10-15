import Image from "next/image";
import { ibmPlex } from "@/app/layout";
import { Button } from "@/components/ui/button";

export const Profile = () => {
  return (
    <section
      id={`profile`}
      aria-labelledby="profil-title"
      className="pt-20 px-8 max-w-7xl md:flex md:justify-center md:items-center md:gap-20 mx-auto"
    >
      <div className="relative hidden md:block">
        <Image
          loading="lazy"
          src="/emas-batangan-jrgold-about.jpg"
          alt="Jr Gold tentang kami-emas batangan"
          width={1500}
          height={1500}
          className="w-[1500px] h-auto rounded-lg border"
        />
      </div>

      <div className="text-start space-y-8 mb-auto">
        <h1
          id={`profile-title`}
          className="text-2xl md:text-3xl font-semibold text-balance"
        >
          Tentang{" "}
          <span className={`text-accent ${ibmPlex.className}`}>
            {process.env.NEXT_PUBLIC_SITE_NAME}.
          </span>
        </h1>
        <p className="mt-3 text-muted-foreground">
          {process.env.NEXT_PUBLIC_SITE_NAME} adalah tempat terpercaya untuk
          jual beli emas di Yogyakarta, melayani pelanggan dengan harga terbaik
          dan pelayanan profesional. Kami hadir untuk memudahkan masyarakat
          dalam transaksi emas — baik emas batangan, perhiasan, hingga emas kuno
          — dengan proses cepat, aman, dan transparan. Dengan pengalaman dan
          reputasi yang solid, JR GOLD berkomitmen untuk memberikan
          <b> nilai terbaik bagi setiap gram emas Anda.</b>
        </p>

        <a href="#gallery">
          <Button className="cursor-pointer">Selengkapnya</Button>
        </a>
      </div>
    </section>
  );
};
