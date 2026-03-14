export const TerminalWindow = () => (
  <div className="w-full max-w-2xl rounded-xl overflow-hidden border border-white/10 bg-black/60 backdrop-blur-3xl shadow-2xl font-mono text-[13px]">
    <div className="flex items-center px-4 py-3 bg-white/5 border-b border-white/5">
      <div className="flex gap-1.5">
        <div className="w-3 h-3 rounded-full bg-slate-700" />
        <div className="w-3 h-3 rounded-full bg-slate-700" />
        <div className="w-3 h-3 rounded-full bg-slate-700" />
      </div>
      <span className="mx-auto text-slate-500 text-[10px] uppercase tracking-widest">
        system-status.log
      </span>
    </div>
    <div className="p-6 space-y-2">
      <div className="flex gap-2 text-emerald-500">
        <span>[OK]</span>
        <span className="text-slate-300">
          Spring Boot Microservices: 12 Nodes Online
        </span>
      </div>
      <div className="flex gap-2 text-blue-500">
        <span>[INFO]</span>
        <span className="text-slate-300">
          Angular Frontends: SSR Hydration Optimized
        </span>
      </div>
      <div className="flex gap-2 text-purple-500">
        <span>[INFO]</span>
        <span className="text-slate-300">
          MySQL Cluster: Read/Write Splitting Enabled
        </span>
      </div>
      <div className="mt-4 pt-4 border-t border-white/5 text-slate-500 italic">
        "8 years of converting complex requirements into scalable reality."
      </div>
    </div>
  </div>
);
