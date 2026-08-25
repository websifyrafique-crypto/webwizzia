import React from "react";
import { Link } from "react-router-dom";
import { Monitor, Search, Code, ShoppingCart, ArrowRight } from "lucide-react";
import { SEO } from "@/components/ui/SEO";

export function Services() {
  const services = [
    {
      id: "web-designing",
      title: "Web Designing",
      icon: Monitor,
      desc: "Create modern, responsive and user-friendly websites that represent the brand professionally and provide an excellent user experience.",
      link: "/web-designing"
    },
    {
      id: "seo-services",
      title: "SEO Services",
      icon: Search,
      desc: "Help businesses improve search engine visibility, organic traffic and online discoverability through ethical and sustainable SEO strategies.",
      link: "/seo-services"
    },
    {
      id: "website-development",
      title: "Website Development",
      icon: Code,
      desc: "Build fast, secure, responsive and scalable websites using modern web development practices tailored to your specific needs.",
      link: "/website-development"
    },
    {
      id: "ecommerce-website",
      title: "E-Commerce Website",
      icon: ShoppingCart,
      desc: "Create conversion-focused online stores with intuitive navigation, product management and mobile-friendly shopping experiences.",
      link: "/ecommerce-website"
    }
  ];

  return (
    <>
      <SEO 
        title="Our Services" 
        description="Explore Webwizia's digital marketing services including web design, SEO, and web development." 
      />
      
      {/* Hero / Breadcrumb */}
      <section className="bg-slate-900 py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 -ml-20 -mt-20 h-96 w-96 rounded-full bg-blue-900/50 blur-3xl"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl mb-4">Our Services</h1>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Services</span>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">What We Do</p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Comprehensive Digital Solutions
            </h2>
            <p className="mt-4 text-lg text-slate-600">
              We provide end-to-end digital services to help your business establish a strong online presence and drive sustainable growth.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <div key={service.id} className="group rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg hover:ring-blue-600/50">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                  <service.icon className="h-8 w-8" />
                </div>
                <h3 className="mb-4 text-2xl font-bold text-slate-900">{service.title}</h3>
                <p className="mb-8 text-slate-600 leading-relaxed">
                  {service.desc}
                </p>
                <Link to={service.link} className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700">
                  Explore {service.title} <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
