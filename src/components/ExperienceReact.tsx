import { useState } from 'react';
import {
  CalendarBlankIcon,
  MapPinIcon,
  LaptopIcon,
  BuildingsIcon,
  CaretDownIcon
} from '@phosphor-icons/react';

interface ExperienceItem {
  id: number;
  title: string;
  company: string;
  type: string;
  date: string;
  duration: string;
  location: string;
  workMode: string;
  summary: string;
  description: string[];
  skills: string[];
  logo: string;
  logoAlt: string;
}

const experiences: ExperienceItem[] = [
  {
    id: 1,
    title: "Machine Learning Engineer Intern (AIOps)",
    company: "Intra Infrastructures Services",
    type: "Internship",
    date: "Jan 2026 - Jun 2026",
    duration: "6 months",
    location: "Casablanca, Morocco",
    workMode: "On-site",
    summary: "Automated ML Root Cause Analysis & log anomaly detection — reduced MTTR by 60%.",
    description: [
      "Engineered an automated Root Cause Analysis (RCA) machine learning system that reduced microservice incident resolution time (MTTR) by 60%, significantly improving operational efficiency.",
      "Processed millions of unstructured server logs in real-time using the Drain3 parsing algorithm, extracting dynamic features to enhance downstream anomaly detection models.",
      "Deployed an Isolation Forest-based anomaly detection framework to proactively identify and trace system failures across distributed infrastructure components, enabling faster incident response."
    ],
    skills: ["Machine Learning", "AIOps", "Anomaly Detection", "Log Analysis", "Drain3", "Isolation Forest", "Root Cause Analysis"],
    logo: "",
    logoAlt: "Intra Infrastructures Services logo"
  },
  {
    id: 2,
    title: "Full Stack Developer Intern",
    company: "Marocdesmerveilles",
    type: "Internship",
    date: "Jun 2025 - Oct 2025",
    duration: "5 months",
    location: "Kelaat Mgouna, Morocco",
    workMode: "Remote",
    summary: "Redesigned UI/UX, resolved critical issues & structured tourism database (Drupal/PHP).",
    description: [
      "Optimized and maintained the marocdesmerveilles.com web platform while balancing full-time studies, ensuring consistent performance and reliability.",
      "Redesigned the user interface and enhanced user experience (UX), resolving critical functional issues and improving site navigation.",
      "Structured and organized a comprehensive database for tourism-related content, improving data accessibility and content management efficiency."
    ],
    skills: ["Full Stack Development", "Web Optimization", "UI/UX", "Database Management", "Drupal", "PHP"],
    logo: "/logos/Marocdesmerveilles.png",
    logoAlt: "Marocdesmerveilles logo"
  },
  {
    id: 3,
    title: "No-Code Developer",
    company: "Voilà.partners",
    type: "Internship",
    date: "Sep 2024 - Dec 2024",
    duration: "4 months",
    location: "Brussels, Belgium",
    workMode: "Remote",
    summary: "Architected Low-Code CRM & Make/Airtable automations — +70% operational efficiency.",
    description: [
      "Architected a custom Low-Code CRM system for tracking elected officials, mandates, and stakeholder engagement activities, streamlining political relationship management.",
      "Designed and implemented a scalable Airtable database structure with collaborative interfaces, enhancing operational tracking and team coordination.",
      "Automated complex workflows using Make (Integromat) and Airtable Automations, significantly reducing manual data entry and improving operational efficiency by 70%."
    ],
    skills: ["Low-Code/No-Code", "CRM Systems", "Airtable", "Make (Integromat)", "Workflow Automation", "Process Optimization"],
    logo: "/logos/voila-partners.png",
    logoAlt: "Voilà.partners logo"
  },
  {
    id: 4,
    title: "Full Stack Developer Intern",
    company: "Norsys Afrique",
    type: "Internship",
    date: "Nov 2023 - Dec 2023",
    duration: "2 months",
    location: "Marrakech, Morocco",
    workMode: "Hybrid",
    summary: "Built healthcare web platform & MySQL records system for diabetic children (Drupal/PHP).",
    description: [
      "Developed a comprehensive solidarity web platform using Drupal and PHP for the Abbed Association, digitizing healthcare management for diabetic children and streamlining administrative processes.",
      "Designed and implemented a robust MySQL database architecture to centralize beneficiaries' medical records, enabling secure data management and rapid information retrieval for healthcare coordination.",
      "Built a modern, intuitive web interface with custom Drupal modules and responsive design, specifically tailored to the association's workflow requirements and improving volunteer productivity."
    ],
    skills: ["Full Stack Development", "Drupal", "PHP", "MySQL", "Database Architecture", "Responsive Design"],
    logo: "/logos/norsys-afrique.png",
    logoAlt: "Norsys Afrique logo"
  }
];

