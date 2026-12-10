import CoreValuesSection from "@/components/Home/CoreValuesSection";
import FeaturedPets from "@/components/Home/FeaturedPets";
import Hero from "@/components/Home/Hero";
import SuccessStoriesSection from "@/components/Home/SuccessStoriesSection";
import SustenanceProtocolsSection from "@/components/Home/SustenanceProtocolsSection";


export default function Home() {
  return (
    <div>
     <Hero></Hero>
     <FeaturedPets></FeaturedPets>
     <CoreValuesSection ></CoreValuesSection>
     <SustenanceProtocolsSection></SustenanceProtocolsSection>
     <SuccessStoriesSection></SuccessStoriesSection>
     
    </div>
  );
}
