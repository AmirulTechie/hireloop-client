import Banner from "@/components/home/Banner";
import CTASection from "@/components/home/CTA";
import FeaturesSection from "@/components/home/FeatureJob";
import PricingSection from "@/components/home/PricingSection";
import JobDiscovery from "@/components/home/SmartJob";

export default function Home() {
  return (
    <div>
      <Banner></Banner>
      <JobDiscovery></JobDiscovery>
      <FeaturesSection></FeaturesSection>
      <PricingSection></PricingSection>
      <CTASection></CTASection>
    </div>
  );
}
