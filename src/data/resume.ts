import { Github, Linkedin, Mail, Phone } from 'lucide-react';

export const personalData = {
  name: "Paulo Ricardo de Oliveira",
  role: "Desenvolvedor Frontend (React / TypeScript)",
  age: 22,
  location: "Rolândia, PR",
  pitch: "Desenvolvedor frontend com experiência prática em aplicações corporativas. Atuação focada em React e TypeScript, com atenção a regras de negócio, manutenção de sistemas existentes e integração com APIs.",
  contacts: [
    { icon: Mail, label: "E-mail", value: "pauloricardo10082003@gmail.com", href: "mailto:pauloricardo10082003@gmail.com" },
    { icon: Phone, label: "Telefone", value: "(43) 9 8849-1487", href: "https://wa.me/5543988491487" },
    { icon: Github, label: "GitHub", value: "paulordo", href: "https://github.com/paulordo" },
    { icon: Linkedin, label: "LinkedIn", value: "Paulo Oliveira", href: "https://www.linkedin.com/in/paulo-oliveira-5a1913172/" },
  ]
};

export const experiences = [
  {
    period: "Mai/25 - Atual",
    role: "Desenvolvedor Trainee",
    company: "Desenvolvimento Web & Sistemas",
    description: "Atuação em desenvolvimento e manutenção de aplicações web corporativas, com integração a sistemas legados.",
    details: [
      "Desenvolvimento e manutenção de funcionalidades frontend utilizando React e TypeScript.",
      "Implementação de regras de negócio no frontend com base em requisitos funcionais e validações.",
      "Criação e refatoração de componentes reutilizáveis, formulários e telas de CRUD.",
      "Consumo de APIs REST para operações de listagem, criação, edição e exclusão de dados.",
      "Correção de bugs, ajustes de layout e melhorias em funcionalidades existentes.",
      "Apoio técnico na integração com sistemas legados, incluindo manutenção pontual em Delphi.",
      "Execução de testes manuais, validação de fluxos e apoio no processo de build e deploy."
    ]
  },
  {
    period: "Nov/24 - Mai/25",
    role: "Auxiliar de Recursos Humanos",
    company: "Promoção Interna",
    description: "Atuação em processos de RH com forte uso de sistemas corporativos e automação.",
    details: [
      "Operação diária de sistemas corporativos como TOTVS e Senior.",
      "Automação de rotinas administrativas e organização de dados operacionais.",
      "Suporte técnico a colaboradores em demandas relacionadas a sistemas internos.",
      "Análise e melhoria de fluxos internos visando ganho de eficiência operacional."
    ]
  }

];

export const projects = [
  {
    title: "Sistema CRM básico",
    category: "Web",
    tech: ["TypeScript", "HTML"],
    description: "Página web estática para apresentação profissional, com estruturação semântica de conteúdo e foco em clareza e organização das informações.",
    link: "https://github.com/paulordo/Basic-CRM-System"
  },
  {
    title: "React Calculator",
    category: "Frontend",
    tech: ["React", "TypeScript"],
    description: "Calculadora desenvolvida em React com TypeScript, implementando lógica de operações matemáticas, controle de estado e manipulação de eventos.",
    link: "https://github.com/paulordo/React-Calculator"
  },
  {
    title: "TubeLoad",
    category: "Desktop / Scripts",
    tech: ["Python", "Tkinter"],
    description: "Aplicação desktop em Python com interface gráfica para download de vídeos, explorando automação, manipulação de entradas do usuário e integração com bibliotecas externas.",
    link: "https://github.com/paulordo/TubeLoad"
  },
  {
    title: "OurHistory",
    category: "Web",
    tech: ["HTML", "CSS", "JavaScript"],
    description: "Aplicação web interativa para exibição de uma linha do tempo de eventos, com foco em layout responsivo, organização visual e interatividade no frontend.",
    link: "https://github.com/paulordo/OurHistory"
  },
  {
    title: "Epicontrol System",
    category: "Web",
    tech: ["HTML", "CSS"],
    description: "Projeto web focado na estruturação de layout e organização de páginas estáticas, utilizado para estudo e prática de construção de interfaces.",
    link: "https://github.com/paulordo/epicontrolsystem"
  }
];

export const certifications = [
  {
    title: "Marketing, Logística, Recursos Humanos e Gestão Empresarial",
    institution: "Instituto Avanza",
    year: "2018",
    skills: ["Gestão", "Processos"]
  },
  {
    title: "Informática e Hardware",
    institution: "Cenaic",
    year: "2018",
    skills: ["Hardware", "Infraestrutura"]
  }
];
