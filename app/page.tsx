import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MotionRoot from "@/components/MotionRoot";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Wellness from "@/components/sections/Wellness";
import Stay from "@/components/sections/Stay";
import Facilities from "@/components/sections/Facilities";
import Packages from "@/components/sections/Packages";
import Dining from "@/components/sections/Dining";
import Gallery from "@/components/sections/Gallery";
import Reviews from "@/components/sections/Reviews";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Wellness />
        <Stay />
        <Facilities />
        <Packages />
        <Dining />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <MotionRoot />
    </>
  );
}
