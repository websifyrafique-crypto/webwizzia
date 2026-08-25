import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Youtube, MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="bg-blue-900 text-blue-100">
      {/* Newsletter Section */}
      <div className="border-b border-blue-800 bg-blue-950/20">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="max-w-xl text-center md:text-left">
              <h3 className="text-2xl font-bold text-white">Subscribe to Our Newsletter</h3>
              <p className="mt-2 text-blue-200">Get the latest digital marketing insights, tips, and updates delivered to your inbox.</p>
            </div>
            <form className="flex w-full max-w-md items-center gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full rounded-full bg-blue-950/50 px-5 py-3 text-white placeholder-blue-300 outline-none ring-1 ring-blue-700 focus:ring-white"
                required
              />
              <Button type="submit" className="shrink-0 bg-white text-blue-900 hover:bg-blue-50">Subscribe</Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
                <span className="text-xl font-bold font-serif">W</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Webwizia
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              Webwizia helps businesses grow with powerful digital solutions including web design, SEO, web development and e-commerce. Let's build something great together.
            </p>
            <div className="flex gap-4">
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-800 text-blue-200 transition-colors hover:bg-blue-500 hover:text-white" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-800 text-blue-200 transition-colors hover:bg-blue-500 hover:text-white" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-800 text-blue-200 transition-colors hover:bg-blue-500 hover:text-white" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-800 text-blue-200 transition-colors hover:bg-blue-500 hover:text-white" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="flex items-center gap-2 text-sm transition-colors hover:text-white">
                  <ArrowRight className="h-4 w-4 text-blue-400" /> Home
                </Link>
              </li>
              <li>
                <Link to="/about-us" className="flex items-center gap-2 text-sm transition-colors hover:text-white">
                  <ArrowRight className="h-4 w-4 text-blue-400" /> About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="flex items-center gap-2 text-sm transition-colors hover:text-white">
                  <ArrowRight className="h-4 w-4 text-blue-400" /> Our Services
                </Link>
              </li>
              <li>
                <Link to="/blog" className="flex items-center gap-2 text-sm transition-colors hover:text-white">
                  <ArrowRight className="h-4 w-4 text-blue-400" /> Blog
                </Link>
              </li>
              <li>
                <Link to="/contact" className="flex items-center gap-2 text-sm transition-colors hover:text-white">
                  <ArrowRight className="h-4 w-4 text-blue-400" /> Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Our Services</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/web-designing" className="flex items-center gap-2 text-sm transition-colors hover:text-white">
                  <ArrowRight className="h-4 w-4 text-blue-400" /> Web Designing
                </Link>
              </li>
              <li>
                <Link to="/seo-services" className="flex items-center gap-2 text-sm transition-colors hover:text-white">
                  <ArrowRight className="h-4 w-4 text-blue-400" /> SEO Services
                </Link>
              </li>
              <li>
                <Link to="/website-development" className="flex items-center gap-2 text-sm transition-colors hover:text-white">
                  <ArrowRight className="h-4 w-4 text-blue-400" /> Website Development
                </Link>
              </li>
              <li>
                <Link to="/ecommerce-website" className="flex items-center gap-2 text-sm transition-colors hover:text-white">
                  <ArrowRight className="h-4 w-4 text-blue-400" /> E-Commerce Website
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                <span>123 Tech Boulevard, Business District<br />Lahore, Pakistan</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone className="h-5 w-5 shrink-0 text-blue-400" />
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Mail className="h-5 w-5 shrink-0 text-blue-400" />
                <span>info@webwizia.com</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Clock className="h-5 w-5 shrink-0 text-blue-400" />
                <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-blue-800 bg-blue-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Webwizia. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="transition-colors hover:text-white">Terms & Conditions</Link>
            <Link to="/disclaimer" className="transition-colors hover:text-white">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
