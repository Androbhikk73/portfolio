import React from "react";

interface CardProps {
  icon: React.ReactElement<{ size?: number }>;
  title: string;
  desc: string;
  skills: string[];
}

export const SkillCard = ({ icon, title, desc, skills }: CardProps) => (
  <div className="group relative rounded-2xl p-8 bg-slate-900/40 border border-white/5 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/10">
    <div className="mb-6 text-blue-500 group-hover:scale-110 transition-transform duration-500">
      {React.cloneElement(icon, { size: 32 })}
    </div>
    <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
      {title}
    </h3>
    <p className="text-slate-400 text-sm leading-relaxed mb-6">{desc}</p>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-2 py-1 text-[10px] font-mono bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/20"
        >
          {skill}
        </span>
      ))}
    </div>
  </div>
);
