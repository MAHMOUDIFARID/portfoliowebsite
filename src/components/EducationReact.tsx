import { useState } from 'react';
import {
  CalendarBlankIcon,
  GraduationCapIcon,
  CaretDownIcon
} from '@phosphor-icons/react';

interface EducationItem {
  id: number;
  degree: string;
  date: string;
  location: string;
  logo: string | null;
  logoAlt: string;
  description: string;
  skills: string[];
}

const education: EducationItem[] = [
  {
    id: 0,
    degree: "PhD in Artificial Intelligence",
    date: "Current · First year",
    location: "Faculty of Sciences, Ibn Tofail University - Kenitra",
    logo: "/logos/FS%20Kenitra%20LOGO.png",
    logoAlt: "Ibn Tofail University — Faculty of Sciences Kenitra logo",
    description: "First-year doctoral student in Artificial Intelligence, building on a background in Big Data & Cloud Computing.",
    skills: ["Artificial Intelligence", "Research"]
  },
  {
    id: 1,
    degree: "Master's in Big Data & Cloud Computing",
    date: "2022 - 2024",
    location: "Kenitra",
    logo: "/logos/FS%20Kenitra%20LOGO.png",
    logoAlt: "Faculty of Sciences Kenitra logo",
    description: "Advanced studies focused on distributed systems, data engineering pipelines, cloud infrastructure (AWS/Azure), and machine learning models.",
    skills: ["Data Engineering", "Cloud Architecture", "Machine Learning", "Distributed Systems", "Python", "SQL"]
  },
  {
    id: 2,
    degree: "Bachelor's in Computer Science",
    date: "2019 - 2022",
    location: "Ouarzazate",
    logo: "/logos/Ibn%20Zohr%20LOGO.jpg",
    logoAlt: "Ibn Zohr University logo",
    description: "Core foundation in software engineering, algorithms, database management, and web development.",
    skills: ["Algorithms", "Data Structures", "Software Engineering", "Web Development", "Java", "C++"]
  }
];

export default function EducationReact() {
  // Keep all education entries collapsed by default so the section stays compact on load.
  const [openIds, setOpenIds] = useState<number[]>([]);

  const allOpen = openIds.length === education.length;

  const toggleItem = (id: number) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleAll = () => {
    setOpenIds(allOpen ? [] : education.map((edu) => edu.id));
  };

  return (
    <section id="education" className="bg-transparent py-20 md:py-28">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          <div className="lg:col-span-4 lg:sticky lg:top-32">
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-white mb-6 leading-[1.1]">
              Education <br /> Journey
            </h2>
            <p className="text-base md:text-lg text-white/50 font-medium leading-relaxed mb-6">
              My academic background with a strong focus on building scalable data systems and leveraging cloud technologies.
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
            {education.map((edu) => {
              const isOpen = openIds.includes(edu.id);
              const panelId = `edu-panel-${edu.id}`;

              return (
                <div
                  key={edu.id}
                  className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 shadow-sm transition-all duration-300 hover:border-white/20 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(edu.id)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full text-left p-5 md:p-6 flex items-start justify-between gap-4 cursor-pointer group"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 overflow-hidden border border-white/5 shadow-inner mt-0.5">
                        {edu.logo ? (
                          <img
                            src={edu.logo}
                            alt={edu.logoAlt}
                            className="w-full h-full rounded-full object-cover scale-110"
                          />
                        ) : (
                          <GraduationCapIcon className="h-6 w-6 text-white/70" aria-hidden="true" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-lg md:text-xl font-semibold text-white tracking-tight">
                          {edu.degree}
                        </h3>
                        {edu.location && (
                          <p className="text-sm md:text-base text-white/75 font-medium mt-0.5">
                            {edu.location}
                          </p>
                        )}

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 mt-2.5 text-[11px] font-medium text-white/40 uppercase tracking-wider">
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarBlankIcon weight="bold" size={13} />
                            <span>{edu.date}</span>
                          </span>
                        </div>

                        {!isOpen && (
                          <p className="text-xs md:text-sm text-white/55 mt-3 leading-relaxed line-clamp-1">
                            {edu.description}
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
                        <p className="text-white/55 text-sm md:text-base leading-relaxed mb-5 font-medium">
                          {edu.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5">
                          {edu.skills.map((skill) => (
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
