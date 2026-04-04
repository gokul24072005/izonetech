import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BookOpen, CheckCircle2, Code, Palette, Smartphone, Sparkles, Star, Users, Workflow, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useAdmin } from "@/context/AdminContext";
import StackCardsCarousel3D from "@/components/ui/StackCardsCarousel3D";

const TYPING_WORDS = ["Inspire", "Convert", "Delight"];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function TypingText() {
  const prefersReducedMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const current = TYPING_WORDS[wordIndex] ?? TYPING_WORDS[0];
    let timer;

    if (!deleting && text.length < current.length) {
      timer = window.setTimeout(() => setText(current.slice(0, text.length + 1)), 70);
    } else if (!deleting && text.length === current.length) {
      timer = window.setTimeout(() => setDeleting(true), 1200);
    } else if (deleting && text.length > 0) {
      timer = window.setTimeout(() => setText(text.slice(0, -1)), 40);
    } else {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % TYPING_WORDS.length);
    }

    return () => window.clearTimeout(timer);
  }, [deleting, prefersReducedMotion, text, wordIndex]);

  const shown = prefersReducedMotion ? TYPING_WORDS[0] : text || TYPING_WORDS[wordIndex];

  return (
    <span className="relative inline-flex items-baseline">
      <span className="gradient-text">{shown}</span>
      {!prefersReducedMotion ? (
        <span className="ml-1 inline-block w-[1ch] text-primary/70 animate-pulse">|</span>
      ) : null}
    </span>
  );
}

const FALLBACK_TESTIMONIALS = [
  {
    quote: "Izone Technologies transformed our digital presence. The experience was smooth and the results were outstanding.",
    author: "Sarah Johnson",
    role: "CEO, TechStart",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=face",
    rating: 5,
  },
  {
    quote: "Clear communication, fast delivery, and a clean UI. Exactly what we needed for our product launch.",
    author: "Michael Chen",
    role: "Founder, DataFlow",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=96&h=96&fit=crop&crop=face",
    rating: 5,
  },
  {
    quote: "A thoughtful team with great taste. They helped us simplify the UX and increase conversions.",
    author: "Emily Rodriguez",
    role: "CTO, InnovateCo",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=96&h=96&fit=crop&crop=face",
    rating: 5,
  },
];

const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Modern, scalable solutions built with the latest technologies.",
    details:
      "From fast landing pages to complex web apps—built with best practices for performance, SEO, and maintainability.",
    tags: ["React", "Next.js", "Node.js", "APIs", "SEO"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Clean, user-friendly layouts crafted for performance.",
    details:
      "User-focused design systems, wireframes, prototypes, and polished UI that improves clarity and conversion.",
    tags: ["Wireframes", "Prototypes", "Design System", "Accessibility"],
  },
  {
    icon: Sparkles,
    title: "Branding",
    description: "Build strong and memorable business identities.",
    details:
      "Logo + visual identity + guidelines that keep your brand consistent across web, social, and print.",
    tags: ["Identity", "Guidelines", "Logo", "Visuals"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Smooth cross-platform apps designed for growth.",
    details:
      "High-quality mobile experiences with scalable architecture, smooth UX, and performance you can feel.",
    tags: ["Android", "iOS", "Cross-platform", "Launch"],
  },
];

const timeline = [
  { title: "Experienced Team", description: "Designers and engineers who ship polished experiences." },
  { title: "Proven Process", description: "Discovery → design → build → launch, with clear milestones." },
  { title: "Transparent Communication", description: "Regular updates, fast feedback loops, no surprises." },
  { title: "Long-term Support", description: "Post-launch monitoring, improvements, and maintenance." },
];

const projects = [
  {
    title: "E-Commerce Redesign",
    category: "Web",
    image: "https://images.unsplash.com/photo-1557825835-70d97c4aa567?w=900&h=650&fit=crop",
  },
  {
    title: "SaaS Dashboard UI",
    category: "UI/UX",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&h=760&fit=crop",
  },
  {
    title: "Mobile App Experience",
    category: "App",
    image: "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?w=900&h=720&fit=crop",
  },
  {
    title: "Brand Identity Kit",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&h=700&fit=crop",
  },
  {
    title: "Landing Page System",
    category: "Web",
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&h=650&fit=crop",
  },
  {
    title: "Analytics & Reporting",
    category: "Product",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&h=760&fit=crop",
  },
];

