import Wrapper from "@/components/wrapper";
import Image from "next/image";
import Link from "next/link";
import Marquee from "react-fast-marquee";

const clients = [
  {
    name: "AMMAN Mineral",
    logo: "/testimonial/amman.png",
    url: "https://www.amman.co.id/",
  },
  {
    name: "Vale Indonesia",
    logo: "/testimonial/vale.png",
    url: "https://vale.com/in/indonesia",
  },
  {
    name: "Sumbawa Timur Mining",
    logo: "/testimonial/STM.png",
    url: "https://sumbawatimurmining.com/id/home-id/",
  },
  {
    name: "BRIN",
    logo: "/testimonial/BRIN.png",
    url: "https://brin.go.id/",
  },
];

export default function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-24 text-white">
      <div className="absolute inset-0" />

      <Wrapper>
        <div className="relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Trusted By Industry Leaders
            </p>

            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              Our <span className="text-cyan-400">Clients</span>
            </h2>

            <p className="mt-6 text-lg md:text-2xl text-slate-300 leading-relaxed">
              We proudly collaborate with leading mining, research, and
              industrial organizations to deliver innovative geoscience and
              smart mining solutions.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 py-10 backdrop-blur-sm shadow-xl">
            <Marquee speed={50} gradient={false} pauseOnHover>
              <div className="flex gap-8 md:gap-12 px-4">
                {[...clients, ...clients].map((client, idx) => (
                  <Link
                    key={idx}
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-w-45 items-center justify-center rounded-2xl border border-slate-800 bg-slate-950/70 p-6 transition duration-500 hover:border-cyan-400/40 hover:bg-slate-900"
                  >
                    <Image
                      src={client.logo}
                      alt={client.name}
                      width={120}
                      height={80}
                      className="h-auto max-h-16 w-auto object-contain grayscale transition duration-500 group-hover:grayscale-0 group-hover:scale-105"
                    />
                  </Link>
                ))}
              </div>
            </Marquee>
          </div>
        </div>
      </Wrapper>
    </section>
  );
}
