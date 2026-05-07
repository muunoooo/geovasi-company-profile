import ServiceCard from "@/components/UI/card";

import Wrapper from "@/components/wrapper";
import { services } from "@/data/services";

export default function ServicesPage() {
  return (
    <section className="relative min-h-screen bg-slate-950 text-white py-24 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/svg/waveAboutUs1.svg')] bg-cover bg-center opacity-10" />

      <Wrapper>
        <div className="relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-cyan-400 font-semibold uppercase tracking-widest mb-4">
              Our Services
            </p>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Smart Solutions for Modern Operational Excellence
            </h1>
            <p className="text-slate-300 text-lg leading-relaxed">
              We deliver technology-driven services designed to optimize
              workflows, improve decision-making, and empower businesses through
              precision and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {services.map((service) => (
              <ServiceCard key={service.slug} {...service} />
            ))}
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