function HeroIllustration() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[32rem]">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative rounded-3xl border border-border/70 bg-card shadow-[0_30px_90px_rgba(20,30,60,0.08)] overflow-hidden"
      >

        <div className="relative p-8 sm:p-10">
          <div className="flex items-center justify-between">
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={prefersReducedMotion ? undefined : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-10 w-10 rounded-2xl bg-primary/12 border border-primary/20 flex items-center justify-center"
            >
              <Workflow className="h-5 w-5 text-primary" />
            </motion.div>
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={prefersReducedMotion ? undefined : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
              className="h-10 w-10 rounded-2xl bg-accent/12 border border-accent/20 flex items-center justify-center"
            >
              <Users className="h-5 w-5 text-accent" />
            </motion.div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
              <div className="h-2 w-16 rounded-full bg-muted" />
              <div className="mt-3 h-2 w-24 rounded-full bg-muted" />
              <div className="mt-5 h-10 w-full rounded-xl bg-gradient-to-r from-primary/18 to-accent/18" />
            </div>
            <div className="rounded-2xl border border-border/70 bg-background/60 p-4">
              <div className="h-2 w-20 rounded-full bg-muted" />
              <div className="mt-3 h-2 w-28 rounded-full bg-muted" />
              <div className="mt-5 h-10 w-full rounded-xl bg-gradient-to-r from-secondary/20 to-primary/14" />
            </div>
          </div>

          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
            transition={prefersReducedMotion ? undefined : { duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-8 -bottom-4 px-3 py-1.5 rounded-full bg-card/90 border border-border/70 text-xs font-semibold text-muted-foreground shadow-[0_18px_60px_rgba(20,30,60,0.10)]"
          >
            Lightning-fast
          </motion.div>
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, 10, 0] }}
            transition={prefersReducedMotion ? undefined : { duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-10 top-24 px-3 py-1.5 rounded-full bg-card/90 border border-border/70 text-xs font-semibold text-muted-foreground shadow-[0_18px_60px_rgba(20,30,60,0.10)]"
          >
            Clean UI/UX
          </motion.div>

          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, -10, 0] }}
            transition={prefersReducedMotion ? undefined : { duration: 5.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-8 -right-8 h-28 w-28 rounded-[2rem] bg-gradient-to-br from-primary/25 to-accent/20 blur-[1px] rotate-12"
          />
          <motion.div
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, 10, 0] }}
            transition={prefersReducedMotion ? undefined : { duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-gradient-to-br from-secondary/25 to-primary/16 blur-[1px]"
          />
        </div>
      </motion.div>
    </div>
  );
}

