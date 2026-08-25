import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Heart, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SEO } from "@/components/ui/SEO";

export function About() {
  return (
    <>
      <SEO 
        title="About Us" 
        description="Learn more about Webwizia, a leading digital marketing agency focused on web design, SEO, and development." 
      />
      
      {/* 1. Hero / Breadcrumb */}
      <section className="bg-slate-900 py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-blue-900/50 blur-3xl"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl mb-4">About Webwizia</h1>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">About Us</span>
          </div>
        </div>
      </section>

      {/* 2. Who We Are */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="relative">
              <div className="rounded-2xl bg-slate-50 p-2 ring-1 ring-slate-900/5">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Webwizia Agency Team"
                  className="rounded-xl object-cover h-[450px] w-full"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-2xl bg-blue-600 p-8 shadow-xl text-white hidden md:block">
                <p className="text-4xl font-extrabold mb-1">10+</p>
                <p className="text-sm font-medium uppercase tracking-wider text-blue-100">Years of Excellence</p>
              </div>
            </div>
            <div className="lg:pl-8">
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Who We Are</p>
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
                We Are Webwizia
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Webwizia is a creative digital agency committed to helping businesses build a powerful online presence. We combine strategy, creativity, and technology to deliver exceptional digital experiences.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Our team of experienced web designers, developers, and SEO specialists work closely with clients to understand their unique goals and deliver tailor-made solutions that drive measurable growth.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Experienced & Skilled Team",
                  "Customer-Centric Approach",
                  "High-Quality Digital Solutions",
                  "Results That Drive Growth"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="h-5 w-5 text-blue-600" /> {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact">
                <Button>Get in Touch</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3, 4, 5. Mission, Vision, Values */}
      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Target className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-slate-900">Our Mission</h3>
              <p className="text-slate-600 leading-relaxed">
                To empower businesses of all sizes with cutting-edge digital solutions that enhance their online visibility, streamline their operations, and maximize their revenue potential.
              </p>
            </div>
            
            <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Eye className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-slate-900">Our Vision</h3>
              <p className="text-slate-600 leading-relaxed">
                To be the most trusted and innovative digital marketing agency, recognized globally for delivering transformative web experiences and sustainable growth for our clients.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 text-center">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="mb-4 text-xl font-bold text-slate-900">Our Values</h3>
              <p className="text-slate-600 leading-relaxed">
                Integrity, transparency, and continuous innovation. We believe in building long-term partnerships with our clients based on trust, mutual respect, and shared success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Why Choose Us (Reused similar to Home, varying slightly) */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Why Choose Us</p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              We Build Solutions That Drive Real Results
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-4">
            {[
              { title: "Creative Ideas", desc: "Unique and modern solutions tailored for your business." },
              { title: "Quality Work", desc: "We deliver high-quality work that exceeds expectations." },
              { title: "On-Time Delivery", desc: "We respect deadlines and deliver projects on time." },
              { title: "24/7 Support", desc: "We are always here to support your business." }
            ].map((feature, idx) => (
              <div key={idx} className="text-center p-6 rounded-2xl border border-slate-100 hover:border-blue-100 bg-white hover:shadow-md transition-all">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CTA */}
      <section className="bg-blue-600 py-20 relative overflow-hidden">
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
            Contact us today to discuss your ideas and discover how Webwizia can help you achieve your digital goals.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-50 border-none w-full sm:w-auto shadow-lg">
              Contact Webwizia
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}

