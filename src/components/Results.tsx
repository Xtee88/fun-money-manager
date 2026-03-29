import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

const stats = [
  {
    value: 2400,
    suffix: "+",
    label: "Qualified Leads Generated",
    description: "For financial advisors across the U.S.",
  },
  {
    value: 3.8,
    suffix: "x",
    label: "Average Return on Investment",
    description: "Clients see ROI within the first 90 days.",
    decimals: 1,
  },
  {
    value: 94,
    suffix: "%",
    label: "Client Retention Rate",
    description: "Because systems that work keep working.",
  },
  {
    value: 67,
    suffix: "%",
    label: "Reduction in No-Shows",
    description: "Through smart reminders & nurture sequences.",
  },
];

const AnimatedNumber = ({
  value,
  suffix,
  decimals = 0,
  inView,
}: {
  value: number;
  suffix: string;
  decimals?: number;
  inView: boolean;
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const start = performance.now();

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(eased * value);
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [inView, value]);

  return (
    <span>
      {decimals > 0 ? display.toFixed(decimals) : Math.round(display)}
      {suffix}
    </span>
  );
};

const Results = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="results"
      ref={ref}
      className="section-padding bg-white relative overflow-hidden"
      aria-labelledby="results-heading"
    >
      <div className="absolute inset-0 dot-pattern opacity-40 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            Proven Results
          </motion.p>
          <motion.h2
            id="results-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl md:text-display-sm text-foreground mb-6"
          >
            Numbers That Speak for Themselves
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-body-lg"
          >
            Real outcomes from real financial advisors who invested in a system — not just a website.
          </motion.p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="text-center p-6 sm:p-8 rounded-2xl border border-gray-100 bg-gradient-to-b from-white to-gray-50/50"
            >
              <p className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-2">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                  inView={isInView}
                />
              </p>
              <p className="font-semibold text-sm text-foreground mb-1">
                {stat.label}
              </p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Results;
