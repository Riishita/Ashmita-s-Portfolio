import { motion } from "framer-motion";

const Footer = () => (
  <footer className="relative py-12 px-6 md:px-12">
    <div className="section-line mb-12" />
    <motion.div
      className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <span className="font-display text-lg font-bold">
        AK<span className="text-primary">.</span>
      </span>
      <span className="font-body text-xs text-muted-foreground">
        © {new Date().getFullYear()} Ashmita Kumari. Designed with passion.
      </span>
    </motion.div>
  </footer>
);

export default Footer;
