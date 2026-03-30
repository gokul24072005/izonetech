import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Code, Layers, Zap, Shield, Users, Award, X, CheckCircle2, FolderKanban, Smile, Clock, HeadphonesIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

import { useAdmin } from "@/context/AdminContext";
import TestimonialCard from "@/components/ui/TestimonialCard";

const TYPING_WORDS = ["Digital Excellence", "Web Solutions", "Your Vision"];

function TypingText() {
  const [wordIdx, setWordIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = TYPING_WORDS[wordIdx];
    let t;
    if (!deleting && displayed.length < word.length)
      t = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    else if (!deleting && displayed.length === word.length)
      t = setTimeout(() => setDeleting(true), 1800);
    else if (deleting && displayed.length > 0)
      t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    else { setDeleting(false); setWordIdx((i) => (i + 1) % TYPING_WORDS.length); }
    return () => clearTimeout(t);
  }, [displayed, deleting, wordIdx]);

  return (
    <span className="gradient-text">
      {displayed}
      <span className="animate-pulse opacity-70">|</span>
    </span>
  );
}

const services = [
  { icon: Code, title: "Custom Development", description: "Tailored web solutions built with cutting-edge technologies for your unique business needs.", color: "from-blue-500/20 to-blue-600/5" },
  { icon: Layers, title: "Responsive Design", description: "Beautiful, mobile-first designs that look stunning and perform flawlessly on all devices.", color: "from-purple-500/20 to-purple-600/5" },
  { icon: Zap, title: "Performance", description: "Lightning-fast applications optimized for speed, SEO, and exceptional user experience.", color: "from-yellow-500/20 to-yellow-600/5" },
  { icon: Shield, title: "Security First", description: "Enterprise-grade security practices to protect your data and ensure compliance.", color: "from-green-500/20 to-green-600/5" },
];

const stats = [
  { value: 150, suffix: "+", label: "Projects Delivered", icon: FolderKanban, color: "text-indigo-400 dark:text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20" },
  { value: 50,  suffix: "+", label: "Happy Clients",      icon: Smile,         color: "text-violet-400 dark:text-violet-400", bg: "bg-violet-500/10 border-violet-500/20" },
  { value: 10,  suffix: "+", label: "Years Experience",   icon: Clock,         color: "text-purple-400 dark:text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
  { value: null, suffix: "24/7", label: "Support",        icon: HeadphonesIcon, color: "text-fuchsia-400 dark:text-fuchsia-400", bg: "bg-fuchsia-500/10 border-fuchsia-500/20" },
];

function useCountUp(target, inView, duration = 1400) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView || target === null) {
      setCount(0);
      return;
    }
    let start = 0;
    setCount(0);
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target, duration]);
  return count;
}

