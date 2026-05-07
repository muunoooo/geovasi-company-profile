import Image from "next/image";
import Link from "next/link";

interface ServiceCardProps {
  title: string;
  slug: string;
  image: string;
  tagline: string;
  shortDescription: string;
  benefits: string[];
}

export default function ServiceCard({
  title,
  slug,
  image,
  tagline,
  shortDescription,
  benefits,
}: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-slate-200/10 bg-white/5 backdrop-blur-sm shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-sm font-medium text-cyan-300 mb-2">{tagline}</p>
          <h3 className="text-2xl font-bold text-white">{title}</h3>
        </div>
      </div>

      <div className="p-6 flex flex-col gap-5">
        <p className="text-slate-300 text-sm leading-relaxed min-h-[72px]">
          {shortDescription}
        </p>

        <div className="flex flex-wrap gap-2">
          {benefits.slice(0, 3).map((benefit, idx) => (
            <span
              key={idx}
              className="rounded-full bg-cyan-500/10 border border-cyan-400/20 px-3 py-1 text-xs text-cyan-200"
            >
              {benefit}
            </span>
          ))}
        </div>

        <Link
          href={`/our-services/${slug}`}
          className="inline-flex items-center justify-center rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
        >
          Explore Service
        </Link>
      </div>
    </div>
  );
}
