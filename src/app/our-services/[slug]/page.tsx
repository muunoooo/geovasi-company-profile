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
    <section className="bg-slate-950 text-white min-h-screen py-20">
      <Wrapper>
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-14 items-center mb-20">
            <div>
              <p className="text-cyan-400 uppercase tracking-widest font-semibold mb-4">
                Our Expertise
              </p>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                {service.title}
              </h1>
              <p className="text-xl text-slate-300 mb-6">{service.tagline}</p>
              <p className="text-slate-300 leading-relaxed text-lg">
                {service.overview}
              </p>
            </div>

            <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={service.image}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-10 mb-16">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
              <h2 className="text-2xl font-bold mb-4 text-cyan-300">
                Technologies & Inputs
              </h2>
              <p className="text-slate-300 leading-relaxed">{service.input}</p>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-8">
              <h2 className="text-2xl font-bold mb-4 text-cyan-300">
                Deliverables & Outputs
              </h2>
              <p className="text-slate-300 leading-relaxed">{service.output}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-10 mb-16">
            <h2 className="text-3xl font-bold mb-8">Key Benefits</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-slate-800 p-4 text-slate-200"
                >
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <h3 className="text-3xl font-bold mb-4">
              Ready to optimize your operations?
            </h3>
            <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
              Partner with Geovasi to unlock smarter systems, better visibility,
              and measurable business outcomes.
            </p>
            <a
              href="/contact"
              className="inline-flex rounded-xl bg-cyan-500 px-8 py-4 font-semibold hover:bg-cyan-400 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
