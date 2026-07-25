import React from "react";
import { Shield, Mail, Phone, MapPin, ArrowUpRight, Lock } from "lucide-react";
import { FaTwitter, FaLinkedinIn, FaTelegramPlane, FaDiscord } from "react-icons/fa";
import Container from "./Container";
import { servicesData } from "@/data/services";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-gray-300 pt-20 pb-12 border-t border-white/10 relative overflow-hidden">
      {/* Subtle Background Glows */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-secondary/5 rounded-full blur-3xl pointer-events-none -z-10"></div>

      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Col 1 & 2: Branding & About */}
          <div className="lg:col-span-2 pr-0 lg:pr-8">
            <a href="#" className="flex items-center gap-2.5 mb-6 group inline-flex">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold tracking-tight text-white flex items-center gap-1">
                  Crypto<span className="text-secondary">Recover</span>
                </span>
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest -mt-1">
                  Global Asset Restitution
                </span>
              </div>
            </a>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-6 max-w-sm">
              Dedicated forensic blockchain specialists helping victims recover stolen cryptocurrency, hacked wallets, and investment scam losses worldwide. 24/7 confidential legal and cyber investigation.
            </p>
            <div className="flex items-center gap-2 text-xs text-secondary bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl inline-flex">
              <Lock className="w-4 h-4 text-secondary flex-shrink-0" />
              <span>Strict Non-Disclosure Agreement & No Upfront Fee Policy</span>
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { icon: FaTwitter, label: "Twitter", href: "#" },
                { icon: FaLinkedinIn, label: "LinkedIn", href: "#" },
                { icon: FaTelegramPlane, label: "Telegram", href: "#" },
                { icon: FaDiscord, label: "Discord", href: "#" },
              ].map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 transform hover:-translate-y-1"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-white font-semibold mb-5 flex items-center gap-2">
              <span>Quick Links</span>
              <span className="w-8 h-[2px] bg-secondary inline-block"></span>
            </h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "Home", href: "#" },
                { name: "Our Services", href: "#services" },
                { name: "Recovery Process", href: "#process" },
                { name: "Why Choose Us", href: "#why-us" },
                { name: "Client Testimonials", href: "#testimonials" },
                { name: "Frequently Asked Questions", href: "#faq" },
              ].map((item, idx) => (
                <li key={idx}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-secondary transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                    <span>{item.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Services */}
          <div>
            <h4 className="font-serif text-lg text-white font-semibold mb-5 flex items-center gap-2">
              <span>Services</span>
              <span className="w-8 h-[2px] bg-secondary inline-block"></span>
            </h4>
            <ul className="space-y-3 text-sm">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-gray-400 hover:text-secondary transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
                    <span>{service.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact & Support */}
          <div>
            <h4 className="font-serif text-lg text-white font-semibold mb-5 flex items-center gap-2">
              <span>24/7 Support</span>
              <span className="w-8 h-[2px] bg-secondary inline-block"></span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <span>Global Headquarters: Zurich, Switzerland & London, UK</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="tel:+18005550199" className="hover:text-white transition-colors">
                  +1 (800) 555-0199
                </a>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                <a href="mailto:help@cryptorecover-specialists.com" className="hover:text-white transition-colors break-all">
                  help@cryptorecover.com
                </a>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-white/10">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-secondary hover:text-white transition-colors"
              >
                <span>Submit Urgent Case Report</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {currentYear} CryptoRecover Specialists LLC. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Compliance Disclosure</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Security Audit</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
