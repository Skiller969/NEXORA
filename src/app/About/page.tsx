import NavBar from "../components/NavBar";
import Footer from "../components/Footer";

export default function About() {
  return (
    <main className="bg-[#F7F3EB] min-h-screen text-[#9C7A54] items-center ">
      <NavBar />
      <div className="text-center text-[#2A2826]  mt-36 flex flex-col rounded-3xl w-full gap-3 mx-auto px-8 py-12">
        <p className="">Welcome to NEXORA</p>
        <p className="text-4xl text-[#9C7A54]  font-bold font-serif">
          Modern design that actually feels like home.
        </p>
        <p>
          We build simple, reliable things with a warm, human touch—creating a
          space that feels easy, comfortable, and genuinely yours.
        </p>
      </div>
      <div className="flex flex-col gap-3 text-center px-12">
        <p className="text-[#9C7A54] text-2xl ml-2 font-semibold">Our Story:</p>
        <p className="text-[#2A2826]">
          Most websites today feel loud, rushed, and weirdly cold. You click
          around, get hit with a dozen distractions, and leave feeling more
          tired than when you arrived. We started NEXORA because we wanted to
          build the exact opposite. To us, good design should feel like walking
          into a quiet, well-lit room after a long day. Everything we put out is
          meant to slow down the noise, make sense right away, and help you feel
          comfortable from the very first click.
        </p>
      </div>

      <div className="flex flex-col gap-2 text-center mt-6 px-12">
        <p className="text-[#9C7A54] text-2xl ml-2 font-semibold">
          What We Believe In
        </p>

        <ul className="text-[#2A2826] ml-4  list-disc flex flex-col gap-2">
          <li>
            Warmth Over Hype: Good design shouldn’t feel intimidating or stiff.
            We skip the corporate talk and focus on cozy, approachable spaces
            paired with clean, modern functionality.
          </li>
          <li>
            Intentional Craft: We obsess over the small details that make
            everyday routines feel better—layouts that make sense, smooth
            interactions, and thoughtful touches that never get in your face.
          </li>
          <li>
            Built Around People: Smart tools should quietly help you out, not
            overwhelm you. Everything here is built by real people who genuinely
            care about making things easy for you.
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-2 text-center mt-6 px-12">
        <p className="text-[#9C7A54] text-2xl ml-2 font-semibold">
          Our Mission
        </p>
        <p className="text-[#2A2826]">
          We’re here to bring a little more calm and comfort back to the
          internet. Instead of chasing flashy trends or making things more
          complicated than they need to be, we focus on building a space that
          feels honest, intuitive, and genuinely welcoming—somewhere you
          actually enjoy spending time.
        </p>
      </div>
    </main>
  );
}
