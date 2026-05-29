import Header from "@/components/sections/Header";
import HeroImage from "@/components/sections/HeroImage";
import QuoteSection from "@/components/sections/StatsSection";
import FeaturesGrid from "@/components/sections/features-grid";
import MissionSection from "@/components/sections/mission";
import GymFeatures from "@/components/sections/gym-features";
import PromoGrid from "@/components/sections/PromoGrid";
import Classes from "@/components/sections/Classes";
import Rates from "@/components/sections/Rates";
import Footer from "@/components/sections/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trewe Fit | Home",
  description: "Welcome to Trewe Fit Gym & Yoga Studio - Premier fitness center in Balussery, Kozhikode, Kerala. 4.9★ rating (45 reviews). State-of-the-art equipment, expert trainers, yoga classes, and personalized fitness programs. Open until 11 pm daily!",
  keywords: "gym Balussery, fitness center Kozhikode, yoga studio Kerala, personal training, group classes, strength training, cardio equipment, Trewe Fit",
  openGraph: {
    title: "Trewe Fit | Gym & Yoga Studio",
    description: "Transform your fitness journey at Trewe Fit. 4.9⭐ rated gym in Balussery. Professional trainers, modern facilities, yoga classes, flexible membership plans.",
    url: "https://trewefitgym.com",
  }
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-grow pt-[60px] sm:pt-[70px] md:pt-[80px]">
        <HeroImage />
        <QuoteSection />
        <FeaturesGrid />
        <MissionSection />
        <GymFeatures />
        <PromoGrid />
        {/* <Classes /> */}
        {/* <Rates /> */}
      </main>
      <Footer />
    </div>
  );
}
