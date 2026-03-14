if (typeof window !== "undefined") {
  const originalWarn = console.warn;
  console.warn = (...args) => {
    if (args[0]?.includes?.("THREE.Clock")) return;
    originalWarn(...args);
  };
}

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import {
  Github,
  Linkedin,
  Mail,
  Database,
  Cpu,
  Globe,
  Send,
  Stars,
  CheckCircle,
} from "lucide-react";
import { Scene } from "./Scene";
import { TerminalWindow } from "./TerminalWindow";
import { SkillCard } from "./SkillCard";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Logic for Formspree or EmailJS would go here
  };

  return (
    <section
      id="contact"
      className="py-32 px-8 bg-black/40 backdrop-blur-3xl border-t border-white/5 relative overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono text-blue-500 uppercase tracking-[0.5em] mb-4">
            Transmission
          </h2>
          <h3 className="text-4xl font-black text-white italic">
            LET'S CONNECT
          </h3>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center justify-center p-20 bg-white/[0.02] border border-emerald-500/30 rounded-3xl animate-in zoom-in-95 duration-500">
            <CheckCircle className="text-emerald-500 mb-6" size={64} />
            <h4 className="text-2xl font-bold text-white mb-2">
              Message Dispatched
            </h4>
            <p className="text-slate-400">
              Response latency expected within 24 hours.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/[0.02] p-8 md:p-12 rounded-3xl border border-white/10"
          >
            <div className="space-y-4">
              <label className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-1">
                Initiator Name
              </label>
              <input
                type="text"
                placeholder="ex. Satya Nadella"
                required
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-all"
              />

              <label className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-1">
                Return Address
              </label>
              <input
                type="email"
                placeholder="email@company.com"
                required
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500/50 transition-all"
              />
            </div>

            <div className="flex flex-col">
              <label className="block text-[10px] uppercase tracking-widest text-slate-500 font-bold ml-1 mb-4">
                Inquiry Parameters
              </label>
              <textarea
                rows={5}
                placeholder="Describe the architectural challenge or project scope..."
                required
                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-blue-500/50 transition-all flex-grow"
              />
            </div>

            <div className="md:col-span-2 mt-4">
              <button
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-3 group shadow-lg shadow-blue-600/20"
              >
                Send Request
                <Send
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                />
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

// --- Main Portfolio ---
export default function ProfessionalPortfolio() {
  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    id: string,
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      // Calculate offset based on your sticky navbar height (e.g., 80px)
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-200 selection:bg-blue-500/30 overflow-x-hidden antialiased">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="flex justify-between items-center px-8 md:px-24 py-8">
          <div className="text-xl font-bold tracking-[0.2em] text-white">
            KOUSIK KAYAL
          </div>
          <div className="hidden md:flex gap-12 text-[10px] uppercase tracking-[0.3em] font-semibold text-slate-400 items-center">
            <a
              href="#expertise"
              className="hover:text-white transition-colors"
              onClick={(e) => handleScroll(e, "expertise")}
            >
              Expertise
            </a>
            <a
              href="#about"
              className="hover:text-white transition-colors"
              onClick={(e) => handleScroll(e, "work")}
            >
              Architecture
            </a>
            <a
              href="#"
              className="px-5 py-2 border border-blue-500/50 text-blue-400 rounded-full hover:bg-blue-500/10 transition-all"
            >
              Resume
            </a>
          </div>
        </nav>

        {/* Hero */}
        <section className="min-h-[80vh] flex flex-col justify-center px-8 md:px-24 max-w-7xl mx-auto py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Available for Senior Strategic Roles
              </div>
              <h1 className="text-6xl md:text-8xl font-extrabold text-white leading-[0.9] tracking-tighter">
                Full Stack <br />{" "}
                <span className="text-blue-500">Architect.</span>
              </h1>
              <p className="max-w-lg text-lg text-slate-400 leading-relaxed">
                Specializing in **high-concurrency Java backends** and
                **enterprise React/Angular ecosystems**. 8 years of delivering
                robust, modular, and cloud-ready solutions for global scale.
              </p>
              <div className="flex gap-6">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-white">8+</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500">
                    Years Exp.
                  </span>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-white">50+</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500">
                    Deployments
                  </span>
                </div>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <TerminalWindow />
            </div>
          </div>
        </section>

        {/* Technical Expertise */}
        <section id="expertise" className="py-32 px-8 max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-xs font-mono text-blue-500 uppercase tracking-[0.5em]">
              Core Expertise
            </h2>
            <h3 className="text-4xl font-bold text-white tracking-tight">
              Technical Ecosystem
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SkillCard
              icon={<Cpu />}
              title="Backend Systems"
              desc="Engineering resilient microservices with sub-second latency."
              skills={["Java 21", "Spring Boot", "Microservices", "OAuth2"]}
            />
            <SkillCard
              icon={<Globe />}
              title="Frontend Architecture"
              desc="Building complex SPAs with a focus on performance and DX."
              skills={["React 19", "Angular 18+", "TypeScript", "Tailwind"]}
            />
            <SkillCard
              icon={<Database />}
              title="Infrastructure"
              desc="Managing data integrity and scalable cloud deployments."
              skills={["MySQL", "PostgreSQL", "Docker", "AWS/Azure"]}
            />
          </div>
        </section>

        <ContactSection />

        {/* Professional Footer */}
        <footer className="py-20 px-8 border-t border-white/5 bg-black/40 backdrop-blur-3xl">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <p className="text-slate-500 text-xs uppercase tracking-widest mb-2 font-bold">
                Get in Touch
              </p>
              <h4 className="text-2xl font-bold text-white">
                kousikkayal.73@gmail.com
              </h4>
            </div>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 bg-white/5 rounded-lg hover:bg-blue-600/20 transition-all border border-white/5"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 rounded-lg hover:bg-blue-600/20 transition-all border border-white/5"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 rounded-lg hover:bg-blue-600/20 transition-all border border-white/5"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
