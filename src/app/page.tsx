"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sun,
} from "lucide-react";

type Language = "pt" | "en";
type Theme = "light" | "dark";

const resume = {
  pt: {
    nav: ["Sobre", "Experiência", "Projetos", "Habilidades"],
    role: "Desenvolvedor Front-End",
    stack: "React · TypeScript",
    stackLabel: "stack principal",
    integrationLabel: "integrações em tempo real",
    summary:
      "Desenvolvedor front-end com experiência em sistemas corporativos, migração de módulos de ERP legado e interfaces com grande volume de dados. Trabalho principalmente com React e TypeScript.",
    location: "Rolândia, PR · Disponível para remoto",
    about: "Sobre",
    aboutText:
      "Atuo na modernização de um ERP corporativo, levando processos do Delphi para aplicações web e unificando sistemas internos. Minha experiência inclui interfaces de alta complexidade, integrações com APIs REST e WebSockets, controle de acesso e otimização de performance.",
    currentRole: "Desenvolvedor Front-End Júnior",
    currentCompany: "Command Perfect · ERP corporativo B2B",
    experienceLength: "Desde maio de 2025 · 1 ano e 7 meses",
    contact: "Contato",
    contactText: "Para oportunidades, projetos ou conversa profissional:",
    experience: "Experiência profissional",
    experienceIntro:
      "Desenvolvimento e evolução de aplicações web para um ERP corporativo B2B.",
    current: "Cargo atual",
    highlights: "Atividades e resultados",
    activityLabel: "Atividade",
    resultLabel: "Resultado",
    currentItems: [
      {
        title: "Migração de legado",
        activity: "Tradução de regras de negócio e módulos do ERP desktop (Delphi) para React e TypeScript.",
        result: "Fluxos do ERP disponíveis na web, com comportamento consistente e interface responsiva.",
      },
      {
        title: "Unificação de sistemas",
        activity: "Consolidação do CRM e do Portal, antes separados, em uma única aplicação web.",
        result: "Navegação reunida em um endereço, com interface simplificada e Mega Menu.",
      },
      {
        title: "Ação Comercial",
        activity: "Desenvolvimento do CRUD completo de orçamentos e migração dos fluxos operacionais do legado.",
      },
      {
        title: "Atualização da aplicação",
        activity: "Implementação de Service Workers para identificar novas builds no servidor XAMPP e notificar o usuário.",
        result: "A pessoa pode limpar o cache e forçar o recarregamento da versão atual pelo próprio sistema.",
      },
      {
        title: "Permissões e RBAC",
        activity: "Integração com o backend para controlar visualização, criação, edição e exclusão por sistema e programa.",
        result: "Permissões sincronizadas periodicamente por meio de um Singleton.",
      },
      {
        title: "Kanban com alto volume de dados",
        activity: "Virtualização de uma lista com mais de 5.000 cards.",
        metric: "85%",
        result: "Redução no tempo de renderização inicial, de 2s para 300ms.",
      },
      {
        title: "Integrações em tempo real",
        activity: "Desenvolvimento de fluxos com WebSockets para dashboards de supervisão e atendimento integrado ao WhatsApp.",
        result: "Atualizações de baixa latência nos painéis e no atendimento.",
      },
      {
        title: "Renderização de componentes",
        activity: "Análise com Profiler e aplicação de memoização em componentes críticos.",
        metric: "40%",
        result: "Menos re-renders nos componentes analisados.",
      },
      {
        title: "Arquitetura em camadas",
        activity: "Organização do front-end com Models, DAOs e Controllers; criação de componentes reutilizáveis.",
        result: "Separação entre endpoints REST, contratos tipados, consultas e interface.",
      },
      {
        title: "Ambiente e ferramentas",
        activity: "Validação de APIs com Postman, inspeção via IBExpert e configuração local com XAMPP, incluindo redirecionamento de serviços, bancos e portas; versionamento no SourceTree e documentação no Obsidian.",
      },
      {
        title: "Automação e autenticação",
        activity: "Criação de recorrências com rrule e estruturação de fluxos de autenticação com JWT e tratamento seguro de payloads Base64.",
      },
      {
        title: "Onboarding técnico",
        activity: "Treinamento de um desenvolvedor trainee na arquitetura em camadas e acompanhamento de um CRUD.",
      },
      {
        title: "Rotina de equipe",
        activity: "Uso de agente Codex com base de conhecimento do ERP no Obsidian e participação em reuniões diárias.",
      },
    ],
    trainee: "Desenvolvedor Front-End Trainee",
    traineeDate: "Maio de 2025 — Maio de 2026",
    traineeItems: [
      {
        title: "Fundamentos de front-end e ERP",
        activity: "Aprendizado de JavaScript, TypeScript, React, regras de negócio e arquitetura do sistema.",
      },
      {
        title: "Módulo de Gantt",
        activity: "Refatoração do gerenciamento de estado e da renderização dinâmica.",
        metric: "90%",
        result: "Menos inconsistências visuais após a refatoração.",
      },
      {
        title: "Manutenção da aplicação",
        activity: "Correção de bugs, ajustes de interface e organização do código existente.",
      },
    ],
    projects: "Projeto em produção",
    projectTitle: "Salão Vivian e Paulo",
    projectText:
      "Site institucional desenvolvido e publicado para um negócio local, com foco em presença digital, apresentação de serviços e experiência responsiva.",
    visitProject: "Visitar site",
    skills: "Conhecimentos técnicos",
    skillGroups: [
      {
        title: "Linguagens e frameworks",
        items: "React · TypeScript · JavaScript (ES6+) · HTML5 · CSS3",
      },
      {
        title: "Estado, arquitetura e performance",
        items:
          "Zustand · Context API · Hooks · React Router v6 · useMemo · useCallback · react-window · react-virtualized · Service Workers · vite-plugin-pwa · RBAC · Singleton · Models, DAOs e Controllers · Componentes reutilizáveis",
      },
      {
        title: "Interface e visualização de dados",
        items:
          "Styled Components · Bootstrap · React-Bootstrap · Design responsivo · Tabulator (react-tabulator) · ApexCharts (react-apexcharts) · @hello-pangea/dnd · react-beautiful-dnd · react-big-calendar · react-calendar-timeline",
      },
      {
        title: "APIs, comunicação e ferramentas",
        items:
          "Axios · REST APIs · WebSockets · Git · SourceTree · Vite · VS Code · Prettier · Browser DevTools (Network, Profiler) · RRule · JWT · Payload Base64 · Postman · IBExpert · XAMPP · Codex · Obsidian",
      },
    ],
    education: "Formação",
    degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
    school: "UNINTER · Centro Universitário Internacional",
    educationDate: "2022 — 2025",
    languages: "Idiomas",
    portuguese: "Português · Nativo",
    english: "Inglês · Intermediário",
    englishDetail: "Boa leitura técnica e comunicação escrita; conversação e escuta em desenvolvimento.",
    footer: "Paulo Ricardo de Oliveira",
    switchLanguage: "Switch to English",
    switchThemeLight: "Ativar tema claro",
    switchThemeDark: "Ativar tema escuro",
  },
  en: {
    nav: ["About", "Experience", "Projects", "Skills"],
    role: "Front-End Developer",
    stack: "React · TypeScript",
    stackLabel: "main stack",
    integrationLabel: "real-time integrations",
    summary:
      "Front-end developer experienced in enterprise systems, legacy ERP module migrations, and data-heavy interfaces. I work primarily with React and TypeScript.",
    location: "Rolândia, Brazil · Open to remote work",
    about: "About",
    aboutText:
      "I help modernize an enterprise ERP by bringing Delphi workflows to the web and unifying internal systems. My experience includes complex interfaces, REST API and WebSocket integrations, access control, and performance optimization.",
    currentRole: "Junior Front-End Developer",
    currentCompany: "Command Perfect · B2B enterprise ERP",
    experienceLength: "Since May 2025 · 1 year 7 months",
    contact: "Contact",
    contactText: "For opportunities, projects, or a professional conversation:",
    experience: "Work experience",
    experienceIntro:
      "Development and ongoing improvement of web applications for a B2B enterprise ERP.",
    current: "Current role",
    highlights: "Responsibilities and results",
    activityLabel: "Activity",
    resultLabel: "Outcome",
    currentItems: [
      {
        title: "Legacy migration",
        activity: "Translated business rules and desktop ERP modules (Delphi) into React and TypeScript.",
        result: "ERP workflows are available on the web with consistent behavior and responsive interfaces.",
      },
      {
        title: "System unification",
        activity: "Combined the previously separate CRM and Portal systems into one web application.",
        result: "One destination with simplified screens and Mega Menu navigation.",
      },
      {
        title: "Sales Action module",
        activity: "Built the complete quotation CRUD and migrated operational workflows from the legacy system.",
      },
      {
        title: "Application updates",
        activity: "Implemented Service Workers to detect new builds on the XAMPP server and notify users.",
        result: "Users can clear the cache and force the latest version to reload from within the application.",
      },
      {
        title: "Access control and RBAC",
        activity: "Integrated with the backend to control view, create, edit, and delete access by system and program.",
        result: "Permissions are synchronized periodically through a Singleton.",
      },
      {
        title: "High-volume Kanban",
        activity: "Virtualized a list containing more than 5,000 cards.",
        metric: "85%",
        result: "Faster initial rendering, from 2s to 300ms.",
      },
      {
        title: "Real-time integrations",
        activity: "Built WebSocket flows for supervision dashboards and WhatsApp-integrated customer support.",
        result: "Low-latency updates across dashboards and customer support.",
      },
      {
        title: "Component rendering",
        activity: "Used Profiler analysis and memoization in critical components.",
        metric: "40%",
        result: "Fewer re-renders in the components analyzed.",
      },
      {
        title: "Layered architecture",
        activity: "Organized the front end with Models, DAOs, and Controllers, and built reusable components.",
        result: "Separated REST endpoints, typed contracts, queries, and UI.",
      },
      {
        title: "Environment and tools",
        activity: "Validated APIs with Postman, inspected data with IBExpert, configured local XAMPP including service, database, and port redirects, and used SourceTree and Obsidian for versioning and documentation.",
      },
      {
        title: "Automation and authentication",
        activity: "Built recurring events with rrule and authentication flows with JWT and secure Base64 payload handling.",
      },
      {
        title: "Technical onboarding",
        activity: "Trained a trainee in the layered architecture and guided a complete CRUD implementation.",
      },
      {
        title: "Team workflow",
        activity: "Used a Codex agent with ERP knowledge in Obsidian and took part in daily team meetings.",
      },
    ],
    trainee: "Front-End Developer Trainee",
    traineeDate: "May 2025 — May 2026",
    traineeItems: [
      {
        title: "Front-end and ERP foundations",
        activity: "Learned JavaScript, TypeScript, React, business rules, and system architecture.",
      },
      {
        title: "Gantt module",
        activity: "Refactored state management and dynamic rendering.",
        metric: "90%",
        result: "Fewer visual inconsistencies after the refactor.",
      },
      {
        title: "Application maintenance",
        activity: "Fixed bugs, adjusted interfaces, and organized existing code.",
      },
    ],
    projects: "Project in production",
    projectTitle: "Salão Vivian e Paulo",
    projectText:
      "Designed and launched a business website for a local salon, focused on digital presence, service discovery, and a responsive experience.",
    visitProject: "Visit website",
    skills: "Technical skills",
    skillGroups: [
      {
        title: "Languages and frameworks",
        items: "React · TypeScript · JavaScript (ES6+) · HTML5 · CSS3",
      },
      {
        title: "State, architecture, and performance",
        items:
          "Zustand · Context API · Hooks · React Router v6 · useMemo · useCallback · react-window · react-virtualized · Service Workers · vite-plugin-pwa · RBAC · Singleton · Models, DAOs, and Controllers · Reusable components",
      },
      {
        title: "Interface and data visualization",
        items:
          "Styled Components · Bootstrap · React-Bootstrap · Responsive design · Tabulator (react-tabulator) · ApexCharts (react-apexcharts) · @hello-pangea/dnd · react-beautiful-dnd · react-big-calendar · react-calendar-timeline",
      },
      {
        title: "APIs, communication, and tools",
        items:
          "Axios · REST APIs · WebSockets · Git · SourceTree · Vite · VS Code · Prettier · Browser DevTools (Network, Profiler) · RRule · JWT · Base64 payloads · Postman · IBExpert · XAMPP · Codex · Obsidian",
      },
    ],
    education: "Education",
    degree: "Associate Degree in Systems Analysis and Development",
    school: "UNINTER · International University Center",
    educationDate: "2022 — 2025",
    languages: "Languages",
    portuguese: "Portuguese · Native",
    english: "English · Intermediate",
    englishDetail: "Strong technical reading and written communication; speaking and listening in progress.",
    footer: "Paulo Ricardo de Oliveira",
    switchLanguage: "Mudar para português",
    switchThemeLight: "Switch to light theme",
    switchThemeDark: "Switch to dark theme",
  },
} as const;

