import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Monitor, Search, Code, ShoppingCart, CheckCircle2, BarChart3, Users, Star, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SEO } from "@/components/ui/SEO";

export function Home() {
  return (
    <>
      <SEO 
        title="Web Design, SEO & Website Development Agency" 
        description="Webwizia provides professional web design, SEO, website development and e-commerce solutions to help businesses build a stronger online presence." 
      />
      
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-slate-50 pt-16 md:pt-24 lg:pt-32 pb-16 lg:pb-32">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 rounded-full bg-slate-200/50 blur-3xl"></div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Grow Your Business With Powerful <span className="text-blue-600">Digital Solutions</span>
              </h1>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                Webwizia creates high-performing websites, SEO strategies and e-commerce solutions designed to help businesses build a stronger online presence and generate more opportunities.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link to="/contact">
                  <Button size="lg" className="w-full sm:w-auto">
                    Get a Free Quote
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Explore Our Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative lg:ml-auto">
              <div className="relative rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-slate-900/10">
                <img
                  src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Digital Growth and Website Development"
                  className="rounded-xl object-cover shadow-sm h-[300px] sm:h-[400px] w-full"
                />
                {/* Floating elements for visual interest */}
                <div className="absolute -left-8 top-12 rounded-xl bg-white p-4 shadow-xl ring-1 ring-slate-900/5 hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                      <BarChart3 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Traffic Growth</p>
                      <p className="text-sm font-bold text-slate-900">+145%</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -right-8 bottom-12 rounded-xl bg-white p-4 shadow-xl ring-1 ring-slate-900/5 hidden sm:block">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-500">Project Status</p>
                      <p className="text-sm font-bold text-slate-900">Completed</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST / STATS SECTION */}
      <section className="bg-white py-12 border-b border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4 divide-x divide-slate-100">
            <div className="flex flex-col items-center text-center px-4">
              <span className="text-3xl font-extrabold text-blue-600 md:text-4xl">100+</span>
              <span className="mt-2 text-sm font-medium text-slate-500 uppercase tracking-wide">Projects Completed</span>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <span className="text-3xl font-extrabold text-blue-600 md:text-4xl">50+</span>
              <span className="mt-2 text-sm font-medium text-slate-500 uppercase tracking-wide">Happy Clients</span>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <span className="text-3xl font-extrabold text-blue-600 md:text-4xl">4+</span>
              <span className="mt-2 text-sm font-medium text-slate-500 uppercase tracking-wide">Core Services</span>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <span className="text-3xl font-extrabold text-blue-600 md:text-4xl">95%</span>
              <span className="mt-2 text-sm font-medium text-slate-500 uppercase tracking-wide">Client Satisfaction</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="rounded-2xl bg-slate-50 p-2 ring-1 ring-slate-900/5">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                  alt="Webwizia Team Collaborating"
                  className="rounded-xl object-cover h-[400px] w-full"
                />
              </div>
            </div>
            <div className="order-1 lg:order-2 lg:pl-8">
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">About Us</p>
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
                Your Partner for Smarter Digital Growth
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                Webwizia helps businesses establish and improve their online presence through professional website design, website development, SEO and e-commerce solutions.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                We focus on business growth, user experience, and search visibility. Our team builds responsive, performance-optimized digital assets that convert visitors into loyal customers.
              </p>
              <Link to="/about-us">
                <Button variant="secondary" className="group">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OUR SERVICES SECTION */}
      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Our Services</p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Powerful Services to Grow Your Business
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {/* Service 1 */}
            <div className="group rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md hover:ring-blue-600/50">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                <Monitor className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Web Designing</h3>
              <p className="mb-6 text-sm text-slate-600 leading-relaxed">
                Create modern, responsive and user-friendly websites that represent the brand professionally and provide an excellent user experience.
              </p>
              <Link to="/web-designing" className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700">
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* Service 2 */}
            <div className="group rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md hover:ring-blue-600/50">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                <Search className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">SEO Services</h3>
              <p className="mb-6 text-sm text-slate-600 leading-relaxed">
                Help businesses improve search engine visibility, organic traffic and online discoverability through ethical and sustainable SEO strategies.
              </p>
              <Link to="/seo-services" className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700">
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* Service 3 */}
            <div className="group rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md hover:ring-blue-600/50">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                <Code className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">Website Development</h3>
              <p className="mb-6 text-sm text-slate-600 leading-relaxed">
                Build fast, secure, responsive and scalable websites using modern web development practices tailored to your specific needs.
              </p>
              <Link to="/website-development" className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700">
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {/* Service 4 */}
            <div className="group rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-md hover:ring-blue-600/50">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                <ShoppingCart className="h-7 w-7" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-slate-900">E-Commerce Website</h3>
              <p className="mb-6 text-sm text-slate-600 leading-relaxed">
                Create conversion-focused online stores with intuitive navigation, product management and mobile-friendly shopping experiences.
              </p>
              <Link to="/ecommerce-website" className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700">
                Learn More <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE WEBWIZIA */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Why Us</p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Why Choose Webwizia?
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Modern & Responsive Design", desc: "We craft visually stunning websites that look and function perfectly on all devices, from mobile phones to large desktop screens." },
              { title: "SEO-Friendly Development", desc: "Our websites are built from the ground up with technical SEO best practices, ensuring better visibility on search engines." },
              { title: "Performance-Focused", desc: "Fast-loading websites that provide exceptional user experiences and improve conversion rates and search rankings." },
              { title: "User-Centered Experience", desc: "We design intuitive interfaces focused on guiding your visitors seamlessly toward your desired business goals." },
              { title: "Business-Focused Solutions", desc: "Every digital strategy we implement is tied directly to generating leads, sales, and tangible business growth." },
              { title: "Reliable Support", desc: "We offer ongoing maintenance and dedicated support to keep your digital assets secure, updated, and performing." }
            ].map((feature, idx) => (
              <div key={idx} className="flex gap-4 p-6 rounded-2xl border border-slate-100 hover:border-blue-100 bg-white hover:bg-slate-50 transition-colors">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR PROCESS */}
      <section className="bg-slate-900 py-20 lg:py-28 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-bold tracking-widest text-blue-400 uppercase mb-3">How We Work</p>
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Our 4-Step Process
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-4 relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-slate-800" />
            
            {[
              { num: "01", title: "Discover", desc: "Understand the client's business, goals, audience and requirements." },
              { num: "02", title: "Plan", desc: "Develop the project strategy, structure and implementation roadmap." },
              { num: "03", title: "Build", desc: "Design and develop the website or digital solution with precision." },
              { num: "04", title: "Grow", desc: "Optimize performance, SEO and user experience for continuous growth." }
            ].map((step, idx) => (
              <div key={idx} className="relative text-center">
                <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-slate-900 bg-blue-600 shadow-xl z-10 relative">
                  <span className="text-2xl font-bold text-white">{step.num}</span>
                </div>
                <h3 className="mb-3 text-xl font-bold text-white">{step.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed max-w-[250px] mx-auto">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. PORTFOLIO SECTION */}
      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Our Work</p>
              <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Our Recent Projects
              </h2>
            </div>
            <Link to="/contact">
              <Button variant="outline">View All Projects</Button>
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              { img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "TechNova Corporate", category: "Website Development" },
              { img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "StyleHub Store", category: "E-Commerce" },
              { img: "https://images.unsplash.com/photo-1555421689-d68471e189f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80", title: "Local Biz Boost", category: "SEO Services" }
            ].map((item, idx) => (
              <div key={idx} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg">
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={item.img} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-slate-900/0 transition-colors group-hover:bg-slate-900/20" />
                </div>
                <div className="p-6">
                  <p className="mb-2 text-xs font-semibold text-blue-600 uppercase tracking-wider">{item.category}</p>
                  <h3 className="mb-4 text-xl font-bold text-slate-900">{item.title}</h3>
                  <Link to="/contact" className="inline-flex items-center text-sm font-medium text-slate-600 hover:text-blue-600">
                    View Project <ArrowUpRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIAL SECTION */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Testimonials</p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { name: "Ali Raza", role: "CEO, TechStore", review: "Webwizia transformed our online presence. Their team is professional, creative and delivers outstanding results." },
              { name: "Sana Khan", role: "Marketing Manager", review: "Excellent communication and amazing support. Our website traffic increased significantly after SEO work." },
              { name: "Usman Malik", role: "Founder, Trendify", review: "The e-commerce website they built for us is fast, secure and user-friendly. Highly recommended!" }
            ].map((testimonial, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
                <div className="flex gap-1 mb-6 text-amber-400">
                  {[...Array(5)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>
                <p className="mb-8 text-slate-600 italic leading-relaxed">"{testimonial.review}"</p>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA SECTION */}
      <section className="bg-blue-600 py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-blue-500/50 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-96 w-96 rounded-full bg-blue-700/50 blur-3xl"></div>
        
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl mb-6">
            Ready to Build Your Digital Success?
          </h2>
          <p className="text-lg text-blue-100 mb-10 max-w-2xl mx-auto">
            Let's turn your ideas into a powerful digital experience that helps your business grow.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-50 border-none w-full sm:w-auto shadow-lg">
                Get a Free Quote
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10 w-full sm:w-auto">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. BLOG SECTION */}
      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-bold tracking-widest text-blue-600 uppercase mb-3">Latest Insights</p>
            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Latest From Our Blog
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: "How Professional Web Design Can Help Your Business Grow", cat: "Web Design", date: "Oct 12, 2026", img: "https://images.unsplash.com/photo-1507238692062-5e042208117c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
              { title: "Why SEO Is Important for Small Businesses", cat: "SEO", date: "Oct 05, 2026", img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" },
              { title: "Website Development Trends Businesses Should Know", cat: "Development", date: "Sep 28, 2026", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }
            ].map((post, idx) => (
              <div key={idx} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg flex flex-col">
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img src={post.img} alt={post.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                    {post.cat}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="mb-2 text-sm text-slate-500">{post.date}</p>
                  <h3 className="mb-4 text-xl font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                    <Link to="/blog">{post.title}</Link>
                  </h3>
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <Link to="/blog" className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700">
                      Read More <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

