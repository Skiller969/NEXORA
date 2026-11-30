import { services } from "../data/services";
import Link from "next/link";
import Footer from "./Footer";
export default function HomePageServices() {
  return (
    <section
      id="services"
      className="w-full bg-[#F7F3EB] px-6 py-24 text-[#2A2826] md:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <p className="w-fit border-b border-[#9C7A54] pb-1 text-xs font-semibold tracking-widest text-[#9C7A54] uppercase">
          What We Do
        </p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl">
          Design Services
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {services.slice(0, 4).map((service) => (
            <div
              key={service.number}
              className="group rounded-2xl border border-[#2A2826]/15 bg-[#C8BBAE]/20 p-8 transition "
            >
              <span className="font-serif text-sm font-semibold text-[#9C7A54]">
                {service.number}
              </span>
              <h3 className="mt-3 font-serif text-2xl text-[#2A2826]">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#2A2826]/75">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 text-center">
        <Link
          href="/service"
          className="inline-block rounded-xl bg-[#2A2826] px-6 py-3 font-serif text-sm font-medium text-[#F7F3EB] transition-opacity hover:opacity-90"
        >
          View more...
        </Link>
      </div>
    </section>
  );
}