function HeroPopupsCarousel({ popups }) {
  const [active, setActive] = useState(0);
  const len = popups?.length ?? 0;

  useEffect(() => {
    if (len <= 1) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % len), 3200);
    return () => window.clearInterval(t);
  }, [len]);

  if (!len) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="w-full flex flex-col items-center"
    >
      {/* 3D perspective container */}
      <div className="relative w-72 sm:w-80" style={{ height: "360px", perspective: "1000px" }}>
        {popups.map((popup, i) => {
          const offset = (i - active + len) % len;
          const isFront = offset === 0;
          const isLeft  = offset === len - 1;
          const isRight = offset === 1;
          if (!isFront && !isLeft && !isRight) return null;

          const rotateY = isFront ? 0 : isLeft ? 35 : -35;
          const translateX = isFront ? "0%" : isLeft ? "-55%" : "55%";
          const scale = isFront ? 1 : 0.82;
          const opacity = isFront ? 1 : 0.55;
          const zIndex = isFront ? 10 : 1;

          return (
            <motion.div
              key={popup.id ?? i}
              animate={{ rotateY, x: translateX, scale, opacity, zIndex }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              onClick={() => !isFront && setActive(i)}
              className="absolute inset-0 cursor-pointer"
              style={{ transformStyle: "preserve-3d", transformOrigin: "center center" }}
            >
              <div className="stack-card-wrapper h-full">
                <div className="stack-card p-5 h-full flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-bold text-sm leading-tight line-clamp-2">{popup.title}</p>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-500/15 text-green-600 border border-green-500/30 shrink-0">Active</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{popup.description}</p>
                  {popup.image ? (
                    <div className="rounded-xl overflow-hidden border border-border flex-1 min-h-0">
                      <img src={popup.image} alt={popup.title} className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-border bg-muted/30 flex-1 flex items-center justify-center text-muted-foreground text-xs">No image</div>
                  )}
                  {isFront && (
                    <div className="mt-3 flex gap-2">
                      <Link to="/contact" className="tag-pill bg-primary text-primary-foreground border-primary text-xs">Get in Touch</Link>
                      <Link to="/get-started" className="tag-pill text-xs">Get Started</Link>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Dots */}
      {len > 1 && (
        <div className="flex gap-2 mt-4">
          {popups.map((_, i) => (
            <button key={i} onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-primary" : "w-2 bg-border"}`}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

function TestimonialBubbleCarousel({ items }) {
  const [index, setIndex] = useState(0);
  const current = items[index] ?? items[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [items.length]);

  return (
    <div className="relative">
      <div className="flex items-center justify-between gap-3 mb-6">
        <div>
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Our Clients Say</h2>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <button
            onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)}
            className="h-10 w-10 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            aria-label="Previous testimonial"
          >
            ‹
          </button>
          <button
            onClick={() => setIndex((i) => (i + 1) % items.length)}
            className="h-10 w-10 rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            aria-label="Next testimonial"
          >
            ›
          </button>
        </div>
      </div>

      <div className="relative">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${index}-${current.author}`}
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl border border-border/70 bg-card/90 backdrop-blur-2xl shadow-[0_20px_60px_rgba(20,30,60,0.10)] p-6 sm:p-8"
          >
            <div className="absolute -bottom-2 left-10 h-4 w-4 bg-card rotate-45 border-b border-r border-border/70" />
            {/* Stars */}
            <div className="flex gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star key={j} size={14}
                  className={j < (current.rating ?? 5) ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground/25 fill-transparent"}
                />
              ))}
            </div>
            <p className="text-foreground/90 text-base sm:text-lg leading-relaxed">
              “{current.quote}”
            </p>
            <div className="mt-6 flex items-center gap-3">
              <img src={current.img} alt={current.author}
                className="h-11 w-11 rounded-full object-cover border border-border" loading="lazy"
              />
              <div className="min-w-0">
                <p className="font-semibold leading-tight truncate">{current.author}</p>
                <p className="text-sm text-muted-foreground truncate">{current.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2.5 rounded-full transition-all ${
                i === index ? "w-7 bg-primary" : "w-2.5 bg-border hover:bg-primary/35"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function PortfolioMasonry({ items }) {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false }} className="mb-10 text-center">
          <span className="section-label">Portfolio</span>
          <h2 className="section-title">Selected Work</h2>
          <p className="section-subtitle">A clean, simple grid showcasing a few recent projects.</p>
        </motion.div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {items.map((p) => (
            <Link
              key={p.title}
              to="/portfolio"
              className="group block break-inside-avoid mb-6 rounded-3xl border border-border/70 bg-card overflow-hidden shadow-[0_14px_45px_rgba(20,30,60,0.08)] hover:shadow-[0_22px_70px_rgba(20,30,60,0.10)] transition-shadow"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-56 object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-white text-sm font-semibold">{p.title}</p>
                  <p className="text-white/75 text-xs">{p.category}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const ABOUT_LINES = [
  "Izone Technologies started with a simple idea: build websites and apps that feel effortless to use.",
  "Today, we help businesses launch modern digital experiences — from strategy and UI/UX to development and support.",
  "We care about clean typography, thoughtful interactions, and performance you can measure.",
];

function AboutTypewriter() {
  const [lineIdx, setLineIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  // Reset and restart every time it enters view
  useEffect(() => {
    if (inView) {
      setLineIdx(0); setDisplayed(""); setDone(false);
    }
  }, [inView]);

  useEffect(() => {
    if (!inView || done) return;
    const line = ABOUT_LINES[lineIdx];
    if (!line) { setDone(true); return; }
    if (displayed.length < line.length) {
      const t = setTimeout(() => setDisplayed(line.slice(0, displayed.length + 1)), 6);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => { setLineIdx((i) => i + 1); setDisplayed(""); }, 150);
      return () => clearTimeout(t);
    }
  }, [inView, done, lineIdx, displayed]);

  return (
    <div ref={ref} className="mt-4 space-y-3">
      {ABOUT_LINES.map((line, i) => (
        <p key={i} className="text-muted-foreground leading-relaxed min-h-[1.6em]">
          {i < lineIdx ? line
            : i === lineIdx ? <>{displayed}<span className="animate-pulse opacity-70">|</span></>
            : ""}
        </p>
      ))}
    </div>
  );
}

function ServiceAccordionRow({ svc, index, open, onToggle, onDetail }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: false, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="group w-full flex items-center gap-5 py-5 text-left focus-visible:outline-none"
      >
        {/* number */}
        <span className="text-[11px] font-bold tracking-[0.2em] text-primary/40 group-hover:text-primary transition-colors w-6 shrink-0">
          {String(index + 1).padStart(2, "0")}
        </span>

        {/* icon */}
        <span className="flex items-center justify-center h-9 w-9 shrink-0">
          <svc.icon className="h-5 w-5 text-primary/60 group-hover:text-primary transition-colors" />
        </span>

        {/* title */}
        <span className="flex-1 font-semibold text-base group-hover:text-primary transition-colors">{svc.title}</span>

        {/* animated line progress */}
        <span className="hidden sm:block flex-1 max-w-[160px] h-px bg-border/60 relative overflow-hidden">
          <motion.span
            className="absolute inset-y-0 left-0 bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: open ? "100%" : "0%" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          />
        </span>

        {/* chevron */}
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="text-muted-foreground group-hover:text-primary transition-colors text-lg leading-none"
        >
          +
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pb-5 pl-[3.25rem] flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="flex-1">
                <p className="text-sm text-muted-foreground leading-relaxed mb-3">{svc.details || svc.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {svc.tags.map((t) => (
                    <span key={t} className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-primary/8 border border-primary/20 text-primary/70">{t}</span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDetail(svc);
                }}
                className="shrink-0 inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                More details <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function Index() {
  const { popups, testimonials: adminTestimonials } = useAdmin();
  const [logoVisible, setLogoVisible] = useState(false);
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [serviceDetail, setServiceDetail] = useState(null);
  const [openServiceIndex, setOpenServiceIndex] = useState(null);
  const closeServiceDetail = useCallback(() => {
    setServiceDetail(null);
    setOpenServiceIndex(null);
  }, []);
  const openServiceDetail = useCallback((svc) => {
    setOpenServiceIndex(null);
    setServiceDetail(svc);
  }, []);


  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setLogoVisible(!entry.isIntersecting), {
      threshold: 0.05,
    });
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!serviceDetail) return;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    const prevBody = {
      overflow: document.body.style.overflow,
      paddingRight: document.body.style.paddingRight,
    };
    const prevHtmlOverflow = document.documentElement.style.overflow;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeServiceDetail();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBody.overflow;
      document.body.style.paddingRight = prevBody.paddingRight;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeServiceDetail, serviceDetail]);

  const testimonials = useMemo(() => {
    if (!adminTestimonials || adminTestimonials.length === 0) return FALLBACK_TESTIMONIALS;
    return adminTestimonials
      .slice(-3)
      .reverse()
      .map((t) => ({
        author: t.name,
        role: t.designation,
        quote: t.description,
        img: t.image || "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=96&h=96&fit=crop&crop=face",
        rating: t.rating ?? 5,
      }));
  }, [adminTestimonials]);

  const activePopups = useMemo(() => popups.filter((p) => p.isActive).slice(0, 3), [popups]);

  return (
    <Layout
      logoVisible={logoVisible}
      hideNavbarOnMobile={Boolean(serviceDetail)}
      hideScrollToTopOnMobile={Boolean(serviceDetail)}
    >
      {/* Hero */}
      <section ref={heroRef} className="relative pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 grid-pattern opacity-[0.18]" />

        <motion.div
          aria-hidden="true"
          className="absolute -top-32 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-[hsl(var(--primary)/0.12)] blur-3xl"
          animate={prefersReducedMotion ? undefined : { y: [0, -12, 0], x: [0, -8, 0] }}
          transition={prefersReducedMotion ? undefined : { duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden="true"
          className="absolute -bottom-40 left-[-10%] h-[30rem] w-[30rem] rounded-full bg-[hsl(var(--accent)/0.12)] blur-3xl"
          animate={prefersReducedMotion ? undefined : { y: [0, 14, 0], x: [0, 10, 0] }}
          transition={prefersReducedMotion ? undefined : { duration: 9.5, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="container-custom relative grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div variants={heroContainer} initial="hidden" animate="visible" className="text-center lg:text-left">
            <motion.p variants={heroItem} className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3 py-1 text-xs font-semibold text-muted-foreground mx-auto lg:mx-0">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Apple-clean, Stripe-airy, Notion-simple
            </motion.p>

            <motion.h1 variants={heroItem} className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Build Digital Experiences That{" "}
              <span className="relative inline-block">
                <TypingText />
                <span className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-r from-primary/25 via-accent/20 to-secondary/20 blur-md" />
              </span>
            </motion.h1>

            <motion.p variants={heroItem} className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
              We design and develop modern websites, apps, and digital solutions that help businesses grow.
            </motion.p>

            <motion.div variants={heroItem} className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link to="/get-started">
                  Get Started <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-7">
                <Link to="/services">View Services</Link>
              </Button>
            </motion.div>

            <motion.div variants={heroItem} className="mt-8 flex flex-wrap justify-center lg:justify-start gap-3 text-sm text-muted-foreground">
              {["Fast delivery", "Clean UI/UX", "Scalable builds"].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {item}
                </span>
              ))}
            </motion.div>

            <motion.div
              variants={heroItem}
              className="mt-10 hidden sm:flex items-center justify-center lg:justify-start gap-2 text-xs text-muted-foreground"
            >
              <span className="h-px w-12 bg-border" />
              Scroll
              <motion.span
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
                transition={prefersReducedMotion ? undefined : { duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block"
              >
                ↓
              </motion.span>
            </motion.div>
          </motion.div>

          <div className="hidden lg:flex items-center justify-center py-8">
            {activePopups.length > 0 ? <HeroPopupsCarousel popups={activePopups} /> : <HeroIllustration />}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false }} className="mb-10 flex flex-col items-center text-center">
            <span className="section-label">Our Services</span>
            <h2 className="section-title">What We Offer</h2>
            <p className="section-subtitle">Simple, focused services designed to deliver clarity and results.</p>
          </motion.div>

          {/* Services — accordion list */}
          <div className="mx-auto max-w-3xl divide-y divide-border/60">
            {services.map((svc, i) => (
              <ServiceAccordionRow
                key={svc.title}
                svc={svc}
                index={i}
                open={openServiceIndex === i}
                onToggle={() => setOpenServiceIndex((prev) => (prev === i ? null : i))}
                onDetail={openServiceDetail}
              />
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">Tap a service to expand details.</p>
        </div>

        <AnimatePresence>
          {serviceDetail ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-6 overscroll-contain"
            >
              {/* backdrop */}
              <div
                className="absolute inset-0 bg-black/45 backdrop-blur-md"
                onClick={closeServiceDetail}
              />

              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.98 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-full max-w-md sm:max-w-lg"
              >
                {/* close button — inside the card flow, top-right */}
                <button
                  onClick={closeServiceDetail}
                  className="absolute top-3 right-3 z-20 h-8 w-8 rounded-full bg-muted hover:bg-muted/80 border border-border text-foreground flex items-center justify-center transition-colors"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="stack-card-wrapper p-px">
                  <div className="stack-card p-6 sm:p-7 overflow-y-auto max-h-[88vh]">
                    <div className="flex items-start gap-3 pr-8">
                      <div className="h-10 w-10 rounded-2xl bg-background/70 border border-border flex items-center justify-center shrink-0">
                        <serviceDetail.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-bold text-lg leading-snug">
                          {serviceDetail.title}
                        </p>
                        <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                          {serviceDetail.details || serviceDetail.description}
                        </p>
                      </div>
                    </div>

                    {serviceDetail.tags?.length ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {serviceDetail.tags.slice(0, 12).map((t) => (
                          <span key={t} className="tag-pill bg-background/60">{t}</span>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-5 flex flex-wrap gap-3">
                      <Button asChild size="sm" className="rounded-full px-6">
                        <Link to="/get-started">Get Started</Link>
                      </Button>
                      <Button asChild variant="outline" size="sm" className="rounded-full px-6">
                        <Link to="/services">View Services</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </section>

      {/* About */}
      <section className="section-padding">
        <div className="container-custom grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <motion.div
              initial={{ opacity: 0, scale: 1.08 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, margin: "-80px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-3xl"
            >
              <img
                src="/backgrounds/hero image 3.jpg"
                alt="Workspace"
                className="w-full rounded-3xl border border-border/70 shadow-[0_18px_70px_rgba(20,30,60,0.10)] object-cover"
                loading="lazy"
              />
              <motion.div
                initial={{ x: "-100%" }}
                whileInView={{ x: "100%" }}
                viewport={{ once: false, margin: "-80px" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label">About Us</span>
            <h2 className="section-title">A small team with a big focus: clarity.</h2>
            <AboutTypewriter />
            <div className="mt-7 flex items-center gap-3">
              <Button asChild className="rounded-full">
                <Link to="/about">Learn More About Us</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full">
                <Link to="/contact">Talk to Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us (Timeline) */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: false }} className="text-center mb-12">
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">A process that keeps things moving</h2>
            <p className="section-subtitle">A simple timeline-style flow — no cards, no clutter.</p>
          </motion.div>

          <div className="mx-auto max-w-3xl">
            <div className="relative pl-6">
              <div className="absolute left-2 top-0 bottom-0 w-px bg-border/70" />
              <div className="space-y-8">
                {timeline.map((t, idx) => (
                  <motion.div
                    key={t.title}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: false, margin: "-80px" }}
                    className="relative group"
                  >
                    <div className="absolute -left-4 top-1.5 h-4 w-4 rounded-full bg-background border-2 border-primary shadow-[0_0_0_6px_hsl(var(--primary)/0.10)]" />
                    <div className="rounded-2xl px-2 py-2 transition-all duration-300 ease-out will-change-transform group-hover:bg-background/70 group-hover:shadow-[0_18px_70px_rgba(20,30,60,0.10)] group-hover:border group-hover:border-border/70 group-hover:[transform:perspective(900px)_rotateX(6deg)_rotateY(-7deg)_translateY(-4px)]">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">{String(idx + 1).padStart(2, "0")}</p>
                      <p className="mt-1 font-semibold">{t.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{t.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding">
        <div className="container-custom">
          <TestimonialBubbleCarousel items={testimonials} />
        </div>
      </section>

      {/* Portfolio */}
      <PortfolioMasonry items={projects} />

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="rounded-3xl border border-border/70 bg-gradient-to-r from-primary/14 via-accent/12 to-secondary/12 p-8 sm:p-10 shadow-[0_18px_70px_rgba(20,30,60,0.10)]">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div>
                <span className="section-label">Ready to Start?</span>
                <h2 className="section-title mt-2">Ready to Start Your Project?</h2>
                <p className="mt-3 text-muted-foreground max-w-2xl">
                  Tell us what you’re building — we’ll help you plan, design, and launch with confidence.
                </p>
              </div>
              <Button asChild size="lg" className="rounded-full px-8">
                <Link to="/contact">Get in Touch</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
