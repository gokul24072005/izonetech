import { motion } from "framer-motion";
import { Building2, Users, Globe, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import Layout from "@/components/Layout";
import { useAdmin } from "@/context/AdminContext";
import TestimonialCard from "@/components/ui/TestimonialCard";

const fallbackClients = [
  { name: "TechCorp Industries", logo: "TC", industry: "Technology", description: "Enterprise software solutions and digital transformation." },
  { name: "Global Finance Ltd", logo: "GF", industry: "Finance", description: "Secure banking and financial services platform." },
  { name: "HealthCare Plus", logo: "HC", industry: "Healthcare", description: "Patient management and telemedicine solutions." },
  { name: "EduLearn Academy", logo: "EL", industry: "Education", description: "Online learning platform and student management." },
  { name: "RetailMax Stores", logo: "RM", industry: "Retail", description: "E-commerce and inventory management systems." },
  { name: "GreenEnergy Co", logo: "GE", industry: "Energy", description: "Smart grid and renewable energy solutions." },
  { name: "MediaHub Network", logo: "MH", industry: "Media", description: "Content management and streaming platform." },
  { name: "LogiTrans Solutions", logo: "LT", industry: "Logistics", description: "Fleet management and supply chain optimization." },
];

const stats = [
  { icon: <Building2 className="w-8 h-8" />, value: "500+", label: "Clients Served" },
  { icon: <Users className="w-8 h-8" />, value: "50M+", label: "Users Reached" },
  { icon: <Globe className="w-8 h-8" />, value: "25+", label: "Countries" },
  { icon: <Award className="w-8 h-8" />, value: "99%", label: "Satisfaction Rate" },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

const CARD_W = 320; // px — fixed card width for scroll calc

const Clients = () => {
  const { clients: adminClients, testimonials: adminTestimonials } = useAdmin();
  const scrollRef = useRef(null);
  const [scrollIdx, setScrollIdx] = useState(0);

  const displayClients = adminClients.length > 0 ? adminClients : fallbackClients;

  // Normalize admin client fields (admin saves companyName+icon, fallback uses name+logo+image)
  const normalizedClients = displayClients.map((c) => ({
    id: c.id,
    name: c.companyName || c.name || "",
    logo: c.logo || (c.companyName || c.name || "?")[0].toUpperCase(),
    image: c.icon || c.image || null,
    industry: c.industry || "",
    description: c.description || "",
  }));

  // Map admin testimonials to shared card shape
  const testimonials = adminTestimonials.map((t) => ({
    author: t.name,
    role: t.designation,
    quote: t.description,
    img: t.image || null,
    rating: t.rating ?? 5,
  }));

  const maxIdx = Math.max(0, testimonials.length - 1);

  const scrollTo = (dir) => {
    const next = Math.min(Math.max(scrollIdx + dir, 0), maxIdx);
    setScrollIdx(next);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: next * (CARD_W + 32), behavior: "smooth" });
    }
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 px-4 relative overflow-hidden min-h-svh flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="page-badge">Our Clients</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              Trusted by <span className="gradient-text">Industry Leaders</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              We're proud to partner with leading organizations across various industries to deliver exceptional digital solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
          >
            {stats.map((s, i) => (
              <motion.div key={i} variants={item} className="stat-card">
                <div className="text-primary mb-3 flex justify-center">{s.icon}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Valued Partners */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Our Valued <span className="gradient-text">Partners</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
              From startups to enterprises, we've helped businesses across industries achieve their digital goals.
            </p>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {normalizedClients.map((client, i) => (
              <motion.div key={client.id ?? i} variants={item}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="glass-card p-5 sm:p-6 group hover-glow cursor-pointer flex flex-col"
              >
                {client.image ? (
                  <img src={client.image} alt={client.name} className="w-14 h-14 rounded-xl object-cover mb-4 border border-primary/20" />
                ) : (
                  <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <span className="text-xl font-bold text-primary">
                      {(client.logo || client.name?.[0] || "C").toString().slice(0, 2).toUpperCase()}
                    </span>
                  </div>
                )}
                <h3 className="font-bold text-base text-foreground mb-1">{client.name}</h3>
                {client.industry && <p className="text-primary text-xs font-medium mb-2">{client.industry}</p>}
                {client.description && <p className="text-muted-foreground text-sm leading-relaxed">{client.description}</p>}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials — horizontal scroll carousel */}
      {testimonials.length > 0 && (
        <section className="section-padding relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-cyan-400/5 to-primary/10 pointer-events-none" />
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-teal-400/8 blur-3xl pointer-events-none" />

          <div className="container-custom relative z-10">
            {/* Header + nav buttons */}
            <div className="flex items-end justify-between mb-10 sm:mb-14">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <span className="section-label">Testimonials</span>
                <h2 className="section-title">
                  What Our <span className="gradient-text">Clients Say</span>
                </h2>
              </motion.div>

              {testimonials.length > 1 && (
                <div className="flex gap-2 shrink-0 ml-4">
                  <button
                    onClick={() => scrollTo(-1)}
                    disabled={scrollIdx === 0}
                    className="w-9 h-9 rounded-full glass-card border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all disabled:opacity-30"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() => scrollTo(1)}
                    disabled={scrollIdx === maxIdx}
                    className="w-9 h-9 rounded-full glass-card border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all disabled:opacity-30"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </div>

            {/* Scroll track */}
            <div
              ref={scrollRef}
              className="flex gap-8 overflow-x-auto pb-6 scroll-smooth scrollbar-hide"
            >
              {testimonials.map((t, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="shrink-0"
                  style={{ width: CARD_W }}
                >
                  <TestimonialCard t={t} avatarSize="lg" />
                </motion.div>
              ))}
            </div>

            {/* Dot indicators */}
            {testimonials.length > 1 && (
              <div className="flex justify-center gap-1.5 mt-4">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setScrollIdx(i); scrollRef.current?.scrollTo({ left: i * (CARD_W + 32), behavior: "smooth" }); }}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === scrollIdx ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/30"}`}
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="glass-card glow-border p-10 sm:p-14 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Growing List of Clients</h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8 text-sm sm:text-base">
                Let's discuss how we can help your business achieve its digital goals.
              </p>
              <a href="/contact"
                className="inline-flex items-center px-8 py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
              >
                Get Started Today
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Clients;