const FALLBACK_TESTIMONIALS = [
  { quote: "Izone Technologies transformed our digital presence. Their attention to detail and technical expertise is unmatched.", author: "Sarah Johnson", role: "CEO, TechStart Inc", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face", rating: 5 },
  { quote: "Working with Izone was a game-changer. They delivered a world-class platform that exceeded our expectations.", author: "Michael Chen", role: "Founder, DataFlow", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face", rating: 5 },
  { quote: "The team's professionalism and commitment to excellence made our project a tremendous success.", author: "Emily Rodriguez", role: "CTO, InnovateCo", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face", rating: 4 },
];

const projects = [
  { title: "E-Commerce Platform", category: "Web Development", description: "Modern shopping experience with real-time inventory and seamless checkout.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop", tags: ["React", "Node.js", "Stripe", "MongoDB"], client: "ShopMax Inc." },
  { title: "SaaS Dashboard", category: "UI/UX Design", description: "Comprehensive analytics dashboard for enterprise data management.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop", tags: ["TypeScript", "GraphQL", "AWS", "D3.js"], client: "DataFlow Systems" },
  { title: "Mobile Banking App", category: "Full Stack", description: "Cross-platform mobile banking solution with biometric authentication.", image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop", tags: ["React Native", "Firebase", "Plaid", "Node.js"], client: "FinSecure Bank" },
];

const BG_IMAGES = [
  { src: "/backgrounds/hero image.png",  anim: "hero-kb-zoom-in" },
  { src: "/backgrounds/hero image 2.png", anim: "hero-kb-pan-right" },
  { src: "/backgrounds/hero image 3.jpg", anim: "hero-kb-zoom-out" },
];

function HeroBgSlider() {
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState(null);

  useEffect(() => {
    const t = setInterval(() => {
      setPrev(cur);
      setCur((c) => (c + 1) % BG_IMAGES.length);
    }, 6000);
    return () => clearInterval(t);
  }, [cur]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Previous slide — fades out */}
      {prev !== null && (
        <div key={`prev-${prev}`} className="absolute inset-0 hero-slide-exit">
          <img src={BG_IMAGES[prev].src} alt="" className={`hero-bg-img ${BG_IMAGES[prev].anim}`} />
        </div>
      )}
      {/* Current slide — fades in with Ken Burns */}
      <div key={`cur-${cur}`} className="absolute inset-0 hero-slide-enter">
        <img src={BG_IMAGES[cur].src} alt="" className={`hero-bg-img ${BG_IMAGES[cur].anim}`} />
      </div>
      {/* Fixed dark scrim — same in light & dark so image always shows */}
      <div className="absolute inset-0 bg-black/50" />
      {/* Subtle colour tint from brand */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-accent/15 mix-blend-multiply" />
      {/* Bottom fade — always dark so it blends into the image */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

// ── Stat Card ──
function StatCard({ stat, i }) {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  const count = useCountUp(stat.value, inView);
  const Icon = stat.icon;
  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      custom={i}
      className="group relative bg-card/70 backdrop-blur-md p-6 sm:p-8 flex flex-col items-center text-center cursor-default overflow-hidden"
    >
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/60 to-transparent origin-left"
      />
      <motion.div
        initial={{ scale: 0, rotate: -15 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: false }}
        transition={{ delay: 0.1 + i * 0.08, type: "spring", stiffness: 260, damping: 18 }}
        className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300 ${stat.bg}`}
      >
        <Icon className={`w-5 h-5 ${stat.color}`} />
      </motion.div>
      <p className={`text-3xl sm:text-4xl font-extrabold leading-none mb-1.5 ${stat.color}`}>
        {stat.value === null ? stat.suffix : `${count}${stat.suffix}`}
      </p>
      <p className="text-muted-foreground text-xs sm:text-sm font-medium tracking-wide uppercase">{stat.label}</p>
    </motion.div>
  );
}

// ── Portfolio Section ──
function RocketPortfolio({ works }) {
  const [active, setActive] = useState(0);

  return (
    <section className="section-padding relative overflow-hidden">
      {/* bg glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          className="text-center mb-12"
        >
          <span className="section-label">Our Portfolio</span>
          <h2 className="section-title">Featured Projects</h2>
        </motion.div>

        {/* Tab selectors */}
        <div className="flex gap-2 justify-center mb-10 flex-wrap">
          {works.map((w, i) => (
            <motion.button
              key={i}
              onClick={() => setActive(i)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                active === i
                  ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30"
                  : "bg-card/60 text-muted-foreground border-border/50 hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {String(i + 1).padStart(2, "0")} {w.title}
            </motion.button>
          ))}
        </div>

        {/* Main showcase */}
        <div className="grid lg:grid-cols-5 gap-6 items-start">

          {/* Big active card */}
          <motion.div
            key={active}
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 group relative rounded-2xl overflow-hidden border border-border/40 bg-card/60 backdrop-blur-md cursor-pointer"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <motion.img
                key={works[active].image}
                src={works[active].image}
                alt={works[active].title}
                initial={{ scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

              {/* Category badge */}
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold shadow-lg">
                {works[active].category}
              </span>

              {/* Number */}
              <span className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/70 backdrop-blur-sm border border-primary/30 flex items-center justify-center text-xs font-extrabold text-primary">
                {String(active + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="p-6">
              <h3 className="font-bold text-xl mb-2 group-hover:text-primary transition-colors">
                {works[active].title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {works[active].description}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                {works[active].tags.map((t, i) => (
                  <span key={i} className="tag-pill">{t}</span>
                ))}
              </div>
              {works[active].client && (
                <p className="text-xs text-muted-foreground">
                  Client — <span className="text-foreground font-medium">{works[active].client}</span>
                </p>
              )}
            </div>
          </motion.div>

          {/* Side list */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {works.map((work, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                onClick={() => setActive(i)}
                whileHover={{ x: 4 }}
                className={`group flex gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                  active === i
                    ? "border-primary/40 bg-primary/8 shadow-md shadow-primary/10"
                    : "border-border/40 bg-card/50 hover:border-primary/25 hover:bg-card/80"
                }`}
              >
                <div className="relative w-20 h-16 rounded-lg overflow-hidden shrink-0">
                  <img src={work.image} alt={work.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  {active === i && (
                    <div className="absolute inset-0 bg-primary/20" />
                  )}
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-primary truncate">{work.category}</span>
                    <span className="text-xs font-extrabold text-muted-foreground/50 ml-1 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h4 className={`font-semibold text-sm truncate transition-colors ${
                    active === i ? "text-primary" : "text-foreground group-hover:text-primary"
                  }`}>{work.title}</h4>
                  <p className="text-muted-foreground text-xs mt-0.5 line-clamp-2">{work.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const Index = () => {
  const { popups, testimonials: adminTestimonials } = useAdmin();
  const activePopup = popups.find((p) => p.isActive) ?? null;
  const [dismissedId, setDismissedId] = useState(null);
  const [logoVisible, setLogoVisible] = useState(false);
  const heroRef = useRef(null);

  // Show logo in navbar only after hero section scrolls out of view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setLogoVisible(!entry.isIntersecting),
      { threshold: 0.05 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const rawList = adminTestimonials.length > 0
    ? adminTestimonials.slice(-3).reverse().map((t) => ({
        author: t.name,
        role: t.designation,
        quote: t.description,
        img: t.image || null,
        rating: t.rating ?? 5,
      }))
    : FALLBACK_TESTIMONIALS;
  const testimonials = rawList;

  return (
    <Layout logoVisible={logoVisible}>
      {/* Popup */}
      <AnimatePresence>
        {activePopup && dismissedId !== activePopup.id && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setDismissedId(activePopup.id)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="relative z-10 w-full max-w-sm rounded-2xl overflow-hidden bg-card border border-border shadow-2xl"
            >
              {/* Close button — always on top */}
              <button
                onClick={() => setDismissedId(activePopup.id)}
                className="absolute top-2.5 right-2.5 z-20 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              >
                <X size={15} />
              </button>

              {activePopup.image ? (
                /* ── Image popup layout ── */
                <>
                  <div className="w-full overflow-hidden">
                    <img
                      src={activePopup.image}
                      alt={activePopup.title || ""}
                      className="w-full object-cover max-h-80"
                    />
                  </div>
                  {(activePopup.title || activePopup.description) && (
                    <div className="p-5 text-center">
                      {activePopup.title && <h3 className="text-base font-bold mb-1.5">{activePopup.title}</h3>}
                      {activePopup.description && (
                        <p className="text-muted-foreground text-sm leading-relaxed">{activePopup.description}</p>
                      )}
                    </div>
                  )}
                  <div className="px-5 pb-5">
                    <button
                      onClick={() => setDismissedId(activePopup.id)}
                      className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                    >
                      Got it
                    </button>
                  </div>
                </>
              ) : (
                /* ── Text-only popup layout ── */
                <div className="p-6 sm:p-8 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-primary/15 flex items-center justify-center mx-auto mb-4">
                    <Zap size={22} className="text-primary" />
                  </div>
                  {activePopup.title && <h3 className="text-lg font-bold mb-2">{activePopup.title}</h3>}
                  {activePopup.description && <p className="text-muted-foreground text-sm leading-relaxed">{activePopup.description}</p>}
                  <button
                    onClick={() => setDismissedId(activePopup.id)}
                    className="mt-5 w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Got it
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Hero ── */}
      <section ref={heroRef} className="hero-section relative overflow-hidden">
        <HeroBgSlider />

        <div className="relative z-10 container-custom w-full h-full min-h-[inherit] flex items-center pt-20 pb-12">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center w-full">

            {/* ── Left: content ── */}
            <div className="flex flex-col items-start text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs sm:text-sm font-medium mb-6 backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping-slow" />
                  An Information Technology Sector In Tamilnadu
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 leading-[1.15] text-white"
              >
                We Build
                <span className="block mt-1 min-h-[1.3em] text-3xl sm:text-4xl md:text-5xl">
                  <TypingText />
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-sm sm:text-base text-white/75 max-w-md mb-7 leading-relaxed"
              >
                Izone Technologies crafts exceptional web experiences that transform businesses.
                From concept to deployment, we bring your vision to life.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
              >
                <Link to="/get-started" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto glow-border hover-glow font-semibold gap-2">
                    Start Your Project
                    <ArrowRight size={16} />
                  </Button>
                </Link>
                <Link to="/development" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm font-semibold">
                    Explore Services
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap items-center gap-4 mt-10 text-xs text-white/70"
              >
                {["150+ Projects", "50+ Clients", "10+ Years"].map((badge) => (
                  <span key={badge} className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-primary" />
                    {badge}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* ── Right: logo (desktop only) ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:flex items-center justify-center"
            >
              <motion.img
                src="/hero/Logo.png"
                alt="Izone Technologies"
                className="w-full max-w-sm xl:max-w-md object-contain drop-shadow-2xl"
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-center mb-10 sm:mb-14"
          >
            <span className="section-label">Our Services</span>
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle">
              End-to-end digital solutions tailored to accelerate your business growth.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((service, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="group relative cursor-default"
              >
                {/* Hexagon-inspired clip with pseudo border */}
                <div className={`relative rounded-3xl rounded-tl-none bg-gradient-to-br ${service.color} p-px overflow-hidden shadow-lg group-hover:shadow-primary/20 transition-shadow duration-300`}>
                  <div className="relative rounded-3xl rounded-tl-none bg-card/90 backdrop-blur-xl p-6 overflow-hidden h-full">
                    {/* Corner notch accent */}
                    <div className="absolute top-0 left-0 w-8 h-8 bg-primary/20 rounded-br-2xl" />

                    {/* Number watermark */}
                    <span className="absolute bottom-3 right-4 text-6xl font-black text-border/10 select-none leading-none">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Glow sweep on hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-60 transition-opacity duration-400 pointer-events-none`} />

                    <div className="relative z-10">
                      {/* Icon with ring */}
                      <div className="relative w-14 h-14 mb-5">
                        <div className="absolute inset-0 rounded-2xl bg-primary/10 border border-primary/20 group-hover:scale-110 group-hover:bg-primary/25 transition-all duration-300" />
                        <div className="absolute inset-0 rounded-2xl ring-2 ring-primary/0 group-hover:ring-primary/30 transition-all duration-300" />
                        <div className="relative w-full h-full flex items-center justify-center">
                          <service.icon className="w-6 h-6 text-primary" />
                        </div>
                      </div>

                      <h3 className="font-bold text-base mb-2 group-hover:text-primary transition-colors duration-200">{service.title}</h3>
                      <p className="text-muted-foreground text-xs leading-relaxed mb-5">{service.description}</p>

                      {/* Pill CTA */}
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                        Learn more <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />
        <div className="container-custom relative z-10">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/20 rounded-2xl overflow-hidden border border-border/20"
          >
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} i={i} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
            >
              <span className="section-label">Why Choose Us</span>
              <h2 className="section-title mb-5">Your Success is<br />Our Priority</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed text-sm">
                With over a decade of experience, we've mastered the art of creating digital solutions
                that drive results. Our team of expert developers, designers, and strategists work
                together to deliver excellence.
              </p>

              <div className="space-y-3 mb-8">
                {[
                  { icon: Users, text: "Dedicated team of experts", desc: "Skilled professionals across every discipline" },
                  { icon: Award, text: "Award-winning solutions", desc: "Recognised for quality and innovation" },
                  { icon: Zap,   text: "Agile development process", desc: "Fast delivery without compromising quality" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: i * 0.12 }}
                    className="group flex items-start gap-4 p-4 rounded-xl border border-border/40 bg-card/40 hover:border-primary/35 hover:bg-card/70 transition-all duration-250 cursor-default"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-250">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-foreground">{item.text}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{item.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link to="/about">
                <Button className="glow-border hover-glow font-semibold gap-2">
                  Learn More About Us
                  <ArrowRight size={15} />
                </Button>
              </Link>
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.6 }}
              className="relative mt-6 lg:mt-0"
            >
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden border border-border/40 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&h=460&fit=crop"
                  alt="Team collaboration"
                  className="w-full object-cover aspect-[4/3]"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-accent/10" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ delay: 0.35, type: "spring" }}
                whileHover={{ scale: 1.05 }}
                className="absolute -bottom-5 -left-5 flex items-center gap-3 px-4 py-3 rounded-2xl bg-card/90 border border-primary/25 backdrop-blur-xl shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-sm">Top Rated</div>
                  <div className="text-xs text-muted-foreground">Agency 2024</div>
                </div>
              </motion.div>

              {/* Floating stat */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ delay: 0.5, type: "spring" }}
                whileHover={{ scale: 1.05 }}
                className="absolute -top-5 -right-5 flex items-center gap-3 px-4 py-3 rounded-2xl bg-card/90 border border-accent/25 backdrop-blur-xl shadow-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <div className="font-bold text-sm">50+ Clients</div>
                  <div className="text-xs text-muted-foreground">Worldwide</div>
                </div>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-cyan-400/5 to-primary/10 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-teal-400/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-primary/8 blur-3xl pointer-events-none" />

        <div className="container-custom relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">What Our Clients Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="h-full"
              >
                <TestimonialCard t={t} avatarSize="lg" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio ── */}
      <RocketPortfolio works={projects} />

      {/* ── CTA ── */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.6 }}
            className="glass-card glow-border p-8 sm:p-12 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-accent/8" />
            <div className="orb orb-1 opacity-30" />
            <div className="relative z-10">
              <span className="section-label">Ready to Start?</span>
              <h2 className="section-title mb-4">
                Let's Build Something Extraordinary
              </h2>
              <p className="text-muted-foreground max-w-lg mx-auto mb-8 text-sm sm:text-base leading-relaxed">
                Get in touch with our team and let's discuss how we can bring your vision to life.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto glow-border hover-glow font-semibold gap-2">
                    Contact Us Today
                    <ArrowRight size={16} />
                  </Button>
                </Link>
                <Link to="/development" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-border hover:bg-muted font-semibold">
                    Explore Services
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
