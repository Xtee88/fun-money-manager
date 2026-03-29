import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question:
      "How long does it take to build a funnel system for my financial advisory practice?",
    answer:
      "Most funnel systems are fully built and launched within 2-4 weeks. This includes the lead generation funnel, booking integration, and automated follow-up sequences. Complex multi-funnel systems may take 4-6 weeks.",
  },
  {
    question:
      "Do I need any technical skills to manage the funnel after it's built?",
    answer:
      "Not at all. Every system I build comes with a simple dashboard and video walkthroughs. You'll be able to monitor leads, adjust your calendar, and track performance without touching any code.",
  },
  {
    question:
      "What makes your funnels different from generic marketing agencies?",
    answer:
      "I specialize exclusively in financial advisors. Every funnel template, copy framework, and automation sequence is built from proven strategies in the financial services space. Generic agencies spread themselves thin — I go deep in one niche.",
  },
  {
    question: "How much does a funnel system cost?",
    answer:
      "Investment varies based on your needs. A starter lead generation funnel begins at a competitive price point, while comprehensive systems with multi-channel follow-up and advanced booking are priced accordingly. Book a free strategy call to get a custom quote tailored to your practice.",
  },
  {
    question: "Will this work with my existing CRM and tools?",
    answer:
      "Yes. I integrate with all major CRMs and tools financial advisors use including Redtail, Wealthbox, Salesforce, Calendly, and more. If you have an existing tech stack, I'll build around it seamlessly.",
  },
  {
    question: "Do you offer ongoing support after the funnel is launched?",
    answer:
      "Absolutely. Every project includes 30 days of post-launch support. I also offer ongoing optimization retainers where I continuously monitor, test, and improve your funnel performance month over month.",
  },
  {
    question: "Is this compliant with financial services regulations?",
    answer:
      "I'm well-versed in the marketing compliance requirements for financial advisors (FINRA, SEC, state regulations). All copy and materials can be reviewed by your compliance team before launch, and I build with compliance in mind from day one.",
  },
];

const FAQItem = ({
  faq,
  index,
  isOpen,
  toggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  toggle: () => void;
}) => {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={toggle}
        className="w-full flex items-start justify-between gap-4 py-6 text-left group"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
      >
        <span className="font-display font-semibold text-base sm:text-lg text-foreground group-hover:text-primary transition-colors duration-300 pr-4">
          {faq.question}
        </span>
        <ChevronDown
          className={`w-5 h-5 text-muted-foreground flex-shrink-0 mt-1 transition-transform duration-300 ${
            isOpen ? "rotate-180 text-primary" : ""
          }`}
        />
      </button>
      <div
        id={`faq-answer-${index}`}
        role="region"
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 pb-6" : "max-h-0"
        }`}
      >
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed pr-12">
          {faq.answer}
        </p>
      </div>
    </div>
  );
};

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      ref={ref}
      className="section-padding bg-white relative"
      aria-labelledby="faq-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Section header */}
          <div className="text-center mb-12">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="text-primary font-semibold text-sm uppercase tracking-wider mb-4"
            >
              Frequently Asked Questions
            </motion.p>
            <motion.h2
              id="faq-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-bold text-3xl sm:text-4xl md:text-display-sm text-foreground mb-6"
            >
              Got Questions? I've Got Answers.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-muted-foreground text-body-lg"
            >
              Everything you need to know before we start building your funnel system.
            </motion.p>
          </div>

          {/* FAQ items */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-2xl border border-gray-100 bg-white p-2 sm:p-4"
          >
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                toggle={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
