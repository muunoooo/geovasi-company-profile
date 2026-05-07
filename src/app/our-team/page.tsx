import Wrapper from "@/components/wrapper";
import Image from "next/image";

const director = {
  name: "Ganjar Satria, M.Sc",
  role: "Director",
  image: "/Team/Ganjar Satria, M.Sc.jpg",
};

const teamMembers = [
  {
    name: "M Rifat Noor, M.Sc",
    role: "Senior Geologist",
    image: "/Team/Rifat.jpg",
  },
  {
    name: "M Razzaaq AG, S.T., M.T.",
    role: "Hydrogeologist",
    image: "/Team/M. Razzaq.jpg",
  },
  {
    name: "Fardy Septiawan, S.Si",
    role: "Geophysicist",
    image: "/Team/Fardy Septiawan.jpg",
  },
  {
    name: "Hilmi EHF, S.Si, M.Geosch",
    role: "Geophysicist",
    image: "/Team/Hilmi .jpg",
  },
  {
    name: "Ridho Nanda P, S.T.",
    role: "Health, Safety, and Environment",
    image: "/Team/Ridho Nanda.jpg",
  },
  {
    name: "Siti Khodijah, A.Ma.",
    role: "Admin",
    image: "/Team/Siti Khodijah.jpg",
  },
];

export default function TeamSection() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 py-24 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/20" />

      <Wrapper>
        <div className="relative z-10">
          <div className="max-w-5xl mx-auto text-center mb-20">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Our Experts
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Meet Our <span className="text-cyan-400">Team</span>
            </h1>

            <div className="mt-10 space-y-6 text-lg md:text-2xl text-slate-300 leading-relaxed">
              <p>
                At <span className="font-semibold text-cyan-300">Geovasi</span>,
                our multidisciplinary team combines geoscience expertise,
                engineering precision, and technology innovation to deliver
                high-impact mining and environmental solutions.
              </p>

              <p>
                From advanced{" "}
                <span className="text-cyan-200 font-medium">
                  Ground Penetrating Radar (GPR)
                </span>
                ,{" "}
                <span className="text-cyan-200 font-medium">
                  Electrical Resistivity Tomography (ERT)
                </span>
                , aerial mapping, and smart systems development, we transform
                complex data into actionable business intelligence.
              </p>

              <p>
                Guided by our commitment to{" "}
                <span className="text-cyan-300 font-semibold">
                  integrity, innovation, and sustainable impact
                </span>
                , our team consistently delivers precision-driven results that
                exceed client expectations.
              </p>
            </div>
          </div>

          <div className="flex justify-center mb-24">
            <div className="group max-w-md rounded-3xl border border-cyan-400/20 bg-slate-900/80 p-10 text-center shadow-2xl backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:border-cyan-400/40">
              <div className="relative mx-auto mb-8 h-40 w-40 overflow-hidden rounded-3xl border-4 border-cyan-400/40">
                <Image
                  src={director.image}
                  alt={director.name}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="mb-3 text-sm uppercase tracking-widest text-cyan-400 font-semibold">
                Executive Leadership
              </p>

              <h2 className="text-3xl font-bold text-cyan-300 mb-2">
                {director.name}
              </h2>

              <p className="text-xl font-medium text-slate-300">
                {director.role}
              </p>
            </div>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-5xl font-bold">
              Our Professional{" "}
              <span className="text-cyan-400">Specialists</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className="group rounded-3xl border border-slate-800 bg-slate-900/70 p-8 text-center shadow-xl backdrop-blur-sm transition duration-500 hover:-translate-y-2 hover:border-cyan-400/30"
              >
                <div className="relative mx-auto mb-6 h-32 w-32 overflow-hidden rounded-3xl border-4 border-cyan-400/20">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <h3 className="text-xl font-bold text-cyan-300 leading-snug mb-3">
                  {member.name}
                </h3>

                <p className="text-slate-300 font-medium leading-relaxed">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Wrapper>
    </main>
  );
}
