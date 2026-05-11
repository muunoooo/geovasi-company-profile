import { Oswald } from "next/font/google";
import Wrapper from "@/components/wrapper";
import Image from "next/image";
import Link from "next/link";

const oswald = Oswald({
  weight: "500",
  subsets: ["latin"],
  display: "swap",
});

export default function HomePage() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <Wrapper>
        <div className="relative z-10 flex min-h-screen items-center py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center w-full">
            <div className="text-center lg:text-left order-2 lg:order-1">
              <p className="mb-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] sm:tracking-[0.3em] text-cyan-400">
                Smart Mining Solutions
              </p>

              <div className={oswald.className}>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  PT. <span className="text-cyan-400">GEOVASI</span>
                </h1>
              </div>

              <h2 className="mt-2 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-slate-200">
                Persada International
              </h2>

              <p className="mt-6 sm:mt-8 max-w-2xl mx-auto lg:mx-0 text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-slate-300 px-2 sm:px-0">
                Empowering businesses with{" "}
                <span className="text-cyan-300 font-semibold">
                  intelligent mining strategies
                </span>
                , operational precision, and innovative technologies to
                transform traditional projects into scalable{" "}
                <span className="text-cyan-200 font-semibold">
                  smart mining ecosystems
                </span>
                .
              </p>

              <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link
                  href="/our-services"
                  className="rounded-2xl bg-cyan-500 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-white shadow-lg transition hover:bg-cyan-400 text-center"
                >
                  Explore Our Services
                </Link>

                <Link
                  href="/about-us"
                  className="rounded-2xl border border-slate-700 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300 text-center"
                >
                  Learn More
                </Link>
              </div>

              <div className="mt-10 sm:mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 text-center lg:text-left">
                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-cyan-400">
                    10+
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Industry Solutions
                  </p>
                </div>

                <div>
                  <p className="text-2xl sm:text-3xl font-bold text-cyan-400">
                    100%
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Operational Focus
                  </p>
                </div>

                <div className="col-span-2 sm:col-span-1">
                  <p className="text-2xl sm:text-3xl font-bold text-cyan-400">
                    24/7
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400">
                    Data Visibility
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl order-1 lg:order-2">
              <div className="absolute -inset-3 sm:-inset-4 rounded-3xl bg-cyan-500/20 blur-3xl" />

              <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-800 shadow-2xl">
                <Image
                  src="/Home/hero.jpg"
                  alt="Geovasi Smart Mining"
                  priority
                  width={800}
                  height={800}
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
