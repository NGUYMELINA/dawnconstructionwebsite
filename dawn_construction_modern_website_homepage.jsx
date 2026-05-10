// DEPLOYMENT GUIDE
// 1. Create a GitHub account: https://github.com
// 2. Create a Vercel account: https://vercel.com
// 3. Create a new repository named: dawn-construction-site
// 4. Upload this file as: app/page.tsx (Next.js) or src/App.jsx (Vite React)
// 5. Deploy the repository through Vercel
// 6. Connect your domain in Vercel > Settings > Domains
//
// RECOMMENDED FREE STACK
// - Hosting: Vercel
// - Email: Google Workspace
// - CRM: Builder Prime
// - Analytics: Google Analytics
//
// SUGGESTED ADDITIONAL PAGES
// - Kitchen Remodeling
// - Bathroom Renovation
// - Deck Construction
// - Roofing & Exterior
// - Financing
// - Careers
// - Contact Us
//
// RECOMMENDED PROJECT STRUCTURE
// /app
//   page.tsx
// /public
//   logo.png
// /styles
//   globals.css
// package.json
// next.config.js
// tailwind.config.js

export default function DawnConstructionWebsite() {
  const services = [
    {
      title: 'Kitchen Remodeling',
      description: 'Modern kitchen renovations designed for functionality, beauty, and long-term value.',
    },
    {
      title: 'Bathroom Renovations',
      description: 'Luxury bathroom upgrades with custom finishes and high-quality craftsmanship.',
    },
    {
      title: 'Decks & Outdoor Living',
      description: 'Custom decks, patios, and outdoor spaces built for entertaining and relaxation.',
    },
    {
      title: 'Full Home Remodeling',
      description: 'Complete interior and exterior transformations tailored to your vision.',
    },
  ];

  const projects = [
    'Luxury Kitchen Remodel',
    'Modern Bathroom Renovation',
    'Custom Outdoor Deck',
    'Whole Home Transformation',
  ];

  const testimonials = [
    {
      name: 'Sarah M.',
      text: 'Professional, fast, and incredible attention to detail. Our remodel turned out even better than expected.',
    },
    {
      name: 'James R.',
      text: 'Excellent communication from start to finish. Highly recommend Dawn Construction.',
    },
    {
      name: 'Emily T.',
      text: 'The team was organized, clean, and delivered a beautiful final product on schedule.',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/mnt/data/offical logo.png"
                alt="Dawn Construction Logo"
                className="h-14 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-slate-500">
              Remodeling • Renovation • Outdoor Living
            </p>
          </div>

          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#services" className="hover:text-[#E5A628] transition">Services</a>
            <a href="#projects" className="hover:text-[#E5A628] transition">Projects</a>
            <a href="#reviews" className="hover:text-[#E5A628] transition">Reviews</a>
            <a href="#contact" className="hover:text-[#E5A628] transition">Contact</a>
          </nav>

          <button className="bg-[#E5A628] hover:bg-[#f0bc4c] text-slate-900 font-semibold px-5 py-2 rounded-2xl shadow-sm transition">
            Free Estimate
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#061838] text-white">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center" />

        <div className="relative max-w-7xl mx-auto px-6 py-28 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <div className="inline-flex items-center rounded-full bg-[#E5A628]/20 border border-yellow-400/40 px-4 py-2 text-sm text-[#f0bc4c] mb-6">
              Licensed • Bonded • Insured
            </div>

            <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6">
              Building Beautiful Spaces That Last
            </h2>

            <p className="text-lg text-slate-300 leading-relaxed mb-8 max-w-xl">
              Premium Washington State remodeling and construction services featuring luxury home inspiration, custom renovations, and high-end craftsmanship designed to elevate your property and increase long-term value.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-[#E5A628] text-slate-900 hover:bg-[#f0bc4c] font-semibold px-7 py-4 rounded-2xl transition shadow-lg">
                Schedule Consultation
              </button>

              <button className="border border-white/30 hover:bg-white/10 px-7 py-4 rounded-2xl transition">
                View Projects
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-5">
            <div className="bg-white/10 backdrop-blur p-6 rounded-3xl border border-white/10">
              <h3 className="text-4xl font-black text-[#f0bc4c]">250+</h3>
              <p className="text-slate-300 mt-2">Completed Projects</p>
            </div>

            <div className="bg-white/10 backdrop-blur p-6 rounded-3xl border border-white/10 mt-12">
              <h3 className="text-4xl font-black text-[#f0bc4c]">5★</h3>
              <p className="text-slate-300 mt-2">Client Satisfaction</p>
            </div>

            <div className="bg-white/10 backdrop-blur p-6 rounded-3xl border border-white/10">
              <h3 className="text-4xl font-black text-[#f0bc4c]">10+</h3>
              <p className="text-slate-300 mt-2">Years Experience</p>
            </div>

            <div className="bg-white/10 backdrop-blur p-6 rounded-3xl border border-white/10 mt-12">
              <h3 className="text-4xl font-black text-[#f0bc4c]">24/7</h3>
              <p className="text-slate-300 mt-2">Fast Communication</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-[#E5A628] font-semibold uppercase tracking-wider mb-3">
              Our Services
            </p>
            <h3 className="text-4xl font-black mb-5">
              Remodeling & Construction Solutions
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              From kitchens and bathrooms to full home transformations, we deliver quality craftsmanship with professional project management.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-7 shadow-sm hover:shadow-xl transition border border-slate-100"
              >
                <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center mb-5 text-2xl">
                  🔨
                </div>

                <h4 className="text-xl font-bold mb-3">
                  {service.title}
                </h4>

                <p className="text-slate-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row justify-between gap-8 items-end mb-14">
            <div>
              <p className="text-[#E5A628] font-semibold uppercase tracking-wider mb-3">
                Recent Work
              </p>
              <h3 className="text-4xl font-black">
                Featured Projects
              </h3>
            </div>

            <button className="border border-slate-300 hover:border-[#E5A628] hover:text-[#E5A628] px-6 py-3 rounded-2xl transition font-medium">
              View Full Portfolio
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-3xl bg-slate-100 relative h-80"
              >
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1613977257365-aaae5a9817ff?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center group-hover:scale-105 transition duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <div className="absolute bottom-0 p-6 text-white">
                  <h4 className="text-xl font-bold mb-2">{project}</h4>
                  <p className="text-sm text-slate-200">
                    High-end craftsmanship and professional execution.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#061838] text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <p className="text-yellow-400 font-semibold uppercase tracking-wider mb-4">
            Ready To Start?
          </p>

          <h3 className="text-5xl font-black mb-6 leading-tight">
            Get Your Free Project Estimate Today
          </h3>

          <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Tell us about your project and our team will reach out to discuss your goals, timeline, and next steps.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-[#E5A628] hover:bg-[#f0bc4c] text-slate-900 px-8 py-4 rounded-2xl font-semibold transition shadow-lg">
              Book Consultation
            </button>

            <button className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-2xl transition">
              Call Now
            </button>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-[#E5A628] font-semibold uppercase tracking-wider mb-3">
              Client Reviews
            </p>

            <h3 className="text-4xl font-black mb-5">
              Trusted By Homeowners
            </h3>

            <p className="text-slate-600 text-lg">
              We pride ourselves on communication, craftsmanship, and delivering exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((review, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
              >
                <div className="text-[#E5A628] text-xl mb-5">★★★★★</div>

                <p className="text-slate-600 leading-relaxed mb-6">
                  “{review.text}”
                </p>

                <div>
                  <p className="font-bold">{review.name}</p>
                  <p className="text-sm text-slate-500">Verified Client</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="text-[#E5A628] font-semibold uppercase tracking-wider mb-3">
              Contact Us
            </p>

            <h3 className="text-4xl font-black mb-6">
              Let’s Build Something Great Together
            </h3>

            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Reach out today to discuss your remodeling or construction project. We’ll help guide you through the process from planning to completion.
            </p>

            <div className="space-y-5 text-slate-700">
              <div>
                <p className="font-semibold">Phone</p>
                <p>(206) 440-6558</p>
              </div>

              <div>
                <p className="font-semibold">Email</p>
                <p>info@dawnconstruction.com</p>
              </div>

              <div>
                <p className="font-semibold">Service Area</p>
                <p>Washington State & Surrounding Areas</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm">
            <div className="grid gap-5">
              <input
                className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-[#E5A628]"
                placeholder="Full Name"
              />

              <input
                className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-[#E5A628]"
                placeholder="Phone Number"
              />

              <input
                className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-[#E5A628]"
                placeholder="Email Address"
              />

              <textarea
                rows={5}
                className="w-full rounded-2xl border border-slate-200 px-5 py-4 outline-none focus:ring-2 focus:ring-[#E5A628]"
                placeholder="Tell us about your project"
              />

              <button className="bg-[#061838] hover:bg-[#0a234f] text-white font-semibold py-4 rounded-2xl transition">
                Request Free Estimate
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#041126] text-slate-400 py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-6 items-center">
          <div>
            <h4 className="text-white font-bold text-xl">
              Dawn Construction
            </h4>
            <p className="text-sm mt-2">
              Quality craftsmanship built for lasting value.
            </p>
          </div>

          <div className="flex gap-6 text-sm">
            <a href="#services" className="hover:text-white transition">Services</a>
            <a href="#projects" className="hover:text-white transition">Projects</a>
            <a href="#reviews" className="hover:text-white transition">Reviews</a>
            <a href="#contact" className="hover:text-white transition">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
