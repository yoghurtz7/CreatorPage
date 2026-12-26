import { creator } from "@/config/creator.config";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Videos from "@/components/Videos";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-full">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-3 focus:left-3 focus:rounded focus:bg-[var(--cp-accent)] focus:px-4 focus:py-2 focus:text-[var(--cp-accent-on)] focus:font-medium"
      >
        Skip to content
      </a>

      <Header handle={creator.handle} />

      <main id="main" className="flex-1">
        <Hero />
        <Videos />
        <About />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
