import Header from "@/components/sections/Header";
import ContactUs from "@/components/sections/ContactUs";
import Footer from "@/components/sections/Footer";
import type { Metadata } from "next";

const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE || "";

export const metadata: Metadata = {
    title: "Trewe Fit | Contact Us",
    description: `Get in touch with Trewe Fit Gym & Yoga Studio. Visit us at Nanaminda 14 - Valavu, Balussery, Kozhikode, Kerala 673613. Call ${contactPhone} or WhatsApp for memberships and fitness inquiries. Open 6am-11pm!`,
    keywords: "contact Trewe Fit, gym location Kozhikode, fitness studio Balussery, gym address, yoga studio contact",
    openGraph: {
        title: "Contact Trewe Fit Gym & Yoga Studio | Balussery",
        description: `Visit Trewe Fit at Nanaminda 14, Balussery, Kozhikode. Call ${contactPhone}. We're here to help with your fitness journey. 4.9 stars (45 reviews).`,
        url: "https://trewefitgym.com/contact",
    }
};

export default function ContactPage() {
    return (
        <div className="flex min-h-screen flex-col bg-white">
            <Header />
            <main className="flex-grow pt-[60px] sm:pt-[70px] md:pt-[20px]">
                <ContactUs />
            </main>
            <Footer />
        </div>
    );
}
