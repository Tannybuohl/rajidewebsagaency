import { Navbar, Footer } from "@/components/layout";
import {
  Hero,
  TrustedBy,
  CaseStudies,
  Testimonials,
  Services,
  WhyUs,
  Team,
  Process,
  Pricing,
  FinalCta,
  Contact,
} from "@/components/sections";
import { StickyMobileCTA } from "@/components/ui/StickyMobileCTA";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <TrustedBy />
        <CaseStudies />
        <Testimonials />
        <Services />
        <WhyUs />
        <Team />
        <Process />
        <Pricing />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
