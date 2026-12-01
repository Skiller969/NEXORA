import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with NEXORA for interior design services. Visit our studio in Andheri, Mumbai, or contact us by phone or email to start your design journey.",
  openGraph: {
    title: "Contact Us",
    description:
      "Let&apos;s create something warm together. Get in touch with NEXORA interior design studio.",
    type: "website",
  },
};

export default function Contact() {
  return (
    <main className="bg-[#F7F3EB] min-h-screen text-[#9C7A54] items-center ">
      <NavBar />
      <div className="flex flex-col text-center mt-36">
        <div>
          <p className="text-5xl font-semibold font-serif">Get in Touch</p>
          <p className="text-xs text-[#2A2826]">
            Let&apos;s create something warm together
          </p>
        </div>
        <div className="p-6 flex flex-col gap-2">
          <p className="font-semibold">Visit us</p>
          <p className="text-xs text-[#2A2826]">
            {" "}
            <span className="font-semibold font-serif">NEXORA</span> Studio
          </p>
          <p className="text-xs text-[#2A2826]">Andheri, Mumbai</p>
          <p className="font-semibold">Call us</p>
          <p className="text-xs text-[#2A2826]">xxxxx-xxxxx</p>
          <p className="font-semibold">Email us</p>
          <p className="text-xs text-[#2A2826]">hello@nexora.design</p>
        </div>
        <div className="mb-5 flex flex-col items-center">
          <p className="font-semibold font-serif text-[#9C7A54] text-2xl">
            Follow us on
          </p>
          <div className="flex gap-3 mt-2 items-center mx-auto">
            {/* insta */}
            <a
              href="#"
              className="flex h-8 w-8 items-center justify-center rounded-full border"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            {/* Facebook */}
            <a
              href="#"
              className="flex h-8 w-8 items-center justify-center rounded-full border"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            {/* twitter */}
            <a
              href="#"
              className="flex h-8 w-8 items-center justify-center rounded-full border"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
          </div>
          <p className=" font-serif text-[#2A2826] mt-2 text-xs">
            Designed with warmth in mind.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}