const sectionIds = ["about", "experience", "projects", "skills"];

export default function Home() {
  const [language, setLanguage] = useState<Language>("pt");
  const [theme, setTheme] = useState<Theme>("dark");
  const [accent, setAccent] = useState<"blue" | "green" | "violet">("blue");
  const [activeSection, setActiveSection] = useState("about");
  const [ready, setReady] = useState(false);
  const t = resume[language];

  useEffect(() => {
    const savedLanguage = localStorage.getItem("portfolio-language");
    const savedTheme = localStorage.getItem("portfolio-theme");
    const savedAccent = localStorage.getItem("portfolio-accent");

    if (savedLanguage === "pt" || savedLanguage === "en") {
      setLanguage(savedLanguage);
    }
    if (savedTheme === "light" || savedTheme === "dark") {
      setTheme(savedTheme);
    }
    if (savedAccent === "blue" || savedAccent === "green" || savedAccent === "violet") {
      setAccent(savedAccent);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateScrollState = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
        document.documentElement.style.setProperty("--scroll-progress", String(progress));

        let current = "about";
        for (const id of sectionIds) {
          const section = document.getElementById(id);
          if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.38) {
            current = id;
          }
        }
        setActiveSection(current);
      });
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.accent = accent;

    if (ready) {
      localStorage.setItem("portfolio-language", language);
      localStorage.setItem("portfolio-theme", theme);
      localStorage.setItem("portfolio-accent", accent);
    }
  }, [language, theme, accent, ready]);

  return (
    <div className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Paulo Oliveira">
          <span className="wordmark-avatar">
            <Image
              src="/images/eu.jpeg"
              alt=""
              fill
              sizes="38px"
              priority
            />
          </span>
          <span className="wordmark-copy">
            <strong>Paulo Oliveira</strong>
            <small>{t.role}</small>
          </span>
        </a>

        <nav className="main-nav" aria-label="Navegação principal">
          {t.nav.map((item, index) => (
            <a
              key={item}
              href={`#${sectionIds[index]}`}
              aria-current={activeSection === sectionIds[index] ? "location" : undefined}
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="accent-picker" role="group" aria-label="Cor de destaque">
            {(["blue", "green", "violet"] as const).map((color) => (
              <button
                key={color}
                className={`accent-swatch accent-swatch-${color}`}
                type="button"
                aria-label={color}
                aria-pressed={accent === color}
                onClick={() => setAccent(color)}
              />
            ))}
          </div>
          <button
            className="utility-button language-button"
            type="button"
            onClick={() => {
              const nextLanguage = language === "pt" ? "en" : "pt";
              setLanguage(nextLanguage);
            }}
            aria-label={t.switchLanguage}
          >
            <Languages size={16} />
            <span>{language.toUpperCase()}</span>
          </button>
          <button
            className="utility-button theme-button"
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? t.switchThemeLight : t.switchThemeDark}
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </header>

      <main id="home">
        <section className="intro section-wrap">
          <div className="intro-copy">
            <p className="overline">{t.stack}</p>
            <h1>{t.role}</h1>
            <p className="intro-name">Paulo Ricardo de Oliveira</p>
            <p className="intro-summary">{t.summary}</p>
            <p className="intro-location">
              <MapPin size={15} />
              {t.location}
            </p>
          </div>

          <div
            className="intro-visual"
            aria-label={language === "pt" ? "Ilustração de código" : "Code illustration"}
          >
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="editor-card">
              <div className="editor-bar">
                <span />
                <span />
                <span />
                <i>paulo-oliveira.tsx</i>
              </div>
              <div className="editor-code">
                <p><b>01</b><span><em>const</em> developer = &#123;</span></p>
                <p><b>02</b><span>&nbsp; stack: [<strong>&quot;React&quot;</strong>,</span></p>
                <p><b>03</b><span>&nbsp;&nbsp;&nbsp;&nbsp; <strong>&quot;TypeScript&quot;</strong>],</span></p>
                <p><b>04</b><span>&nbsp; area: <strong>&quot;ERP web&quot;</strong>,</span></p>
                <p><b>05</b><span>&nbsp; location: <strong>&quot;Brazil&quot;</strong></span></p>
                <p><b>06</b><span>&#125;;</span></p>
              </div>
              <div className="editor-status"><span /> React · TypeScript</div>
            </div>
            <div className="visual-note note-one">
              <Code2 size={15} aria-hidden="true" />
              <span>
                {t.stack}
                <small>{t.stackLabel}</small>
              </span>
            </div>
            <div className="visual-note note-two">
              <BriefcaseBusiness size={15} aria-hidden="true" />
              <span>
                REST · WebSockets
                <small>{t.integrationLabel}</small>
              </span>
            </div>
          </div>
        </section>

        <section className="section-wrap about-section reveal" id="about">
          <div className="section-heading">
            <h2>{t.about}</h2>
          </div>

          <div className="about-layout">
            <figure className="about-portrait">
              <Image
                src="/images/eu.jpeg"
                alt="Paulo Ricardo de Oliveira"
                fill
                sizes="(max-width: 650px) 240px, 280px"
                className="about-portrait-image"
              />
            </figure>

            <div className="about-content">
              <p>{t.aboutText}</p>
              <div className="contact-block" id="contact">
                <h3>{t.contact}</h3>
                <p>{t.contactText}</p>
                <div className="contact-links">
                  <a href="mailto:pauloricardo10082003@gmail.com">
                    <Mail size={16} />
                    <span>pauloricardo10082003@gmail.com</span>
                    <ArrowUpRight size={14} />
                  </a>
                  <a href="tel:+5543988714724">
                    <Phone size={16} />
                    <span>(43) 9 8871-4724</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/paulo-oliveira-5a1913172/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin size={16} />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="experience-section reveal" id="experience">
          <div className="section-wrap">
            <div className="section-heading">
              <h2>{t.experience}</h2>
            </div>
            <p className="section-intro">{t.experienceIntro}</p>

            <article className="job-entry">
              <div className="job-heading">
                <div>
                  <p className="job-company">{t.currentCompany}</p>
                  <h3>{t.currentRole}</h3>
                </div>
                <span className="job-period">
                  {language === "pt" ? "Maio de 2026 — atual" : "May 2026 — present"}
                </span>
              </div>

              <h4 className="list-heading">{t.highlights}</h4>
              <div className="experience-grid">
                {t.currentItems.map((item) => {
                  const result = "result" in item ? item.result : undefined;
                  const metric = "metric" in item ? item.metric : undefined;

                  return (
                    <article className="experience-card" key={item.title}>
                      <h4>{item.title}</h4>
                      <div className="work-detail">
                        <span>{t.activityLabel}</span>
                        <p>{item.activity}</p>
                      </div>
                      {result && (
                        <div className="work-detail work-result">
                          <span>{t.resultLabel}</span>
                          <div className="work-result-copy">
                            {metric && <strong>{metric}</strong>}
                            <p>{result}</p>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </article>

            <article className="job-entry trainee-entry">
              <div className="job-heading">
                <div>
                  <p className="job-company">Command Perfect</p>
                  <h3>{t.trainee}</h3>
                </div>
                <span className="job-period">{t.traineeDate}</span>
              </div>
              <div className="experience-grid trainee-grid">
                {t.traineeItems.map((item) => {
                  const result = "result" in item ? item.result : undefined;
                  const metric = "metric" in item ? item.metric : undefined;

                  return (
                    <article className="experience-card" key={item.title}>
                      <h4>{item.title}</h4>
                      <div className="work-detail">
                        <span>{t.activityLabel}</span>
                        <p>{item.activity}</p>
                      </div>
                      {result && (
                        <div className="work-detail work-result">
                          <span>{t.resultLabel}</span>
                          <div className="work-result-copy">
                            {metric && <strong>{metric}</strong>}
                            <p>{result}</p>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </article>
          </div>
        </section>

        <section className="section-wrap projects-section reveal" id="projects">
          <div className="section-heading">
            <h2>{t.projects}</h2>
          </div>
          <a
            className="project-entry"
            href="https://salaovivianepaulo.com"
            target="_blank"
            rel="noreferrer"
          >
            <div className="project-image">
              <Image
                src="/images/salaovivianepaulo.png"
                alt="Página inicial do site Salão Vivian e Paulo"
                fill
                sizes="(max-width: 650px) 100vw, 600px"
              />
            </div>
            <div className="project-copy">
              <p className="overline">{t.projects}</p>
              <h3>{t.projectTitle}</h3>
              <p>{t.projectText}</p>
              <span className="project-link">
                {t.visitProject} <ExternalLink size={15} />
              </span>
            </div>
          </a>
        </section>

        <section className="skills-section reveal" id="skills">
          <div className="section-wrap">
            <div className="section-heading">
              <h2>{t.skills}</h2>
            </div>
            <div className="skills-list">
              {t.skillGroups.map((group, index) => (
                <article
                  className={`skill-card${index === 0 ? " skill-card-primary" : ""}`}
                  key={group.title}
                >
                  <h3>{group.title}</h3>
                  <div className="skill-tags">
                    {group.items.split(" · ").map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap education-section reveal">
          <div className="section-heading">
            <h2>{t.education}</h2>
          </div>
          <div className="education-row">
            <GraduationCap size={20} />
            <div>
              <h3>{t.degree}</h3>
              <p>{t.school}</p>
            </div>
            <span className="education-period">{t.educationDate}</span>
          </div>
          <div className="language-row">
            <h3>{t.languages}</h3>
            <p>{t.portuguese}</p>
            <div>
              <p>{t.english}</p>
              <small>{t.englishDetail}</small>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="section-wrap footer-inner">
          <span>© {new Date().getFullYear()} {t.footer}</span>
          <div className="footer-links">
            <a href="mailto:pauloricardo10082003@gmail.com" aria-label="E-mail">
              <Mail size={17} />
            </a>
            <a href="https://github.com/paulordo" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={17} />
            </a>
            <a href="https://www.linkedin.com/in/paulo-oliveira-5a1913172/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
