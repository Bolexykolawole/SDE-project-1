import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, ArrowRight, Code, Zap, Shield, Rocket } from "lucide-react";
import { useState } from "react";

/**
 * BKTech Landing Page
 * Design: Precision & Innovation
 * Color Palette: Deep Indigo (#1F2937), Cyan (#00D9FF), Purple (#7C3AED)
 * Typography: Poppins (headlines) + Inter (body)
 * Motion: Snappy, responsive, sophisticated animations
 */

export default function Home() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">BK</span>
            </div>
            <span className="text-xl font-bold text-gray-900">BKTech</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="text-gray-600 hover:text-gray-900 transition-colors">Services</a>
            <a href="#about" className="text-gray-600 hover:text-gray-900 transition-colors">About</a>
            <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
            <button className="btn-primary">Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
        {/* Decorative gradient shapes */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-br from-cyan-400/20 to-purple-600/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-400/10 to-cyan-400/10 rounded-full blur-3xl -z-10"></div>

        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="fade-in-up">
              <div className="inline-block mb-4 px-4 py-2 bg-cyan-100 rounded-full">
                <span className="text-cyan-700 text-sm font-semibold">Welcome to Innovation</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Transform Your Business with <span className="bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent">Cutting-Edge Technology</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                We deliver innovative tech solutions that empower businesses to scale, innovate, and lead their industries. Your success is our mission.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary flex items-center justify-center gap-2 group">
                  Start Your Journey
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-6 py-3 border-2 border-gray-900 text-gray-900 rounded font-semibold hover:bg-gray-900 hover:text-white transition-all duration-200">
                  Learn More
                </button>
              </div>
            </div>

            {/* Right: Visual Element */}
            <div className="fade-in-up stagger-2 relative h-96 md:h-full">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-3xl opacity-10 blur-2xl"></div>
              <div className="relative h-full bg-gradient-to-br from-cyan-500/10 to-purple-600/10 rounded-3xl border border-cyan-200/50 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-2xl flex items-center justify-center">
                    <Rocket className="w-12 h-12 text-white" />
                  </div>
                  <p className="text-gray-600 font-semibold">Ready to Launch</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive solutions designed to accelerate your digital transformation and drive measurable results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Code, title: "Web Development", desc: "Modern, scalable web applications built with cutting-edge technologies." },
              { icon: Zap, title: "Performance", desc: "Lightning-fast solutions optimized for speed and efficiency." },
              { icon: Shield, title: "Security", desc: "Enterprise-grade security to protect your data and systems." },
              { icon: Rocket, title: "Innovation", desc: "Forward-thinking strategies to keep you ahead of competition." },
            ].map((service, idx) => (
              <div
                key={idx}
                className="fade-in-up group p-6 rounded-2xl border border-gray-200 hover:border-cyan-400 transition-all duration-300 cursor-pointer"
                style={{ animationDelay: `${idx * 0.1}s` }}
                onMouseEnter={() => setHoveredService(idx)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
                  hoveredService === idx 
                    ? "bg-gradient-to-br from-cyan-400 to-purple-600 text-white" 
                    : "bg-gray-100 text-gray-600"
                }`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
                <div className={`mt-4 flex items-center gap-2 text-sm font-semibold transition-all duration-300 ${
                  hoveredService === idx ? "text-cyan-600" : "text-gray-400"
                }`}>
                  Learn more <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section-padding bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="fade-in-up">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Why Choose BKTech?</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                With over a decade of experience in digital transformation, we've helped hundreds of businesses achieve their goals through innovative technology solutions.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Expert team with proven track record",
                  "Customized solutions tailored to your needs",
                  "24/7 support and maintenance",
                  "Transparent pricing and timelines",
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="text-gray-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <button className="btn-primary">Discover Our Story</button>
            </div>

            {/* Right: Stats */}
            <div className="fade-in-up stagger-2">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { number: "500+", label: "Projects Delivered" },
                  { number: "98%", label: "Client Satisfaction" },
                  { number: "50+", label: "Team Members" },
                  { number: "10+", label: "Years Experience" },
                ].map((stat, idx) => (
                  <div key={idx} className="p-6 bg-white rounded-2xl border border-gray-200 text-center hover:shadow-lg transition-shadow duration-300">
                    <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-500 to-purple-600 bg-clip-text text-transparent mb-2">
                      {stat.number}
                    </div>
                    <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Business?</h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how BKTech can help you achieve your digital transformation goals and drive unprecedented growth.
          </p>
          <button className="bg-cyan-500 hover:bg-cyan-600 text-gray-900 px-8 py-4 rounded font-bold text-lg transition-all duration-200 hover:shadow-lg hover:shadow-cyan-500/50">
            Schedule a Consultation
          </button>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-lg text-gray-600">We'd love to hear from you. Reach out to us today.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Mail, label: "Email", value: "hello@bktech.com" },
              { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
              { icon: MapPin, label: "Location", value: "San Francisco, CA" },
            ].map((contact, idx) => (
              <div key={idx} className="fade-in-up text-center p-6 rounded-2xl border border-gray-200 hover:border-cyan-400 transition-all duration-300" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-cyan-100 to-purple-100 rounded-xl flex items-center justify-center">
                  <contact.icon className="w-7 h-7 text-cyan-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{contact.label}</h3>
                <p className="text-gray-600">{contact.value}</p>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="mt-16 max-w-2xl mx-auto fade-in-up stagger-4">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:outline-none transition-colors"
                />
              </div>
              <input
                type="text"
                placeholder="Subject"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:outline-none transition-colors"
              />
              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-cyan-500 focus:outline-none transition-colors resize-none"
              ></textarea>
              <button type="submit" className="btn-primary w-full">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">BK</span>
                </div>
                <span className="font-bold text-white">BKTech</span>
              </div>
              <p className="text-sm">Transforming businesses through innovative technology solutions.</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Web Development</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cloud Solutions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Consulting</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2024 BKTech. All rights reserved. Crafted with precision and innovation.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
