import { Footer } from "@/components/footer";
import { Contact } from "@/sections/contact";
import { Gallery } from "@/sections/galery";
import { Hero } from "@/sections/hero";
import { Profile } from "@/sections/profile";
import { Service } from "@/sections/service";

export default function Home() {
  return (
    <>
      <Hero />
      <Profile />
      <Service />
      <Gallery />
      <Contact />
      <Footer />
    </>
  );
}
