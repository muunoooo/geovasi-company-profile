import Wrapper from "@/components/wrapper";

  const values = [
    {
      title: "Best Service",
      description:
        "We deliver technology-driven solutions with a strong commitment to safety, precision, and operational excellence.",
    },
    {
      title: "Embracing Change",
      description:
        "We combine innovation, adaptability, and cost-efficiency to provide high-quality services that evolve with industry demands.",
    },
    {
      title: "Acting with Integrity",
      description:
        "Our proven expertise in geotechnical hydrology and mine impact monitoring ensures transparency, reliability, and sustainable results.",
    },
  ];

  export default function ValuePage() {
    return (
      <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
        <div className="absolute inset-0" />

        <Wrapper>
          <div className="relative z-10">
            <div className="max-w-4xl mx-auto text-center mb-20">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Why Choose Geovasi
              </p>

              <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                Our Value <span className="text-cyan-400">Proposition</span>
              </h2>

              <p className="mt-6 text-lg md:text-2xl text-slate-300 leading-relaxed">
                We combine expertise, innovation, and integrity to help businesses
                build smarter, safer, and more sustainable mining operations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {values.map((value, idx) => (
                <div
                  key={idx}
                  className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-cyan-500/10"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-2xl font-bold text-cyan-400 border border-cyan-400/20">
                    {idx + 1}
                  </div>

                  <h3 className="mb-4 text-2xl font-bold text-cyan-300">
                    {value.title}
                  </h3>

                  <p className="text-slate-300 leading-relaxed text-base md:text-lg">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Wrapper>
      </section>
    );
  }
