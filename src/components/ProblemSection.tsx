import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { AlertTriangle, Clock, UserX, TrendingDown } from "lucide-react";

const problems = [
  {
    icon: UserX,
    title: "Unqualified Leads",
    description:
      "You're spending hours on calls with people who aren't a fit — or worse, buying expensive leads that never convert.",
  },
  {
    icon: Clock,
    title: "No-Shows & Ghosting",
    description:
      "Prospects book a call and disappear. Without automated reminders and nurturing, your calendar stays empty.",
  },
  {
    icon: TrendingDown,
    title: "Inconsistent Pipeline",
    description:
      "Some months are great, others are dry. Without a system, your growth depends on luck — not strategy.",
  },
  {
    icon: AlertTriangle,
    title: "Manual Follow-Up",
    description:
      "You know you should follow up. But between client meetings and compliance, those leads slip through the cracks.",
  },
];

const ProblemSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="section-padding bg-white relative overflow-hidden"
      aria-labelledby="problem-heading"
    >
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-50/50 to-transparent pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            The Problem
          </motion.p>
          <motion.h2
            id="problem-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl md:text-display-sm text-foreground mb-6"
          >
            Sound Familiar? You're Not Alone.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-body-lg"
          >
            Most financial advisors are great at what they do — but terrible at
            marketing themselves. Here's what I hear every single week:
          </motion.p>
        </div>

        {/* Problem cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="group relative p-6 sm:p-8 rounded-2xl border border-gray-100 bg-white card-hover"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center mb-5 transition-colors duration-300 group-hover:bg-red-100">
                <problem.icon className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-2">
                {problem.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProblemSection;
