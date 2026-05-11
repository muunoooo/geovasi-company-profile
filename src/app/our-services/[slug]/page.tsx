import Image from "next/image";
import { notFound } from "next/navigation";
import Wrapper from "@/components/wrapper";
import { services } from "@/data/services";

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const service = services.find((item) => item.slug === slug);

  if (!service) return notFound();

  return (
    <section className="bg-slate-950 text-white min-h-screen py-12 sm:py-16 lg:py-20">
      <Wrapper>
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center mb-16 lg:mb-20">
            {/* Text */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <p className="text-cyan-400 uppercase tracking-[0.2em] sm:tracking-widest font-semibold mb-3 sm:mb-4 text-xs sm:text-sm">
                Our Expertise
              </p>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
                {service.title}
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl text-slate-300 mb-4 sm:mb-6">
                {service.tagline}
              </p>

              <p className="text-slate-300 leading-relaxed text-base sm:text-lg px-1 sm:px-0">
                {service.overview}
              </p>
            </div>

            {/* Image */}
            <div className="relative h-[250px] sm:h-[320px] md:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl order-1 lg:order-2">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Input / Output Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 mb-14 sm:mb-16">
            <div className="rounded-2xl sm:rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-cyan-300">
                Technologies & Inputs
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {service.input}
              </p>
            </div>

            <div className="rounded-2xl sm:rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-cyan-300">
                Deliverables & Outputs
              </h2>
              <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
                {service.output}
              </p>
            </div>
          </div>

          {/* Benefits */}
          <div className="rounded-2xl sm:rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8 lg:p-10 mb-14 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 text-center sm:text-left">
              Key Benefits
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-slate-800 p-4 sm:p-5 text-slate-200 text-sm sm:text-base"
                >
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center px-2">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Ready to optimize your operations?
            </h3>

            <p className="text-slate-300 mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
              Partner with Geovasi to unlock smarter systems, better visibility,
              and measurable business outcomes.
            </p>

            <a
              href="/contact"
              className="inline-flex rounded-xl bg-cyan-500 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold hover:bg-cyan-400 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
