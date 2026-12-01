import Link from "next/link";
export default function ProjectCTA() {
  return (
    <section className="w-full bg-[#C8BBAE] text-[#F7F3EB] px-4 py-6  mb-6 rounded-2xl">
      <div className="flex flex-col gap-6">
        <p className="text-xs">HAVE A PROJECT IN MIND?</p>
        <p className="text-4xl font-semibold font-serif text-[#F7F3EB]">
          Let&apos;s create something meaningful
        </p>
        <p className="">
          Whether you&apos;re envisioning a new home or reimagining a workspace,
          we&apos;d love to hear about your ideas
        </p>
        <p className="border order-[#F7F3EB] w-fit mx-auto rounded-full px-4 py-2 font-semibold font-serif">
          <Link href="/contact">Start a Conversation ↗</Link>
        </p>
      </div>
    </section>
  );
}
