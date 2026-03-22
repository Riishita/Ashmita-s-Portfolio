import { motion } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    role: "Freelance Graphic Designer",
    company: "Self-Employed",
    location: "Raxaul, Bihar",
    period: "2024 – Present",
    points: [
      "Designed posters, logos, and social media creatives for friends and local clients.",
      "Managed basic client requirements and revisions to deliver polished designs.",
      "Applied typography and color theory principles across all deliverables.",
    ],
  },
];

const ExperienceSection = () => {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <section id="experience" ref={ref} className="relative py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-20"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
            Journey
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Experience
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent" />

          <div className="space-y-16">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                className="relative pl-8 md:pl-20"
                initial={{ opacity: 0, x: -20, filter: "blur(4px)" }}
                whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <div className="absolute left-0 md:left-8 top-2 w-3 h-3 -translate-x-[6.5px] rounded-full bg-primary shadow-[0_0_12px_hsl(12_85%_58%/0.4)]" />

                <div className="glass-card rounded-2xl p-8 md:p-10">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-6">
                    <div>
                      <h3 className="font-display text-xl md:text-2xl font-bold">{exp.role}</h3>
                      <p className="font-body text-primary text-sm mt-1">
                        {exp.company}, {exp.location}
                      </p>
                    </div>
                    <span className="font-body text-xs tracking-wider text-muted-foreground whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>

                  <ul className="space-y-3">
                    {exp.points.map((point, j) => (
                      <li key={j} className="font-body text-sm text-muted-foreground leading-relaxed flex gap-3">
                        <span className="text-primary mt-1.5 shrink-0">▪</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
