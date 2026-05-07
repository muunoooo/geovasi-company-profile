import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const footerLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about-us" },
  { name: "Our Services", href: "/our-services" },
  { name: "Our Team", href: "/our-team" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-800 bg-slate-950 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/navbar/logo.png"
                alt="Geovasi Logo"
                width={220}
                height={60}
                className="h-auto w-40"
              />
            </Link>

            <p className="max-w-md text-slate-300 leading-relaxed text-base">
              Geovasi delivers innovative mining, geoscience, and smart
              operational solutions that empower businesses through precision,
              safety, and sustainable growth.
            </p>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-semibold text-cyan-400">
              Navigation
            </h3>

            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition hover:text-cyan-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 text-lg font-semibold text-cyan-400">
              Contact
            </h3>

            <div className="space-y-4 text-slate-300 text-sm">
              <p className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-cyan-400" />
                info@geovasi.com
              </p>

              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-cyan-400" />
                +62 xxx xxxx xxxx
              </p>

              <p className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-cyan-400 mt-1" />
                Indonesia
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-slate-800 pt-8">
          <div className="flex gap-4">
            <Link
              href="https://www.instagram.com/geovasi.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-800 p-3 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5ZM12 7.25A4.75 4.75 0 1 1 7.25 12 4.756 4.756 0 0 1 12 7.25Zm5.25-.875a1.125 1.125 0 1 1-1.125 1.125A1.126 1.126 0 0 1 17.25 6.375ZM12 8.75A3.25 3.25 0 1 0 15.25 12 3.254 3.254 0 0 0 12 8.75Z" />
              </svg>
            </Link>

            <Link
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-slate-800 p-3 text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
              >
                <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3A1.97 1.97 0 1 0 5.3 6.94 1.97 1.97 0 0 0 5.25 3ZM20 13.08c0-3.4-1.81-4.98-4.23-4.98a3.66 3.66 0 0 0-3.3 1.82V8.5H9.09c.04.94 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.68.13-.92a2.22 2.22 0 0 1 2.08-1.48c1.47 0 2.06 1.12 2.06 2.77V20H20v-6.92Z" />
              </svg>
            </Link>
          </div>

          <p className="text-sm text-slate-400 text-center">
            © {new Date().getFullYear()} PT{" "}
            <span className="text-cyan-400 font-semibold">GEOVASI</span> Persada
            International. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
