import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Design Tools",
    skills: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Canva"],
  },
  {
    title: "UI/UX Design",
    skills: ["Wireframing", "Prototyping", "User Research", "User Flows"],
  },
  {
    title: "Graphic Design",
    skills: ["Social Media Posts", "Posters", "Banners", "Branding", "Logo Design"],
  },
  {
    title: "Technical",
    skills: ["HTML", "CSS", "Responsive Design"],
  },
  {
    title: "Soft Skills",
    skills: ["Creativity", "Communication", "Time Management", "Attention to Detail"],
  },
];

const SkillsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const marqueeX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section id="skills" ref={ref} className="relative py-32 md:py-48 overflow-hidden">
      <motion.div
        className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[12vw] font-bold text-muted/30 pointer-events-none select-none"
        style={{ x: marqueeX }}
      >
        DESIGN · CREATE · BRAND · PROTOTYPE · ITERATE ·&nbsp;
        DESIGN · CREATE · BRAND · PROTOTYPE · ITERATE ·
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-20"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
            Expertise
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Skills & Tools
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.title}
              className="glass-card rounded-2xl p-8 group hover:border-primary/30 transition-colors duration-500"
              initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
            >
              <h3 className="font-display text-lg font-semibold mb-5 group-hover:text-primary transition-colors duration-300">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-body text-xs px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
