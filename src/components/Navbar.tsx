import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const navItems = ["About", "Skills", "Experience", "Projects", "Contact"];

const Navbar = () => {
  const [active, setActive] = useState("");
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 100], [0, 0.85]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => ({
        id: item.toLowerCase(),
        el: document.getElementById(item.toLowerCase()),
      }));
      const current = sections.find((s) => {
        if (!s.el) return false;
        const rect = s.el.getBoundingClientRect();
        return rect.top <= 200 && rect.bottom >= 200;
      });
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:px-12"
      style={{
        backgroundColor: `hsla(40, 12%, 6%, ${bgOpacity})`,
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-display text-xl font-bold tracking-tight text-foreground"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          AK<span className="text-primary">.</span>
        </motion.button>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className={`font-body text-sm tracking-wide transition-colors duration-300 ${
                active === item.toLowerCase()
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <motion.a
          href="mailto:ashmitabhardwaj56@gmail.com"
          className="hidden md:block font-body text-sm px-5 py-2.5 rounded-full border border-primary/30 text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
          whileTap={{ scale: 0.96 }}
        >
          Let's Talk
        </motion.a>
      </div>
    </motion.nav>
  );
};

export default Navbar;
