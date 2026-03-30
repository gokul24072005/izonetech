import { motion } from "framer-motion";
import { Building2, Users, Globe, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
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

const statsData = [
  { Icon: Building2, target: 500, suffix: "+", label: "Clients Served",    color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/25" },
  { Icon: Users,     target: 50,  suffix: "M+",label: "Users Reached",    color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/25" },
  { Icon: Globe,     target: 25,  suffix: "+", label: "Countries",         color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/25" },
  { Icon: Award,     target: 99,  suffix: "%", label: "Satisfaction Rate", color: "text-fuchsia-400", bg: "bg-fuchsia-500/10 border-fuchsia-500/25" },
];

const container = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

function useCountUp(target, active, duration = 1400) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    setCount(0);
    let start = 0;
    const step = Math.ceil(target / (duration / 16));
    const t = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(t); }
      else setCount(start);
    }, 16);
    return () => clearInterval(t);
  }, [active, target]);
  return count;
}

function StatCard({ Icon, target, suffix, label, color, bg, i }) {
  const [active, setActive] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setActive(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const count = useCountUp(target, active);

  const glows   = ["shadow-indigo-500/30",  "shadow-violet-500/30",  "shadow-purple-500/30",  "shadow-fuchsia-500/30"];
  const rings   = ["ring-indigo-500/40",    "ring-violet-500/40",    "ring-purple-500/40",    "ring-fuchsia-500/40"];
  const pulses  = ["bg-indigo-500",         "bg-violet-500",         "bg-purple-500",         "bg-fuchsia-500"];
  const lines   = ["from-indigo-500",       "from-violet-500",       "from-purple-500",       "from-fuchsia-500"];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85, y: 40 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ delay: i * 0.12, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`group relative rounded-2xl border border-border/30 bg-card overflow-hidden cursor-default shadow-xl ${glows[i]}`}
    >
      {/* animated gradient sweep on hover */}
      <motion.div
        initial={{ x: "-100%" }}
        whileHover={{ x: "100%" }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className={`absolute inset-0 bg-gradient-to-r ${lines[i]}/10 via-transparent to-transparent pointer-events-none`}
      />

      {/* left colour bar */}
      <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${lines[i]} to-transparent`} />

      <div className="relative z-10 p-5 sm:p-6 flex items-center gap-5">
        {/* icon with pulse ring */}
        <div className="relative shrink-0">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
            className={`absolute inset-0 rounded-2xl ring-2 ${rings[i]} opacity-50`}
          />
          <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${bg}`}>
            <Icon className={`w-7 h-7 ${color}`} />
          </div>
          {/* pulse dot */}
          <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${pulses[i]} animate-ping opacity-60`} />
          <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${pulses[i]}`} />
        </div>

        {/* text */}
        <div className="min-w-0">
          <motion.p
            className={`text-3xl sm:text-4xl font-black leading-none tracking-tight ${color}`}
          >
            {count}{suffix}
          </motion.p>
          <p className="text-muted-foreground text-xs font-semibold tracking-widest uppercase mt-1.5">{label}</p>
          {/* animated progress bar */}
          <div className="mt-2 h-0.5 w-full bg-border/30 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={active ? { width: "100%" } : { width: 0 }}
              transition={{ duration: 1.4, delay: i * 0.12, ease: "easeOut" }}
              className={`h-full bg-gradient-to-r ${lines[i]} to-transparent rounded-full`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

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
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {statsData.map((s, i) => (
              <StatCard key={i} {...s} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Valued Partners */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              Our Valued <span className="gradient-text">Partners</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base">
              From startups to enterprises, we've helped businesses across industries achieve their digital goals.
            </p>
          </motion.div>

          <motion.div variants={container} initial="hidden" whileInView="visible" viewport={{ once: false }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {normalizedClients.map((client, i) => (
              <motion.div key={client.id ?? i} variants={item}
                className="group relative rounded-2xl border border-border/40 bg-card/80 backdrop-blur-xl p-5 sm:p-6 flex flex-col overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
              >
                {/* top accent on hover */}
                <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-primary/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-center" />
                {/* subtle gradient bg */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/4 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative z-10 flex flex-col h-full">
                  {client.image ? (
                    <img src={client.image} alt={client.name} className="w-14 h-14 rounded-xl object-cover mb-4 border border-primary/20" />
                  ) : (
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/10 border border-primary/25 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-lg font-extrabold text-primary">
                        {(client.logo || client.name?.[0] || "C").toString().slice(0, 2).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <h3 className="font-bold text-sm text-foreground mb-1 group-hover:text-primary transition-colors">{client.name}</h3>
                  {client.industry && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-semibold mb-2 w-fit">
                      {client.industry}
                    </span>
                  )}
                  {client.description && <p className="text-muted-foreground text-xs leading-relaxed mt-auto pt-2">{client.description}</p>}
                </div>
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
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }}>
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
                  viewport={{ once: false }}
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
          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: false }}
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
