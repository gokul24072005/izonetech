import { motion, AnimatePresence } from "framer-motion";
import { Building2, Users, Globe, Award, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect, useCallback } from "react";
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

      <div className="relative z-10 p-4 sm:p-6 flex items-center gap-3 sm:gap-5">
        {/* icon with pulse ring */}
        <div className="relative shrink-0">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
            className={`absolute inset-0 rounded-2xl ring-2 ${rings[i]} opacity-50`}
          />
          <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${bg}`}>
            <Icon className={`w-6 h-6 sm:w-7 sm:h-7 ${color}`} />
          </div>
          {/* pulse dot */}
          <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${pulses[i]} animate-ping opacity-60`} />
          <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${pulses[i]}`} />
        </div>

        {/* text */}
        <div className="min-w-0">
          <motion.p
            className={`text-2xl sm:text-4xl font-black leading-none tracking-tight ${color}`}
          >
            {count}{suffix}
          </motion.p>
          <p className="text-muted-foreground text-[11px] sm:text-xs font-semibold tracking-[0.16em] sm:tracking-widest uppercase mt-1.5">{label}</p>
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

const CARD_W = 480;

function TestimonialSection({ testimonials, scrollIdx, setScrollIdx, slideDir, setSlideDir, scrollTo, maxIdx }) {
  const sectionRef = useRef(null);
  const cursorRef = useRef(null);
  const [inside, setInside] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    const cursor = cursorRef.current;
    if (!el || !cursor) return;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      pos.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onEnter = () => setInside(true);
    const onLeave = () => setInside(false);

    const animate = () => {
      cursor.style.transform = `translate(${pos.current.x - 20}px, ${pos.current.y - 20}px)`;
      raf.current = requestAnimationFrame(animate);
    };
    raf.current = requestAnimationFrame(animate);

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden md:cursor-none">
      {/* custom cursor */}
      <div
        ref={cursorRef}
        className="pointer-events-none absolute top-0 left-0 z-50 transition-opacity duration-200"
        style={{ opacity: inside ? 1 : 0 }}
      >
        {/* outer ring */}
        <motion.div
          animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.2, 0.5] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 w-10 h-10 rounded-full border border-primary/60"
        />
        {/* inner dot */}
        <div className="w-10 h-10 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/40 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-primary" />
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-cyan-400/5 to-primary/10 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-teal-400/8 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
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

        <div className="overflow-hidden">
          <AnimatePresence mode="wait" custom={slideDir}>
            <motion.div
              key={scrollIdx}
              custom={slideDir}
              initial={(dir) => ({ x: dir > 0 ? 120 : -120, opacity: 0 })}
              animate={{ x: 0, opacity: 1 }}
              exit={(dir) => ({ x: dir > 0 ? -120 : 120, opacity: 0 })}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-2xl mx-auto px-2 sm:px-0"
            >
              {testimonials[scrollIdx] && (
                <TestimonialCard t={testimonials[scrollIdx]} avatarSize="lg" />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {testimonials.length > 1 && (
          <div className="flex justify-center gap-1.5 mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => { setSlideDir(i > scrollIdx ? 1 : -1); setScrollIdx(i); }}
                className={`h-1.5 rounded-full transition-all duration-300 ${i === scrollIdx ? "w-6 bg-primary" : "w-1.5 bg-muted-foreground/30"}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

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

  const [slideDir, setSlideDir] = useState(1);

  const scrollTo = (dir) => {
    const next = Math.min(Math.max(scrollIdx + dir, 0), maxIdx);
    setSlideDir(dir);
    setScrollIdx(next);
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
          <div className="grid grid-cols-1 min-[430px]:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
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
            {normalizedClients.map((client, i) => {
              const palettes = [
                { line: "from-indigo-500", ring: "ring-indigo-500/40", pulse: "bg-indigo-500", glow: "shadow-indigo-500/20", bg: "bg-indigo-500/10 border-indigo-500/25", text: "text-indigo-400" },
                { line: "from-violet-500", ring: "ring-violet-500/40", pulse: "bg-violet-500", glow: "shadow-violet-500/20", bg: "bg-violet-500/10 border-violet-500/25", text: "text-violet-400" },
                { line: "from-cyan-500",   ring: "ring-cyan-500/40",   pulse: "bg-cyan-500",   glow: "shadow-cyan-500/20",   bg: "bg-cyan-500/10 border-cyan-500/25",   text: "text-cyan-400" },
                { line: "from-fuchsia-500",ring: "ring-fuchsia-500/40",pulse: "bg-fuchsia-500",glow: "shadow-fuchsia-500/20",bg: "bg-fuchsia-500/10 border-fuchsia-500/25",text: "text-fuchsia-400" },
              ];
              const p = palettes[i % palettes.length];
              return (
                <motion.div key={client.id ?? i} variants={item}
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className={`group relative rounded-2xl border border-border/30 bg-card overflow-hidden cursor-pointer shadow-xl ${p.glow}`}
                >
                  {/* animated gradient sweep on hover */}
                  <motion.div
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className={`absolute inset-0 bg-gradient-to-r ${p.line}/10 via-transparent to-transparent pointer-events-none`}
                  />
                  {/* left colour bar */}
                  <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${p.line} to-transparent`} />

                  <div className="relative z-10 p-4 flex items-start gap-3">
                    {/* logo/avatar with pulse ring */}
                    <div className="relative shrink-0">
                      <motion.div
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.35 }}
                        className={`absolute inset-0 rounded-2xl ring-2 ${p.ring} opacity-50`}
                      />
                      {client.image ? (
                        <img src={client.image} alt={client.name}
                          className={`w-10 h-10 rounded-xl object-cover border group-hover:scale-110 transition-transform duration-300 ${p.bg}`}
                        />
                      ) : (
                        <div className={`w-10 h-10 rounded-xl border flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${p.bg}`}>
                          <span className={`text-sm font-extrabold ${p.text}`}>
                            {(client.logo || client.name?.[0] || "C").toString().slice(0, 2).toUpperCase()}
                          </span>
                        </div>
                      )}
                      <span className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ${p.pulse} animate-ping opacity-60`} />
                      <span className={`absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ${p.pulse}`} />
                    </div>

                    {/* text */}
                    <div className="min-w-0 flex-1">
                      <h3 className={`font-bold text-xs mb-1 transition-colors group-hover:${p.text}`}>{client.name}</h3>
                      {client.industry && (
                        <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[10px] font-semibold mb-1.5 w-fit ${p.bg} ${p.text}`}>
                          {client.industry}
                        </span>
                      )}
                      {client.description && (
                        <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">{client.description}</p>
                      )}
                      {/* animated progress bar */}
                      <div className="mt-2 h-0.5 w-full bg-border/30 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: "100%" }}
                          viewport={{ once: false }}
                          transition={{ duration: 1.4, delay: i * 0.1, ease: "easeOut" }}
                          className={`h-full bg-gradient-to-r ${p.line} to-transparent rounded-full`}
                        />
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Testimonials — horizontal scroll carousel */}
      {testimonials.length > 0 && (
        <TestimonialSection
          testimonials={testimonials}
          scrollIdx={scrollIdx}
          setScrollIdx={setScrollIdx}
          slideDir={slideDir}
          setSlideDir={setSlideDir}
          scrollTo={scrollTo}
          maxIdx={maxIdx}
        />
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
