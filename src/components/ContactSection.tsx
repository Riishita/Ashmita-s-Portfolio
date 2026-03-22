import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="relative py-32 md:py-48">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="section-line mb-24" />

        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-4 block">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight leading-[1.05] mb-6">
              Let's create
              <br />
              something
              <br />
              <span className="text-gradient">beautiful</span>
            </h2>
            <p className="font-body text-muted-foreground text-base max-w-md leading-relaxed">
              Open to design internships, freelance projects, and creative
              collaborations. Let's bring ideas to life through thoughtful design.
            </p>
          </motion.div>

          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {[
              {
                icon: Mail,
                label: "Email",
                value: "ashmitabhardwaj56@gmail.com",
                href: "mailto:ashmitabhardwaj56@gmail.com",
              },
              {
                icon: Phone,
                label: "Phone",
                value: "+91 98356 31531",
                href: "tel:+919835631531",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Raxaul, Bihar, India",
                href: null,
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                className="glass-card rounded-2xl p-6 group hover:border-primary/30 transition-all duration-500"
                whileHover={{ x: 8, transition: { duration: 0.3 } }}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-5">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <span className="font-body text-xs text-muted-foreground block mb-0.5">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-body text-sm text-foreground hover:text-primary transition-colors duration-300"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="font-body text-sm text-foreground">{item.value}</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
