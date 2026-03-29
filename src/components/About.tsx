import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Users, Target, Coffee } from "lucide-react";

const highlights = [
  { icon: Users, label: "50+ Financial Advisors Served" },
  { icon: Target, label: "Niche-Focused Since Day 1" },
  { icon: Award, label: "Certified Funnel Strategist" },
  { icon: Coffee, label: "100% Hands-On — No Outsourcing" },
];

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="section-padding bg-white relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-orange-50/30 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800">
              {/* Abstract visual pattern */}
              <div className="absolute inset-0 dot-pattern-orange opacity-30" />
              <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Profile placeholder with brand styling */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full gradient-primary flex items-center justify-center shadow-glow-lg">
                  <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                  </svg>
                </div>
              </div>

              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 glass-dark rounded-2xl p-5">
                <p className="text-white font-semibold text-sm mb-1">
                  "I don't build websites. I build revenue systems."
                </p>
                <p className="text-white/50 text-xs">
                  — The FunnelFlow Pro Philosophy
                </p>
              </div>
            </div>

            {/* Decorative element */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-2xl border-2 border-primary/20 -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 rounded-2xl bg-primary/5 -z-10" />
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-4">
              About Me
            </p>
            <h2
              id="about-heading"
              className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-6"
            >
              The Only Funnel Builder Who{" "}
              <span className="text-gradient">Speaks Financial Advisor</span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-body-md mb-8">
              <p>
                I've spent years in the intersection of marketing and financial
                services. I know the compliance headaches, the long sales cycles,
                and the unique trust-building process your prospects need.
              </p>
              <p>
                That's why I don't do cookie-cutter funnels. Every system I build
                is engineered from the ground up for the way financial advisors
                actually acquire clients — with the right messaging, the right
                timing, and the right automation.
              </p>
              <p>
                I work with a limited number of advisors at a time so I can give
                each project the attention it deserves. Quality over quantity —
                always.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((h, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <h.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {h.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
