import AboutBanner from "@/components/About/Banner";
import FAQSection from "@/components/About/Faq";
import TeamSection from "@/components/About/Team";
import TestimonialsSection from "@/components/About/Testimonials";
import TrustedExpertsSection from "@/components/About/TrustedExpertsSection";

export default function About() {
  return (
    <div className="max-w-full mx-auto ">
     <AboutBanner />
     <TrustedExpertsSection />
     <TeamSection />
     <TestimonialsSection />
     <FAQSection />
         </div>
  )
}
