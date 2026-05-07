import Wrapper from "@/components/wrapper";
import Image from "next/image";
import Link from "next/link";

const missions = [
  "Providing precise solutions in geoscience and information technology.",
  "Advancing technology development to support geoscience and information technology.",
  "Ensuring the highest quality of accountable service.",
  "Building a skilled and expert workforce in geoscience and information technology.",
];

export default function AboutPage() {
  return (
    <main className="bg-slate-950 text-white">
      {/* HERO SECTION */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[url('/svg/waveAboutUs1.svg')] bg-cover bg-center opacity-15" />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/20" />

        <Wrapper>
          <div className="relative z-10 flex min-h-screen items-center py-20">
            <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
              <div className="text-center lg:text-left">
                <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
                  About Geovasi
                </p>

                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  PT. <span className="text-cyan-400">GEOVASI</span>
                </h1>

                <h2 className="mt-2 text-2xl md:text-4xl font-semibold text-slate-200">
                  Persada International
                </h2>

                <p className="mt-8 text-lg md:text-2xl leading-relaxed text-slate-300">
                  Officially established in{" "}
                  <span className="text-cyan-300 font-semibold">June 2022</span>
                  , Geovasi was founded to deliver innovative geoscience,
                  mining, and technology-driven solutions through sustainable,
                  research-based development.
                </p>

                <p className="mt-6 text-slate-400">
                  NOMOR AHU-0038094.AH.01.01
                </p>
              </div>

              <div className="relative mx-auto max-w-lg">
                <div className="absolute -inset-4 rounded-3xl bg-cyan-500/20 blur-3xl" />

                <Image
                  src="/Home/Logo Kecil.png"
                  alt="Geovasi Logo"
                  width={500}
                  height={500}
                  priority
                  className="relative h-auto w-full object-contain"
                />
              </div>
            </div>
          </div>
        </Wrapper>
      </section>

      {/* FOUNDER SECTION */}
      <section className="py-24">
        <Wrapper>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Leadership Vision
              </p>

              <h2 className="text-4xl md:text-6xl font-bold">
                Founder <span className="text-cyan-400">Statement</span>
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-14 items-center rounded-3xl border border-slate-800 bg-slate-950/70 p-10 shadow-2xl">
              <div className="relative mx-auto h-80 w-80 overflow-hidden rounded-3xl border-4 border-cyan-400/30">
                <Image
                  src="/Team/Noviarso Wicaksono.jpg"
                  alt="Founder"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="text-center lg:text-left">
                <h3 className="text-3xl font-bold text-cyan-300 mb-3 italic">
                  Noviarso Wicaksono
                </h3>

                <p className="text-xl font-medium text-slate-300 mb-6">
                  Founder
                </p>

                <p className="text-lg md:text-2xl leading-relaxed text-slate-300 italic">
                  “Geovasi comprises a team of highly motivated individuals who
                  drive innovation in geoscience and related technologies. We
                  prioritize governance, safety, and organizational integrity.”
                </p>
              </div>
            </div>
          </div>
        </Wrapper>
      </section>

      {/* VISION MISSION */}
      <section className="py-24">
        <Wrapper>
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-20">
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
                Our Direction
              </p>

              <h2 className="text-4xl md:text-6xl font-bold mb-12">
                Vision & <span className="text-cyan-400">Mission</span>
              </h2>

              <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-10 mb-20">
                <h3 className="text-3xl font-bold text-cyan-300 mb-6">
                  Vision
                </h3>

                <p className="text-xl md:text-3xl text-slate-300 leading-relaxed">
                  To lead in geoscience innovation, research, and sustainable
                  technology development.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
              {missions.map((mission, idx) => (
                <div
                  key={idx}
                  className="rounded-3xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl transition duration-500 hover:-translate-y-2 hover:border-cyan-400/30"
                >
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10 text-2xl font-bold text-cyan-400 border border-cyan-400/20">
                    {idx + 1}
                  </div>

                  <p className="text-slate-300 leading-relaxed text-lg">
                    {mission}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Wrapper>
      </section>

      {/* MEMBERSHIP */}
      <section className="py-24">
        <Wrapper>
          <div className="max-w-5xl mx-auto text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Professional Network
            </p>

            <h2 className="text-4xl md:text-6xl font-bold mb-8">
              Our <span className="text-cyan-400">Associations</span>
            </h2>

            <p className="text-lg md:text-2xl text-slate-300 leading-relaxed mb-16">
              We actively support geoscience advancement through strong
              affiliations with leading professional organizations.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-10">
              <Link
                href="https://www.hagi.or.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-3xl border border-slate-800 bg-slate-950/70 p-8 transition hover:border-cyan-400/30"
              >
                <Image
                  src="/About/Hagi2.png"
                  alt="HAGI Logo"
                  width={180}
                  height={180}
                  className="h-auto w-36 object-contain"
                />
              </Link>

              <Link
                href="https://www.iagi.or.id/new/system/index.php"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-3xl border border-slate-800 bg-slate-950/70 p-8 transition hover:border-cyan-400/30"
              >
                <Image
                  src="/About/IAGI.png"
                  alt="IAGI Logo"
                  width={180}
                  height={180}
                  className="h-auto w-36 object-contain"
                />
              </Link>
            </div>
          </div>
        </Wrapper>
      </section>
    </main>
  );
}
