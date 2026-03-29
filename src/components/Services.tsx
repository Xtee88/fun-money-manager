import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, CalendarCheck, Zap, BarChart3, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Lead Generation Funnels",
    description:
      "High-converting landing pages and lead magnets designed specifically for financial advisors. Attract prospects who are already looking for your expertise.",
    features: [
      "Custom landing page design",
      "Lead magnet strategy & creation",
      "Facebook & Google ad integration",
      "A/B testing for max conversions",
    ],
    accent: "from-orange-500 to-amber-500",
    accentBg: "bg-orange-50",
    accentText: "text-orange-600",
  },
  {
    icon: CalendarCheck,
    title: "Automated Booking Systems",
    description:
      "Turn leads into booked appointments on autopilot. Seamless calendar integration with smart qualification so only the right people get on your calendar.",
    features: [
      "Smart qualification forms",
      "Calendar sync (Calendly, Acuity, etc.)",
      "Automated confirmation & reminders",
      "No-show recovery sequences",
    ],
    accent: "from-orange-600 to-red-500",
    accentBg: "bg-orange-50",
    accentText: "text-orange-600",
  },
  {
    icon: Zap,
    title: "Follow-Up Automation",
    description:
      "Intelligent email and SMS sequences that nurture your leads, reduce no-shows, and re-engage cold prospects — without you lifting a finger.",
    features: [
      "Multi-channel sequences (email + SMS)",
      "Behavioral triggers & smart timing",
      "Re-engagement campaigns",
      "CRM integration & lead scoring",
    ],
    accent: "from-amber-500 to-orange-500",
    accentBg: "bg-amber-50",
    accentText: "text-amber-600",
  },
  {
    icon: BarChart3,
    title: "Analytics & Optimization",
    description:
      "Real-time dashboards that show you exactly where your leads come from, what's converting, and where to double down for maximum ROI.",
    features: [
      "Real-time conversion tracking",
      "ROI attribution dashboard",
      "Weekly performance reports",
      "Ongoing split-test optimization",
    ],
    accent: "from-red-500 to-orange-600",
    accentBg: "bg-red-50",
    accentText: "text-red-600",
  },
];

const Services = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="services"
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #fafafa 0%, #ffffff 100%)" }}
      aria-labelledby="services-heading"
    >
      {/* Background accent */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16 lg:mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            What I Build For You
          </motion.p>
          <motion.h2
            id="services-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl md:text-display-sm text-foreground mb-6"
          >
            A Complete System — Not Just a Website
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-muted-foreground text-body-lg"
          >
            Every piece works together to turn strangers into leads, leads into
            appointments, and appointments into lifelong clients.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <motion.article
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
              className="group relative p-7 sm:p-8 rounded-2xl bg-white border border-gray-100 card-hover"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl ${service.accentBg} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  <service.icon className={`w-7 h-7 ${service.accentText}`} />
                </div>

                <h3 className="font-display font-bold text-xl text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-2.5 mb-6">
                  {service.features.map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-3 text-sm">
                      <svg
                        className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="text-foreground/80">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all duration-300"
                >
                  Learn more
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
