import { useEffect, useState } from "react";

export function useIsMobile(breakpoint: number = 768) {
  const [isMobile, setIsMobile] = useState<boolean>(
    window.innerWidth < breakpoint
  );

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < breakpoint);

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [breakpoint]);

  return isMobile;
}

export function useSectionNavigation() {
  const [activeSection, setActiveSection] = useState(0);
  const sectionCount = 4;

  const goToSection = (index: number) => {
    if (index < 0 || index >= sectionCount) return;

    setActiveSection(index);
    const element = document.getElementById(`section-${index}`);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  // 스크롤 감지로 activeSection 자동 업데이트
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const currentSection = Math.round(scrollY / viewportHeight);

      if (
        currentSection !== activeSection &&
        currentSection >= 0 &&
        currentSection < sectionCount
      ) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeSection, sectionCount]);

  return { activeSection, setActiveSection, goToSection, sectionCount };
}