export default function ExperienceReact() {
  // Keep all experience entries collapsed by default so the section stays compact on load.
  const [openIds, setOpenIds] = useState<number[]>([]);

  const allOpen = openIds.length === experiences.length;

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : experiences.map((exp) => exp.id));
  };

  return (
    <section id="experience" className="bg-transparent py-20 md:py-28">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-white mb-6 leading-[1.1]">
              Professional Experience
            </h2>
            <p className="text-base md:text-lg text-white/50 font-medium leading-relaxed mb-6">
              A focused timeline of internships and data-driven systems built with modern cloud, backend, and analytical tools.
            </p>
            <button
              type="button"
              onClick={toggleAll}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/70 transition-colors hover:border-white/30 hover:bg-white/[0.08] hover:text-white cursor-pointer"
            >
              <span>{allOpen ? 'Collapse all' : 'Expand all'}</span>
            </button>
          </div>

          <div className="lg:col-span-8 space-y-4">
            {experiences.map((exp) => {
              const isOpen = openIds.includes(exp.id);
              const panelId = `exp-panel-${exp.id}`;

              return (
                <div
                  key={exp.id}
                  className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-sm transition-all duration-300 hover:border-white/20 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(exp.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full text-left p-5 md:p-6 flex items-start justify-between gap-4 cursor-pointer group"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0 overflow-hidden p-1.5 border border-white/5 mt-0.5">
                        {exp.logo ? (
                          <img
                            src={exp.logo}
                            alt={exp.logoAlt}
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <BuildingsIcon size={22} weight="duotone" className="text-white/60" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight">
                            {exp.title}
                          </h3>
                          <span className="bg-white/10 text-white/60 px-2.5 py-0.5 rounded-full text-[10px] font-medium uppercase tracking-widest border border-white/5">
                            {exp.type}
                          </span>
                        </div>

                        <p className="text-sm md:text-base text-white/75 font-medium mt-0.5">
                          {exp.company}
                        </p>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-2.5 text-[11px] font-medium text-white/40 uppercase tracking-wider">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarBlankIcon weight="bold" size={13} />
                            <span>{exp.date}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <MapPinIcon weight="bold" size={13} />
                            <span>{exp.location}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <LaptopIcon weight="bold" size={13} />
                            <span>{exp.workMode}</span>
                          </span>
                        </div>

                        {!isOpen && (
                          <p className="text-xs md:text-sm text-white/55 mt-3 leading-relaxed line-clamp-1">
                            {exp.summary}
                          </p>
                        )}
                      </div>
                    </div>

                    <span
                      className={`w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center shrink-0 text-white/60 group-hover:text-white group-hover:border-white/25 transition-all duration-300 mt-0.5 ${isOpen ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    >
                      <CaretDownIcon size={16} weight="bold" />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 pb-5 md:px-6 md:pb-6 pt-4 border-t border-white/10">
                        <ul className="list-disc pl-5 text-white/55 text-sm md:text-base leading-relaxed mb-5 font-medium space-y-2">
                          {exp.description.map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="bg-white/5 border border-white/5 text-white/55 px-3 py-1 rounded-full text-xs font-medium transition-colors hover:bg-white/10 hover:text-white"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
