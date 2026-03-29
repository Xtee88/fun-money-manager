import { ArrowUpRight } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050505] border-t border-white/5" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <a href="#" className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 rounded-lg gradient-primary flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-white tracking-tight">
                FunnelFlow<span className="text-primary">Pro</span>
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm mb-6">
              I help financial advisors build simple, powerful systems for lead
              generation, appointment booking, and automatic follow-up — so they
              can focus on serving their clients.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-white transition-colors duration-300"
            >
              Book a free call
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h3 className="text-white font-semibold text-sm mb-4">Navigate</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3">
                {[
                  { href: "#services", label: "Services" },
                  { href: "#process", label: "Process" },
                  { href: "#results", label: "Results" },
                  { href: "#testimonials", label: "Testimonials" },
                  { href: "#faq", label: "FAQ" },
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/40 text-sm hover:text-white transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h3 className="text-white font-semibold text-sm mb-4">Services</h3>
            <ul className="space-y-3">
              {[
                "Lead Generation Funnels",
                "Booking Automation",
                "Follow-Up Sequences",
                "Analytics & Optimization",
                "Funnel Strategy",
              ].map((service) => (
                <li key={service}>
                  <span className="text-white/40 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <h3 className="text-white font-semibold text-sm mb-4">Connect</h3>
            <ul className="space-y-3">
              {[
                { label: "LinkedIn", href: "#" },
                { label: "Twitter / X", href: "#" },
                { label: "Email", href: "mailto:hello@funnelflowpro.com" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-white/40 text-sm hover:text-white transition-colors duration-300"
                    {...(link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {currentYear} FunnelFlow Pro. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-white/30 text-xs hover:text-white/60 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/30 text-xs hover:text-white/60 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
