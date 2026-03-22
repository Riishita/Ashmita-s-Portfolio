import { motion, useScroll, useTransform } from "framer-motion";
import heroImg from "@/assets/hero-shapes.png";

const HeroSection = () => {
  const { scrollY } = useScroll();
  const imgY = useTransform(scrollY, [0, 800], [0, 250]);
  const imgScale = useTransform(scrollY, [0, 600], [1, 0.8]);
  const textY = useTransform(scrollY, [0, 800], [0, 150]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden noise-overlay">
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ y: imgY, scale: imgScale, opacity }}
      >
        <img src={heroImg} alt="" className="w-full h-full object-cover opacity-40" />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/30 to-background" />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/80" />

      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full pt-32 pb-24"
        style={{ y: textY }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="font-body text-sm tracking-[0.3em] uppercase text-primary mb-6 block">
            UI/UX & Graphic Designer
          </span>
        </motion.div>

        <motion.h1
          className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-800 leading-[0.9] tracking-tight mb-8"
          initial={{ opacity: 0, y: 50, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ textWrap: "balance" }}
        >
          Ashmita
          <br />
          <span className="text-gradient">Kumari</span>
        </motion.h1>

        <motion.p
          className="font-body text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mt-8"
          initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          Passionate about visual storytelling and user-centered design —
          creating intuitive digital experiences that connect and inspire.
        </motion.p>

        <motion.div
          className="flex items-center gap-6 mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-body text-sm px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]"
          >
            View Work
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
          >
            About Me →
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{ opacity }}
      >
        <span className="font-body text-xs tracking-widest uppercase text-muted-foreground">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-primary to-transparent"
          animate={{ scaleY: [1, 0.5, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
};

export default HeroSection;
