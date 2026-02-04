import { HeroSection } from "@/components/hero-section";
import { ProductListings } from "@/components/product-listings";
import { HowItWorks } from "@/components/how-it-works";
import { WaitlistForm } from "@/components/waitlist-form";
import { SocialProof } from "@/components/social-proof";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProductListings />
      <HowItWorks />
      <WaitlistForm />
      <SocialProof />
    </main>
  );
}
