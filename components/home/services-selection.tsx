import Link from "next/link";
import {
  ArrowRight,
  MonitorSmartphone,
  ShoppingBag,
  Smartphone,
  Search,
  LifeBuoy,
  ServerCog,
  Shield,
} from "lucide-react";
import BadgeHighlight from "../ui/badge-highlight";

function SectionHeading() {
  return (
    <div className="grid md:grid-cols-12 gap-8 items-start">
      <div className="md:col-span-7">
        <BadgeHighlight showDot>Our Services</BadgeHighlight>

        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white">
          Expert IT Services Designed
        </h2>
        <p className="mt-2 text-4xl italic text-neutral-300">
          To Elevate Your Business
        </p>
      </div>
      <div className="md:col-span-5 text-neutral-300">
        <p className="leading-relaxed">
          We craft impactful experiences for your customers, transforming their
          journey and ensuring every interaction is a memorable one.
        </p>
        <Link
          href="#all-services"
          className="inline-flex mt-6 items-center gap-2 rounded-full border border-neutral-800 bg-white px-4 py-2 text-sm text-black hover:bg-neutral-800 transition"
        >
          View All Service
        </Link>
      </div>
    </div>
  );
}

function ServiceCard({ title, subtitle, description, href = "#", Icon }) {
  return (
    <div className="group relative overflow-hidden border border-neutral-800 bg-neutral-950/60 px-6 py-8 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)] transition hover:border-neutral-700 hover:bg-neutral-900/60">
      <Icon className="h-10 w-10 mb-20 text-neutral-200" />
      <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white">
        {subtitle}
      </h2>
      <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-relaxed text-neutral-300">
        {description}
      </p>

      <Link
        href={href}
        className="mt-10 inline-flex items-center gap-2 text-sm text-neutral-200 hover:text-white"
        aria-label={`Learn more about ${title}`}
      >
        Learn More{" "}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
      </Link>

      {/* soft corner glow */}
      <div className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full bg-white/5 blur-2xl" />
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="relative isolate w-full bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <SectionHeading />

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            Icon={MonitorSmartphone}
            subtitle="Custom Website"
            title="Design"
            description="We create unique, user-centric designs that capture your brand's essence and provide an exceptional user experience on any device."
          />
          <ServiceCard
            Icon={ShoppingBag}
            subtitle="E-Commerce"
            title="Development"
            description="Launch a powerful online store that's secure, easy to manage, and optimized to convert browsers into buyers, helping your business grow."
          />
          <ServiceCard
            Icon={Smartphone}
            subtitle="Responsive Web"
            title="Development"
            description="We build websites that look and function perfectly across all devices, from desktops to tablets and mobile phones, ensuring"
          />
          <ServiceCard
            Icon={Search}
            subtitle="Search Engine"
            title="Optimization"
            description="We streamline your operations, reduce costs, and enhance productivity by analyzing and improving your IT infrastructure and business."
          />
          <ServiceCard
            Icon={LifeBuoy}
            subtitle="Website Maintenance &"
            title="Support"
            description="Our comprehensive HelpDesk 360 Solutions offer 24/7 technical support to ensure your IT operations run smoothly and efficiently."
          />
          <ServiceCard
            Icon={Shield}
            subtitle="Web Hosting &"
            title="Security"
            description="We design, build, and deploy custom software applications, from mobile apps to enterprise systems, tailored to your specific needs."
          />
        </div>
      </div>

      {/* subtle top divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
    </section>
  );
}
