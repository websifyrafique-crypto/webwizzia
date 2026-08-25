import React from "react";
import { useLocation } from "react-router-dom";
import { SEO } from "@/components/ui/SEO";

export function Legal() {
  const location = useLocation();
  let title = "Legal";
  
  if (location.pathname === "/privacy-policy") title = "Privacy Policy";
  else if (location.pathname === "/terms") title = "Terms & Conditions";
  else if (location.pathname === "/disclaimer") title = "Disclaimer";

  return (
    <>
      <SEO 
        title={title} 
        description={`Read the ${title.toLowerCase()} for Webwizia.`} 
      />
      <section className="bg-slate-900 py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-blue-900/50 blur-3xl"></div>
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl mb-4">{title}</h1>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-slate-600">
          <p className="text-xl font-medium text-slate-900 mb-8">
            This is a placeholder for the {title.toLowerCase()}. Please consult with a legal professional to ensure your policies meet all relevant regulations and requirements.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Introduction</h2>
          <p className="mb-6 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">2. Information Collection</h2>
          <p className="mb-6 leading-relaxed">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">3. Usage of Information</h2>
          <p className="mb-6 leading-relaxed">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">4. Contact Us</h2>
          <p className="mb-6 leading-relaxed">
            If you have any questions about this {title.toLowerCase()}, please contact us at info@webwizia.com.
          </p>
        </div>
      </section>
    </>
  );
}
