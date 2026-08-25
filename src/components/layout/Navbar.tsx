import React, { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Monitor, Search, Code, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about-us" },
    { name: "Blog", path: "/blog" },
    { name: "Contact Us", path: "/contact" },
  ];

  const services = [
    { name: "Web Designing", path: "/web-designing", icon: Monitor },
    { name: "SEO Services", path: "/seo-services", icon: Search },
    { name: "Website Development", path: "/website-development", icon: Code },
    { name: "E-Commerce Website", path: "/ecommerce-website", icon: ShoppingCart },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-white py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
              <span className="text-xl font-bold font-serif">W</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              Webwizia
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                cn("text-sm font-medium transition-colors hover:text-blue-600", isActive ? "text-blue-600" : "text-slate-600")
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/about-us"
              className={({ isActive }) =>
                cn("text-sm font-medium transition-colors hover:text-blue-600", isActive ? "text-blue-600" : "text-slate-600")
              }
            >
              About Us
            </NavLink>

            {/* Services Dropdown */}
            <div className="relative group">
              <button
                className="flex items-center gap-1 text-sm font-medium text-slate-600 transition-colors hover:text-blue-600 py-2"
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                Our Services <ChevronDown className="h-4 w-4" />
              </button>

              <div
                className={cn(
                  "absolute top-full left-1/2 -translate-x-1/2 w-64 pt-2 transition-all duration-200",
                  "opacity-0 invisible group-hover:opacity-100 group-hover:visible"
                )}
                onMouseEnter={() => setIsServicesOpen(true)}
                onMouseLeave={() => setIsServicesOpen(false)}
              >
                <div className="rounded-xl bg-white p-2 shadow-xl ring-1 ring-slate-900/5">
                  <Link
                    to="/services"
                    className="block px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 hover:text-blue-600 transition-colors"
                  >
                    All Services
                  </Link>
                  {services.map((service) => (
                    <Link
                      key={service.name}
                      to={service.path}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-slate-600 transition-colors hover:bg-slate-50 hover:text-blue-600"
                    >
                      <service.icon className="h-5 w-5 text-blue-500" />
                      <span className="font-medium">{service.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <NavLink
              to="/blog"
              className={({ isActive }) =>
                cn("text-sm font-medium transition-colors hover:text-blue-600", isActive ? "text-blue-600" : "text-slate-600")
              }
            >
              Blog
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                cn("text-sm font-medium transition-colors hover:text-blue-600", isActive ? "text-blue-600" : "text-slate-600")
              }
            >
              Contact Us
            </NavLink>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:block">
            <Link to="/contact">
              <Button>Get a Free Quote</Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-50 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 top-[72px] z-40 bg-white md:hidden transition-transform duration-300 ease-in-out",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex h-full flex-col overflow-y-auto px-6 py-6">
          <nav className="flex flex-col gap-6">
            <Link to="/" className="text-lg font-medium text-slate-900">
              Home
            </Link>
            <Link to="/about-us" className="text-lg font-medium text-slate-900">
              About Us
            </Link>
            
            <div className="space-y-4">
              <div className="text-lg font-medium text-slate-900">Our Services</div>
              <div className="ml-4 flex flex-col gap-4 border-l-2 border-slate-100 pl-4">
                <Link to="/services" className="text-slate-600">All Services</Link>
                {services.map((service) => (
                  <Link
                    key={service.name}
                    to={service.path}
                    className="flex items-center gap-3 text-slate-600"
                  >
                    <service.icon className="h-5 w-5 text-blue-500" />
                    {service.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/blog" className="text-lg font-medium text-slate-900">
              Blog
            </Link>
            <Link to="/contact" className="text-lg font-medium text-slate-900">
              Contact Us
            </Link>
          </nav>
          
          <div className="mt-8 pt-8 border-t border-slate-100">
            <Link to="/contact" className="w-full">
              <Button className="w-full">Get a Free Quote</Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
