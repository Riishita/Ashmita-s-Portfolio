import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const stats = [
  { label: "Semester", value: "3rd" },
  { label: "Projects Done", value: "5+" },
  { label: "Design Tools", value: "4+" },
];

const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const lineWidth = useTransform(scrollYProgress, [0.1, 0.5], ["0%", "100%"]);

  return (
    <section id="about" ref={ref} className="relative py-32 md:py-48 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent mb-24"
          style={{ width: lineWidth }}
        />

        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-start">
          <motion.div
            style={{ y }}
            initial={{ opacity: 0, x: -30, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
              About
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight mb-8">
              Designing with
              <br />
              <span className="text-gradient">creativity</span> &amp; heart
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed mb-6" style={{ maxWidth: "65ch" }}>
              Creative and detail-oriented B.Sc. student aspiring to build a career
              as a Graphic and UI Designer. Passionate about visual storytelling,
              user-centered design, and creating intuitive digital experiences.
            </p>
            <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed" style={{ maxWidth: "65ch" }}>
              Seeking opportunities to apply design skills, learn industry practices,
              and contribute to impactful projects. Currently pursuing B.Sc. at
              K.C.T.C College with an expected graduation in 2028.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-3 gap-8 mt-24">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="text-center md:text-left"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              viewport={{ once: true, amount: 0.5 }}
            >
              <div className="font-display text-4xl md:text-5xl font-bold text-gradient mb-2">
                {stat.value}
              </div>
              <div className="font-body text-sm text-muted-foreground tracking-wide">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
