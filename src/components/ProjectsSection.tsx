import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ecommerceImg from "@/assets/project-ecommerce.jpg";
import aiResumeImg from "@/assets/project-ai-resume.jpg";

const projects = [
  {
    title: "Social Media Campaign Designs",
    description:
      "Designed Instagram posts and promotional banners for college events and brands. Focused on visual consistency, audience engagement, and brand identity across all creatives.",
    tags: ["Canva", "Social Media", "Branding", "Visual Design"],
    image: ecommerceImg,
    metric: "15+",
    metricLabel: "Creatives Delivered",
  },
  {
    title: "Mobile App UI Concept",
    description:
      "Created a UI prototype for a food delivery app using Figma. Designed user-friendly layouts, navigation flow, and intuitive interactions focused on ease of ordering.",
    tags: ["Figma", "UI Design", "Prototyping", "Mobile App"],
    image: aiResumeImg,
    metric: "Full",
    metricLabel: "End-to-End Prototype",
  },
  {
    title: "Poster & Branding Design",
    description:
      "Developed posters and logo concepts for college activities and local clients. Applied typography, color theory, and branding principles to create cohesive visual identities.",
    tags: ["Illustrator", "Photoshop", "Typography", "Logo Design"],
    image: ecommerceImg,
    metric: "10+",
    metricLabel: "Designs Created",
  },
];

const ProjectCard = ({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const isReversed = index % 2 !== 0;

  return (
    <motion.div
      ref={ref}
      className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center ${isReversed ? "md:direction-rtl" : ""}`}
      initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className={`${isReversed ? "md:order-2 md:direction-ltr" : ""}`}>
        <motion.div
          className="relative overflow-hidden rounded-2xl aspect-[4/3] group"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4 }}
        >
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            style={{ y: imgY }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="absolute bottom-6 left-6 glass-card rounded-xl px-5 py-3 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
            <div className="font-display text-2xl font-bold text-primary">{project.metric}</div>
            <div className="font-body text-xs text-muted-foreground">{project.metricLabel}</div>
          </div>
        </motion.div>
      </div>

      <div className={`${isReversed ? "md:order-1 md:direction-ltr" : ""}`}>
        <span className="font-body text-xs tracking-[0.2em] uppercase text-primary mb-4 block">
          Project {String(index + 1).padStart(2, "0")}
        </span>
        <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-4 leading-tight">
          {project.title}
        </h3>
        <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed mb-6" style={{ maxWidth: "50ch" }}>
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="font-body text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-20"
        >
          <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
            Selected Work
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Projects
          </h2>
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
