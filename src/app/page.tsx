import { AchievementsSection } from "@/components/home/AchievementsSection";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeContactSection } from "@/components/home/HomeContactSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { IntroSection } from "@/components/home/IntroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServicesGridSection } from "@/components/home/ServicesGridSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { PublicShell } from "@/components/layout/PublicShell";
import {
  getPublishedProjects,
  getPublishedServices,
  getPublishedTestimonials,
  getSiteSettings,
} from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [services, projects, testimonials, settings] = await Promise.all([
    getPublishedServices(),
    getPublishedProjects(),
    getPublishedTestimonials(),
    getSiteSettings(),
  ]);

  return (
    <PublicShell>
      <HeroSection />
      <IntroSection />
      <AchievementsSection />
      <FeaturedProjectsSection projects={projects} />
      <ServicesGridSection services={services} />
      <WhyChooseUsSection />
      <IndustriesSection />
      <ProcessSection />
      {testimonials.length > 0 && (
        <TestimonialsSection testimonials={testimonials} />
      )}
      <HomeContactSection services={services} settings={settings} />
    </PublicShell>
  );
}
