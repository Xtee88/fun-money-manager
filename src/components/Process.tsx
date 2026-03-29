import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, PenTool, Rocket, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery & Strategy",
    description:
      "We start with a deep-dive into your practice, ideal clients, and goals. I audit your current marketing and map out a custom funnel strategy designed to attract your perfect prospects.",
    detail: "Free 30-min strategy call",
  },
  {
    number: "02",
    icon: PenTool,
    title: "Design & Build",
    description:
      "I design and build your entire funnel system — landing pages, lead magnets, booking flows, and automation sequences. Everything is tailored to your brand and compliance requirements.",
    detail: "2-3 weeks build time",
  },
  {
    number: "03",
    icon: Rocket,
    title: "Launch & Integrate",
    description:
      "We connect everything to your CRM, calendar, and ad accounts. I handle all the tech so your system goes live without a hitch. You'll get a full walkthrough and training.",
    detail: "Hands-free launch",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Optimize & Scale",
    description:
      "Once live, I continuously monitor performance, run A/B tests, and optimize conversions. As your pipeline fills up, we scale what works and cut what doesn't.",
    detail: "Ongoing optimization",
  },
];

const Process = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="process"
      ref={ref}
      className="section-padding relative overflow-hidden bg-[#0a0a0a] noise"
      aria-labelledby="process-heading"
    >
      {/* Background accents */}
      <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/3 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            How It Works
          </motion.p>
          <motion.h2
            id="process-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl md:text-display-sm text-white mb-6"
          >
            From Strategy to Scaled Pipeline{" "}
            <span className="text-gradient">in 4 Steps</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/50 text-body-lg"
          >
            No guesswork. No cookie-cutter templates. A proven process that has
            helped 50+ financial advisors build predictable client acquisition systems.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="max-w-4xl mx-auto relative">
          {/* Vertical connector line */}
          <div className="hidden md:block absolute left-[39px] top-8 bottom-8 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />

          <div className="space-y-8 md:space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * (index + 1) }}
                className="group flex flex-col md:flex-row gap-5 md:gap-8"
              >
                {/* Number circle */}
                <div className="flex-shrink-0 flex items-start">
                  <div className="relative w-20 h-20 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center transition-all duration-500 group-hover:border-primary/40 group-hover:bg-primary/10">
                    <span className="font-display font-bold text-2xl text-white/30 group-hover:text-primary transition-colors duration-500">
                      {step.number}
                    </span>
                    {/* Glow on hover */}
                    <div className="absolute inset-0 rounded-2xl bg-primary/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-3 mb-3">
                    <step.icon className="w-5 h-5 text-primary" />
                    <h3 className="font-display font-bold text-xl text-white">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed mb-3 max-w-xl">
                    {step.description}
                  </p>
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-primary/80 bg-primary/10 px-3 py-1.5 rounded-full">
                    {step.detail}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
