import React from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SEO } from "@/components/ui/SEO";

const serviceData = {
  "/web-designing": {
    title: "Web Designing Services",
    subtitle: "Professional Web Design",
    desc: "Create modern, responsive and user-friendly websites that represent the brand professionally and provide an excellent user experience.",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    features: [
      "Responsive Web Design",
      "UI/UX Optimization",
      "Mobile-First Approach",
      "Conversion-Focused Layouts",
      "SEO-Friendly Structure",
      "Custom Brand Identity"
    ]
  },
  "/seo-services": {
    title: "SEO Services",
    subtitle: "Search Engine Optimization",
    desc: "Help businesses improve search engine visibility, organic traffic and online discoverability through ethical and sustainable SEO strategies.",
    image: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    features: [
      "Technical SEO Audits",
      "On-Page Optimization",
      "Off-Page Link Building",
      "Local SEO Strategies",
      "Keyword Research & Strategy",
      "Competitor Analysis"
    ]
  },
  "/website-development": {
    title: "Website Development",
    subtitle: "Custom Web Solutions",
    desc: "Build fast, secure, responsive and scalable websites using modern web development practices tailored to your specific needs.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    features: [
      "Custom Website Development",
      "CMS Development (WordPress, etc.)",
      "Performance Optimization",
      "API Integrations",
      "Robust Security Practices",
      "Ongoing Maintenance"
    ]
  },
  "/ecommerce-website": {
    title: "E-Commerce Website Development",
    subtitle: "Online Store Solutions",
    desc: "Create conversion-focused online stores with intuitive navigation, product management and mobile-friendly shopping experiences.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    features: [
      "Custom Online Store Development",
      "Seamless Checkout Experience",
      "Secure Payment Gateway Integration",
      "Inventory & Product Management",
      "Mobile-Optimized Shopping",
      "Speed & Conversion Optimization"
    ]
  }
};

export function ServiceDetail() {
  const location = useLocation();
  const service = serviceData[location.pathname as keyof typeof serviceData];

  if (!service) {
    return <div>Service not found</div>;
  }

  return (
    <>
      <SEO 
        title={service.title} 
        description={service.desc} 
      />
      
      {/* Hero / Breadcrumb */}
      <section className="bg-slate-900 py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-blue-900/50 blur-3xl"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl mb-4">{service.title}</h1>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <span>/</span>
            <span className="text-white">{service.subtitle}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">{service.subtitle}</p>
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
                Why Professional {service.subtitle} Matters
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                {service.desc}
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                In today's digital landscape, relying on subpar solutions is not an option. We ensure that our services are aligned with your business goals, providing a solid foundation for growth and success. Our approach focuses on delivering results that matter.
              </p>
              
              <h3 className="text-xl font-bold text-slate-900 mb-4">Core Features & Benefits</h3>
              <ul className="grid sm:grid-cols-2 gap-4 mb-8">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact">
                <Button>Request a Consultation</Button>
              </Link>
            </div>
            
            <div className="relative lg:pl-8">
              <div className="rounded-2xl bg-slate-50 p-2 ring-1 ring-slate-900/5">
                <img
                  src={service.image}
                  alt={service.title}
                  className="rounded-xl object-cover h-[500px] w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process / CTA */}
      <section className="bg-slate-50 py-20 border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss your {service.subtitle.toLowerCase()} requirements and let us help you achieve your business goals.
          </p>
          <Link to="/contact">
            <Button size="lg">Get a Free Quote</Button>
          </Link>
        </div>
      </section>
    </>
  );
}
