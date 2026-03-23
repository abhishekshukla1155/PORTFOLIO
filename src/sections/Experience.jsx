import { Brain, Database, Code2, GitBranch, ExternalLink } from "lucide-react";
import cert1 from "../assets/skils/infosys1.pdf";
import cert2 from "../assets/skils/infosys2.pdf";
import cert3 from "../assets/skils/infosys3.pdf";
import cert4 from "../assets/skils/infosys4.pdf";

const skillCategories = [
  {
    title: "Machine Learning / AI",
    description: "Mastering Generative AI, LLMs, and modern AI tools for intelligent solutions.",
    icon: Brain,
    skills: ["Generative AI", "Prompt Engineering", "LLM Basics", "AI Tools Usage"],
    certificates: [
      { name: "Prompt Engineering", link: cert2 },
      { name: "Generative AI", link: cert3 }
    ],
  },
  {
    title: "Data Science / Theory",
    description: "Deep diving into computational principles and problem-solving strategies.",
    icon: Database,
    skills: ["Computational Theory", "Finite Automata", "Problem Solving"],
    certificates: [
      { name: "Computational Theory", link: cert1 }
    ],
  },
  {
    title: "AI Tools / No-Code",
    description: "Building AI-powered applications using modern no-code platforms and automation.",
    icon: GitBranch,
    skills: ["No-Code AI Tools", "AI App Development", "Workflow Automation"],
    certificates: [
      { name: "No-Code AI", link: cert4 }
    ],
  },
  {
    title: "Full-Stack / Dev Tools",
    description: "Developing robust and scalable end-to-end web applications.",
    icon: Code2,
    skills: ["React", "Django", "APIs", "Git"],
  },
];

export const Experience = () => {
  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">
            Skills & Expertise ✨
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Technologies and tools I use to build{" "}
            <span className="font-serif italic font-normal text-white">
              real-world solutions.
            </span>
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <div
              key={idx}
              className="group glass p-8 rounded-3xl border border-primary/10 hover:border-primary/40 transition-all duration-500 animate-fade-in relative overflow-hidden hover:shadow-[0_0_30px_rgba(32,178,166,0.15)] hover:-translate-y-1"
              style={{ animationDelay: `${(idx + 1) * 150}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <category.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">{category.title}</h3>
              </div>

              <p className="text-muted-foreground mb-8 text-sm md:text-base leading-relaxed">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="px-4 py-2 bg-surface/50 border border-border/50 text-xs md:text-sm rounded-xl text-muted-foreground/90 group-hover:border-primary/30 group-hover:text-foreground transition-colors duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Certificate Buttons */}
              {category.certificates && (
                <div className="mt-8 flex flex-wrap gap-3 pt-6 border-t border-primary/5">
                  {category.certificates.map((cert, certIdx) => (
                    <a
                      key={certIdx}
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 hover:bg-primary text-primary hover:text-primary-foreground rounded-xl text-xs font-semibold transition-all duration-300 shadow-[0_0_10px_rgba(32,178,166,0.1)] hover:shadow-[0_0_15px_rgba(32,178,166,0.3)] hover:-translate-y-0.5"
                    >
                      {category.certificates.length > 1 ? `View ${cert.name} ↗` : "View Certificate ↗"}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
