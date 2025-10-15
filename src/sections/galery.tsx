import Image from "next/image";
import { ibmPlex } from "@/app/layout";

const galleries = [
  {
    alt: "JRGald galeri~1",
    img: "/gallery/gallery_jrgold~1.jpg",
  },
  {
    alt: "JRGald galeri~2",
    img: "/gallery/gallery_jrgold~2.jpg",
  },
  {
    alt: "JRGald galeri~3",
    img: "/gallery/gallery_jrgold~3.jpg",
  },
  {
    alt: "JRGald galeri~4",
    img: "/gallery/gallery_jrgold~4.jpg",
  },
  {
    alt: "JRGald galeri~5",
    img: "/gallery/gallery_jrgold~5.jpg",
  },
  {
    alt: "JRGald galeri~6",
    img: "/gallery/gallery_jrgold~6.jpg",
  },
  {
    alt: "JRGald galeri~7",
    img: "/gallery/gallery_jrgold~7.jpg",
  },
  {
    alt: "JRGald galeri~8",
    img: "/gallery/gallery_jrgold~8.jpg",
  },
];

export const Gallery = () => {
  return (
    <section
      id={`gallery`}
      aria-labelledby="galeri-title"
      className="pt-20 mx-8 md:mx-60"
    >
      <div className="mx-auto">
        <h2
          id={`galeri-title`}
          className="text-center text-2xl md:text-3xl font-semibold"
        >
          Galeri{" "}
          <span className={`text-accent ${ibmPlex.className}`}>
            {process.env.NEXT_PUBLIC_SITE_NAME}.
          </span>
        </h2>
        <div className="mt-8 overflow-x-auto flex gap-6 snap-x snap-mandatory scrollbar-hide">
          {galleries.map((g) => (
            <div key={g.alt} className="relative shrink-0 snap-center">
              <Image
                loading="lazy"
                src={g.img}
                alt={g.alt}
                width={208}
                height={288}
                className="rounded-lg h-72 w-52 md:h-[28rem] md:w-80 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
