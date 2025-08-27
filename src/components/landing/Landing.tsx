import { HeroSection } from "./Hero";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { useIsMobile } from "./Hero.hooks";

export const Landing = () => {
  const isMobile = useIsMobile();

  return isMobile ? <LandingMobile /> : <LandingDesktop />;
};

const LandingMobile = () => {
  return (
    <div>
      <Header />
      <main className="overflow-y-auto scrollbar-hide">
        <HeroSection />
        <Footer />
      </main>
    </div>
  );
};

const LandingDesktop = () => {
  return (
    <div>
      <Header />
      <main className="h-screen overflow-y-auto snap-y snap-mandatory scrollbar-hide">
        <HeroSection />
        <Footer />
      </main>
    </div>
  );
};
