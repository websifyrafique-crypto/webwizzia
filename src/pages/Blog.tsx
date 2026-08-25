import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, User } from "lucide-react";
import { SEO } from "@/components/ui/SEO";

export function Blog() {
  const posts = [
    { 
      id: 1,
      title: "How Professional Web Design Can Help Your Business Grow", 
      cat: "Web Design", 
      date: "Oct 12, 2026", 
      author: "Admin",
      excerpt: "Discover the tangible impact a professionally designed website can have on your brand perception, user engagement, and bottom line.",
      img: "https://images.unsplash.com/photo-1507238692062-5e042208117c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 2,
      title: "Why SEO Is Important for Small Businesses", 
      cat: "SEO", 
      date: "Oct 05, 2026", 
      author: "Admin",
      excerpt: "Learn why search engine optimization is no longer optional for small businesses looking to compete in today's digital marketplace.",
      img: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 3,
      title: "Website Development Trends Businesses Should Know", 
      cat: "Development", 
      date: "Sep 28, 2026", 
      author: "Admin",
      excerpt: "Stay ahead of the curve by understanding the latest website development trends, from AI integration to headless architecture.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 4,
      title: "How to Build a Successful E-Commerce Website", 
      cat: "E-Commerce", 
      date: "Sep 20, 2026", 
      author: "Admin",
      excerpt: "A comprehensive guide to planning, designing, and launching an e-commerce website that attracts customers and drives sales.",
      img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 5,
      title: "On-Page SEO: A Complete Guide for Beginners", 
      cat: "SEO", 
      date: "Sep 15, 2026", 
      author: "Admin",
      excerpt: "Master the fundamentals of on-page SEO. Learn how to optimize your content, meta tags, and site structure for better rankings.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
    },
    { 
      id: 6,
      title: "How Website Speed Affects User Experience and SEO", 
      cat: "Development", 
      date: "Sep 08, 2026", 
      author: "Admin",
      excerpt: "Understand the critical relationship between your website's loading speed, user retention, and search engine visibility.",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
    }
  ];

  return (
    <>
      <SEO 
        title="Blog" 
        description="Read the latest digital marketing insights, web design tips, and SEO strategies on the Webwizia blog." 
      />
      
      {/* Hero / Breadcrumb */}
      <section className="bg-slate-900 py-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-blue-900/50 blur-3xl"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl mb-4">Our Blog</h1>
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-400">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <span className="text-white">Blog</span>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="bg-slate-50 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.id} className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-all hover:shadow-lg flex flex-col">
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img src={post.img} alt={post.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-4 left-4 rounded-full bg-blue-600 px-3 py-1 text-xs font-bold text-white">
                    {post.cat}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-4 mb-4 text-xs font-medium text-slate-500">
                    <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {post.date}</span>
                    <span className="flex items-center gap-1"><User className="h-3.5 w-3.5" /> {post.author}</span>
                  </div>
                  <h2 className="mb-4 text-xl font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">
                    <Link to="/blog">{post.title}</Link>
                  </h2>
                  <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-4 border-t border-slate-100">
                    <Link to="/blog" className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700">
                      Read More <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

