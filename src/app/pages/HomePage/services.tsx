import Wrapper from "@/components/wrapper";
import Link from "next/link";

const featuredServices = [
  "ERT Survey",
  "GPR Survey",
  "Aerial Mapping (sUAV/Drone)",
  "Web & Mobile Applications (Dashboard)",
  "Tracking Process",
  "Telemetry",
];

export default function Services() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
      <Wrapper>
        <div className="relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Our Expertise
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              What does <span className="text-cyan-400">Geovasi</span> do?
            </h2>

            <p className="mt-6 text-lg md:text-2xl text-slate-300 leading-relaxed">
              Delivering advanced geoscience, smart mining, and digital
              operational solutions to help businesses optimize performance,
              safety, and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {featuredServices.map((service, idx) => (
              <div
                key={idx}
                className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-8 text-center shadow-lg backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-slate-900"
              >
                <h3 className="text-xl font-semibold text-cyan-300 leading-snug">
                  {service}
                </h3>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/our-services"
              className="inline-flex rounded-2xl bg-cyan-500 px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-cyan-400"
            >
              Explore All Services
            </Link>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
