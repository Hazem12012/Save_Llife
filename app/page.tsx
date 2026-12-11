import { BlogSection } from "@/components/BlogSection";
import { CoursesSection } from "@/components/CoursesSection";
import { EmergencyCourseSection } from "@/components/EmergencyCourseSection";
import { FaqSection } from "@/components/FaqSection";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { InstructorTestimonialsSection } from "@/components/InstructorTestimonialsSection";
import { Navbar } from "@/components/Navbar";
import { StatsSection } from "@/components/StatsSection";
import { WhatsAppCommunitySection } from "@/components/WhatsAppCommunitySection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="top" className="flex-1">
        <HeroSection />
        <EmergencyCourseSection />
        <StatsSection />
        <BlogSection />
        <WhatsAppCommunitySection />
        <CoursesSection />
        <InstructorTestimonialsSection />
        <FaqSection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </>
  );
}
