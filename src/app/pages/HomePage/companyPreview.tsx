import Wrapper from "@/components/wrapper";
import Image from "next/image";
import Link from "next/link";

export default function ComPreview() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white py-24">
      <Wrapper>
        <div className="relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-20">
            <p className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Who We Are
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
              What Is <span className="text-cyan-400 italic">GEOVASI?</span>
            </h2>

            <Image
              src="/navbar/Logo Kecil.png"
              alt="Geovasi Logo"
              width={160}
              height={160}
              className="mx-auto mb-10 h-auto w-28 md:w-36"
            />

            <p className="text-lg md:text-2xl leading-relaxed text-slate-300 px-4 md:px-0">
              <span className="font-bold text-cyan-300">Geovasi</span> is a
              trusted mining and geoscience consultancy specializing in{" "}
              <span className="text-cyan-200 font-medium">
                hydrology, geology, geophysics, and smart mining innovation
              </span>
              . Built on research-driven expertise, we help businesses develop
              efficient, data-powered mining strategies that create smarter,
              safer, and more sustainable operations.
            </p>

            <div className="mt-10">
              <Link
                href="/about-us"
                className="inline-flex rounded-2xl bg-cyan-500 px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-cyan-400"
              >
                Discover More About Us
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {["/Home/2.jpeg", "/Home/3.jpeg", "/Home/5.jpeg"].map(
              (src, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-3xl border border-slate-800 shadow-2xl"
                >
                  <div className="absolute inset-0 bg-cyan-500/10 opacity-0 transition duration-500 group-hover:opacity-100 z-10" />

                  <Image
                    src={src}
                    alt={`Geovasi service illustration ${idx + 1}`}
                    width={500}
                    height={400}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>
              ),
            )}
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
