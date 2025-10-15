import {
  BarChart3,
  Building2,
  Crown,
  FileX,
  Globe,
  Hammer,
  type LucideIcon,
} from "lucide-react";
import { ibmPlex } from "@/app/layout";

const services: Array<{
  icon: LucideIcon;
  title: string;
  desc: string;
}> = [
  {
    icon: FileX,
    title: "Emas hilang surat",
    desc: "Tetap bisa dijual tanpa surat dengan proses aman dan pemeriksaan kadar.",
  },
  {
    icon: Globe,
    title: "Emas luar negeri",
    desc: "Menerima emas luar negeri dengan pengecekan keaslian.",
  },
  {
    icon: Crown,
    title: "Emas kuno",
    desc: "Beli emas kuno dengan taksiran adil berdasarkan kadar dan nilai koleksi.",
  },
  {
    icon: Hammer,
    title: "Emas rusak, patah, hancur",
    desc: "Terima emas rusak semua kondisi, cukup uji kadar dan verifikasi identitas.",
  },
  {
    icon: BarChart3,
    title: "Emas batangan",
    desc: "Jual beli emas batangan berbagai merek dengan harga kompetitif dan transparan.",
  },
  {
    icon: Building2,
    title: "Jual beli & buyback Antam",
    desc: "Transaksi cepat jual beli dan buyback Antam dengan harga pasar terkini.",
  },
];

export const Service = () => {
  return (
    <section id={`service`} aria-labelledby="layanan-title" className="mt-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id={`layanan-title`}
            className="text-2xl md:text-3xl font-semibold text-balance"
          >
            <span className={`text-accent ${ibmPlex.className}`}>
              {process.env.NEXT_PUBLIC_SITE_NAME}{" "}
            </span>
            menerima semua Layanan berikut
          </h2>
          <p className="text-muted-foreground mt-2">
            Solusi lengkap untuk kebutuhan emas dan perhiasan Anda. Semua
            transaksi melalui verifikasi demi keamanan dan kenyamanan bersama.
          </p>
        </div>

        <ul
          aria-label="Daftar layanan JRGold"
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s, i) => (
            <li key={i.toString()} className="list-none">
              <div className="group h-full border border-accent p-6 transition hover:shadow-md">
                <div className="flex items-start gap-4">
                  <div className="flex h-14 w-14 flex-none items-center justify-center bg-gray-50 ring-1 ring-accent">
                    <s.icon className="h-8 w-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold leading-6">
                      {s.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
