import Header from "@/components/sections/Header";
import Classes from "@/components/sections/Classes";
import Footer from "@/components/sections/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trewe Fit | Services",
  description: "Explore our fitness services at Trewe Fit Gym & Yoga Studio. Personal training, group classes, strength training, cardio workouts, yoga classes, and specialized fitness programs. Expert trainers in Balussery.",
  keywords: "gym classes Balussery, personal training Kozhikode, group fitness, strength training, cardio classes, yoga Kerala, fitness programs",
  openGraph: {
    title: "Fitness Services & Classes | Trewe Fit Gym & Yoga Studio",
    description: "Professional fitness services and diverse class offerings at Trewe Fit. Expert trainers, modern equipment.",
    url: "https://trewefitgym.com/services",
  }
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-grow pt-[60px] sm:pt-[70px] md:pt-[20px]">
        <Classes />
      </main>
      <Footer />
    </div>
  );
}
