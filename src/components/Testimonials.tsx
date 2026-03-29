import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michael Torres",
    title: "CFP, Torres Wealth Management",
    quote:
      "Before working with FunnelFlow Pro, I was spending $3,000/month on leads with no system to follow up. Now I have a predictable pipeline that books 12-15 qualified calls per month — on autopilot.",
    result: "15 booked calls/month",
  },
  {
    name: "Sarah Chen",
    title: "Financial Advisor, Summit Advisory Group",
    quote:
      "The funnel system paid for itself in the first 3 weeks. I closed two new clients worth $2M in AUM directly from the landing page. The follow-up sequences are absolute gold.",
    result: "$2M AUM in 3 weeks",
  },
  {
    name: "David Richardson",
    title: "RIA Owner, Richardson Financial",
    quote:
      "I've worked with agencies before. They all promised the world and delivered generic templates. FunnelFlow Pro actually understands financial advisors. The difference is night and day.",
    result: "3.5x ROI in 60 days",
  },
  {
    name: "Jennifer Walsh",
    title: "Wealth Advisor, Pinnacle Financial",
    quote:
      "My no-show rate dropped from 40% to under 12% after implementing the automated reminder and nurture sequences. That alone saved me thousands in wasted time.",
    result: "70% fewer no-shows",
  },
  {
    name: "Robert Kim",
    title: "CFP, Pacific Wealth Partners",
    quote:
      "The booking system is seamless. Prospects qualify themselves before they ever get on my calendar. I only speak with people who are genuinely a fit. Game changer.",
    result: "90% qualified leads",
  },
  {
    name: "Amanda Foster",
    title: "Financial Planner, Foster & Associates",
    quote:
      "I was skeptical about funnels. Within 6 weeks, I had more inbound leads than I'd generated in the previous 6 months combined. The system simply works.",
    result: "6x lead increase",
  },
];

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="testimonials"
      ref={ref}
      className="section-padding relative overflow-hidden bg-[#0a0a0a] noise"
      aria-labelledby="testimonials-heading"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-primary/5 blur-[160px] pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
          >
            Client Success Stories
          </motion.p>
          <motion.h2
            id="testimonials-heading"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display font-bold text-3xl sm:text-4xl md:text-display-sm text-white mb-6"
          >
            Advisors Who Transformed{" "}
            <span className="text-gradient">Their Pipeline</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/50 text-body-lg"
          >
            Don't take my word for it. Here's what financial advisors are saying
            after implementing their funnel systems.
          </motion.p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * (index + 1) }}
              className="group relative p-6 sm:p-7 rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-sm card-hover hover:border-primary/20"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-white/70 text-sm leading-relaxed mb-6">
                "{t.quote}"
              </blockquote>

              {/* Result badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-xs font-semibold text-primary">
                  {t.result}
                </span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-sm">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
