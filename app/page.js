import CarDisplay from "@/components/CarDisplay/cardisplay";
import Csection from "@/components/Csection/csection";
import Hero from "@/components/Hero/hero";
import Service from "@/components/Services/service";
import SEOContent from "@/components/SEOContent/SEOContent";
import ChauffeurService from "@/components/ChauffeurService/ChauffeurService";
import PremiumMembership from "@/components/PremiumMembership/PremiumMembership";
import FaqSection from "@/components/SEOContent/FaqSection";



export const dynamic = 'force-dynamic';


export default function Home() {
  return (
    <>
      <Hero />
      <CarDisplay />
      <Service />
      <Csection />
      <SEOContent />
      <ChauffeurService />
      <PremiumMembership />
      <FaqSection />
    </>
  );
}
