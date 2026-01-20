"use client";

import { useState, useMemo } from 'react';
import { personalData, experiences, projects, certifications } from '../data/resume';
import { ExternalLink, Code2, Briefcase, GraduationCap, Sparkles, Filter, ChevronRight, Archive, ArchiveX, FileUser } from 'lucide-react';
import { CatEasterEgg } from '@/components/cateastergg';

const App = () => {
  const [filter, setFilter] = useState('Todos');

  const categories = useMemo(() => ['Todos', ...new Set(projects.map(p => p.category))], []);

  const filteredProjects = useMemo(() =>
    filter === 'Todos' ? projects : projects.filter(p => p.category === filter),
    [filter]
  );

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 overflow-x-hidden">

      {/* HEADER */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              {personalData.name.toUpperCase()}
            </h1>
            <div className="flex items-center gap-2 mt-1 justify-center md:justify-start">
              <FileUser size={16} className="text-black-500" />
              <p className="text-lg font-semibold text-slate-600 leading-none">{personalData.role}</p>
            </div>
          </div>

          <div className="flex gap-3">
            {personalData.contacts.map((contact, i) => (
              <a
                key={i}
                href={contact.href}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-slate-100 text-slate-600 hover:bg-blue-600 hover:text-white rounded-xl transition-all duration-300 hover:-translate-y-1 shadow-sm"
              >
                <contact.icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12 md:py-20">
        <section className="mb-20 max-w-4xl">
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-600 mb-6 flex items-center gap-2">
            <span className="w-8 h-[2px] bg-blue-600"></span>
            Sobre mim
          </h2>
          <p className="text-2xl md:text-2xl font-medium leading-[1.4] text-slate-800 tracking-tight">
            {personalData.pitch}
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          <div className="lg:col-span-7 space-y-12">
            <section>
              <div className="flex items-center gap-4 mb-10">
                <div className="p-3 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-200">
                  <Briefcase size={24} />
                </div>
                <h2 className="text-2xl font-bold tracking-tight">Trajetória Profissional</h2>
              </div>

              <div className="space-y-12">
                {experiences.map((exp, i) => (
                  <div key={i} className="group relative pl-10 border-l-2 border-slate-200 hover:border-blue-500 transition-all duration-500">
                    <div className="absolute w-4 h-4 bg-white border-2 border-slate-300 group-hover:border-blue-500 group-hover:scale-125 rounded-full -left-[9px] top-1 transition-all duration-300" />
                    <header className="flex flex-col mb-4">
                      <span className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">{exp.period}</span>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{exp.role}</h3>
                      <span className="text-slate-500 font-medium">{exp.company}</span>
                    </header>
                    <p className="text-slate-600 mb-6 leading-relaxed text-md">{exp.description}</p>
                    <ul className="grid grid-cols-1 gap-3">
                      {exp.details?.map((detail, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm text-slate-500 group/item">
                          <ChevronRight size={14} className="mt-1 text-blue-400 group-hover/item:text-blue-600 transition-colors" />
                          <span className="group-hover/item:text-slate-700 transition-colors">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-10">
            {/* PROJETOS */}
            <section className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm transition-all duration-500">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Code2 className="text-blue-600" />
                  <h2 className="text-xl font-bold">Projetos</h2>
                </div>
                <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                  <Filter size={12} className="text-slate-400" />
                  <select
                    className="text-[10px] font-bold uppercase tracking-wider bg-transparent outline-none cursor-pointer text-slate-600"
                    onChange={(e) => setFilter(e.target.value)}
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                {filteredProjects.map((project, i) => (
                  <a
                    key={i}
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-5 rounded-2xl bg-slate-50 border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                      <ExternalLink size={14} className="text-slate-400 group-hover:text-blue-600" />
                    </div>
                    <p className="text-xs text-slate-500 mb-4 leading-relaxed line-clamp-2">{project.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map(t => (
                        <span key={t} className="px-2 py-0.5 bg-white border border-slate-200 text-[9px] font-bold rounded-md uppercase text-slate-500 group-hover:text-blue-600 transition-colors">
                          {t}
                        </span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
            </section>

            {/* FORMAÇÃO ACADÊMICA */}
            <section className="relative overflow-hidden bg-blue-600 p-8 rounded-[2.5rem] text-white shadow-xl shadow-blue-200">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                  <GraduationCap className="text-blue-100" />
                  <h2 className="text-xl font-bold uppercase tracking-tight">Formação</h2>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-lg text-white leading-tight">Análise e Desenvolvimento de Sistemas</h3>
                  <p className="text-blue-100 text-sm font-medium">UNINTER</p>
                  <p className="text-blue-200 text-xs mt-2 font-bold bg-blue-700/50 inline-block px-2 py-1 rounded-md">2023 — 2025</p>
                </div>
              </div>
            </section>

            {/* CURSOS E CERTIFICAÇÕES */}
            <section className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-slate-100 rounded-lg text-blue-600">
                  <Sparkles size={20} />
                </div>
                <h2 className="text-xl font-bold text-slate-800">Cursos Complementares</h2>
              </div>

              <div className="space-y-6">
                {certifications.map((cert, i) => (
                  <div key={i} className="group">
                    <h3 className="text-sm font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">
                      {cert.institution} • {cert.year}
                    </p>
                    <div className="flex gap-2 mt-2">
                      {cert.skills.map(skill => (
                        <span key={skill} className="text-[9px] bg-slate-50 text-slate-400 px-2 py-0.5 rounded border border-slate-100 uppercase font-bold">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="text-center py-12 border-t border-slate-100 text-slate-400 text-[10px] font-bold uppercase tracking-[0.4em]">
      <CatEasterEgg />
        Paulo Oliveira &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
};

export default App;