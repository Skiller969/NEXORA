import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { services } from "../data/services";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design Services",
  description: "Explore NEXORA's tailored interior design services — modular interiors, full-home architecture, bespoke furniture, styling & material curation, project management, and color consultation.",
  openGraph: {
    title: "Design Services",
    description: "Tailored interior design services for creating spaces that feel like home.",
    type: "website",
  },
};

export default function Services() {
  return (
    <main className="bg-[#F7F3EB] min-h-screen text-[#9C7A54] items-center ">
      <NavBar />
      <div className="mt-36 text-center">
        <p className="text-4xl text-[#9C7A54]	font-serif font-semibold">
          What We Do
        </p>
        <p className="text-[#2A2826]">
          {" "}
          Tailored design services for creating spaces that feel like home
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 mx-5 mb-6 ">
        {services.map((service) => (
          <div
            key={service.number}
            className="group rounded-2xl border border-[#2A2826]/15 bg-[#C8BBAE]/20 p-8 transition"
          >
            <span className="font-serif text-sm font-semibold text-[#9C7A54]">
              {service.number}
            </span>
            <h3 className="mt-3 font-serif text-2xl text-[#2A2826] text-center">
              {service.title}
            </h3>

            <div className="relative mt-4 h-64 max-w-sm overflow-hidden rounded-xl">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover "
              />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#2A2826]/75">
              {service.description}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center flex flex-col gap-3">
        <p className="text-3xl font-semibold font-serif">
          Ready to shape a space that truly feels like yours?
        </p>
        <p className="text-[#2A2826]">
          Whether you're planning a full-home transformation or refining a
          single room, let's talk through your ideas and timeline
        </p>
        <div className="mt-4 text-center mb-6">
          <Link
            href="/contact"
            className="inline-block rounded-xl bg-[#2A2826] px-6 py-3 font-serif text-sm font-medium text-[#F7F3EB] transition-opacity hover:opacity-90"
          >
            Book a Design Consultation
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}