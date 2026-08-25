import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SEO } from "@/components/ui/SEO";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    budget: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({
        name: "", email: "", phone: "", company: "", service: "", budget: "", message: ""
      });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <>
      <SEO 
        title="Contact Us" 
        description="Get in touch with Webwizia for your web design, SEO, and digital marketing needs." 
      />
      
      {/* Hero / Breadcrumb */}
      <section className="bg-slate-900 py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-blue-900/50 blur-3xl"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl mb-4">Contact Us</h1>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Contact Us</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          {/* Info Cards */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 text-center hover:shadow-md transition-shadow">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">Phone</h3>
              <p className="text-slate-600">+92 300 1234567</p>
            </div>
            
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 text-center hover:shadow-md transition-shadow">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">Email</h3>
              <p className="text-slate-600">info@webwizia.com</p>
            </div>
            
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 text-center hover:shadow-md transition-shadow">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">Location</h3>
              <p className="text-slate-600">123 Tech Blvd, Lahore, PK</p>
            </div>
            
            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200 text-center hover:shadow-md transition-shadow">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-slate-900">Business Hours</h3>
              <p className="text-slate-600">Mon - Fri: 9am to 6pm</p>
            </div>
          </div>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Form */}
            <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200 md:p-10">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Let's Talk About Your Project</h2>
              <p className="text-slate-600 mb-8">Send us a message and we'll get back to you within 24 hours.</p>
              
              {isSuccess && (
                <div className="mb-6 rounded-lg bg-green-50 p-4 text-green-800 ring-1 ring-green-200">
                  Thank you! Your message has been sent successfully. We'll be in touch soon.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-900">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-1 ring-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-900">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-1 ring-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-900">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-1 ring-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600"
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="mb-2 block text-sm font-medium text-slate-900">Company Name</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-1 ring-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div>
                    <label htmlFor="service" className="mb-2 block text-sm font-medium text-slate-900">Select Service *</label>
                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-1 ring-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="">Select a service</option>
                      <option value="Web Designing">Web Designing</option>
                      <option value="SEO Services">SEO Services</option>
                      <option value="Website Development">Website Development</option>
                      <option value="E-Commerce Website">E-Commerce Website</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="mb-2 block text-sm font-medium text-slate-900">Project Budget</label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-1 ring-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600"
                    >
                      <option value="">Select budget range</option>
                      <option value="< $1,000">Less than $1,000</option>
                      <option value="$1,000 - $5,000">$1,000 - $5,000</option>
                      <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                      <option value="$10,000+">$10,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-900">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-lg border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none ring-1 ring-slate-200 focus:bg-white focus:ring-2 focus:ring-blue-600 resize-none"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto flex items-center gap-2" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && <Send className="h-4 w-4" />}
                </Button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="rounded-2xl overflow-hidden bg-slate-200 ring-1 ring-slate-900/5 h-[400px] lg:h-auto min-h-[400px]">
              <iframe
                title="Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108848.47291122606!2d74.25418182740292!3d31.512683955740445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1714589000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

