import Wrapper from "@/components/wrapper";
import { Mail, MapPin, Phone, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950/20" />

      <Wrapper>
        <div className="relative z-10">
          {/* HERO */}
          <div className="max-w-4xl mx-auto text-center mb-20">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
              Get In Touch
            </p>

            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Contact <span className="text-cyan-400">Geovasi</span>
            </h1>

            <p className="mt-6 text-lg md:text-2xl text-slate-300 leading-relaxed">
              Partner with us for smarter mining, advanced geoscience solutions,
              and innovative operational technologies tailored to your business.
            </p>
          </div>

          {/* CONTACT GRID */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* LEFT SIDE */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-10 shadow-2xl backdrop-blur-sm">
              <h2 className="text-3xl font-bold text-cyan-300 mb-8">
                Contact Information
              </h2>

              <div className="space-y-8">
                <div className="flex items-start gap-5">
                  <div className="rounded-2xl bg-cyan-500/10 p-4 border border-cyan-400/20">
                    <Mail className="h-6 w-6 text-cyan-400" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Email</h3>
                    <p className="text-slate-300">info@geovasi.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="rounded-2xl bg-cyan-500/10 p-4 border border-cyan-400/20">
                    <Phone className="h-6 w-6 text-cyan-400" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Phone</h3>
                    <p className="text-slate-300">+62 xxx xxxx xxxx</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="rounded-2xl bg-cyan-500/10 p-4 border border-cyan-400/20">
                    <MapPin className="h-6 w-6 text-cyan-400" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">Location</h3>
                    <p className="text-slate-300">Indonesia</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="rounded-2xl bg-cyan-500/10 p-4 border border-cyan-400/20">
                    <Clock className="h-6 w-6 text-cyan-400" />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-2">
                      Working Hours
                    </h3>
                    <p className="text-slate-300">
                      Monday - Friday, 08:00 AM - 05:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE FORM */}
            <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-10 shadow-2xl backdrop-blur-sm">
              <h2 className="text-3xl font-bold text-cyan-300 mb-8">
                Send Us a Message
              </h2>

              <form className="space-y-6">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Project inquiry"
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell us about your project or inquiry..."
                    className="w-full rounded-2xl border border-slate-700 bg-slate-950/70 px-5 py-4 text-white outline-none transition focus:border-cyan-400"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-2xl bg-cyan-500 px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-cyan-400"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </Wrapper>
    </main>
  );
}
