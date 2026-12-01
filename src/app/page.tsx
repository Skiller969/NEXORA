import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import HomePageServices from "./components/HomePageServices";
import Footer from "./components/Footer";
import CTA from "./components/CTA";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Modern Interior Design Studio",
  description:
    "NEXORA creates warm, modern interior spaces that feel like home. Tailored design services including modular interiors, full-home architecture, bespoke furniture, and styling.",
  openGraph: {
    title: "Modern Interior Design Studio",
    description: "Warm, modern interior design that actually feels like home.",
    type: "website",
  },
};

export default function Home() {
  return (
    <main className="relative bg-[#F7F3EB]  ">
      <NavBar />
      <Hero />
      <HomePageServices />
      <CTA />
      <Footer />
    </main>
  );
}
