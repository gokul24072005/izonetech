import { AnimatePresence, motion } from "framer-motion";
import {
  Target, Eye, Heart, Users, Calendar, Award, Lightbulb, X, Images, Code2, Server, Database, ChevronLeft, ChevronRight,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import Layout from "@/components/Layout";
import ExpertCard from "../components/ui/ExpertCard";
import CEOCard from "../components/ui/CEOCard";
import { useAdmin } from "@/context/AdminContext";

const values = [
  {
    icon: Heart,
    title: "Passion",
    description:
      "We pour our hearts into every project, treating your success as our own.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Constantly pushing boundaries to deliver cutting-edge solutions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working closely with clients to ensure perfect alignment with their vision.",
  },
  {
    icon: Award,
    title: "Excellence",
    description:
      "Committed to delivering nothing less than exceptional quality.",
  },
];

const team = [
  {
    name: "Sarah Chen",
    role: "CTO",
    avatar: "SC",
    bio: "Full-stack expert passionate about scalable architecture.",
  },
  {
    name: "Michael Rodriguez",
    role: "Lead Designer",
    avatar: "MR",
    bio: "Award-winning designer focused on user experience.",
  },
  {
    name: "Emily Johnson",
    role: "Project Manager",
    avatar: "EJ",
    bio: "Agile enthusiast ensuring seamless project delivery.",
  },
  {
    name: "David Kim",
    role: "Senior Developer",
    avatar: "DK",
    bio: "React specialist with a love for clean code.",
  },
  {
    name: "Lisa Wang",
    role: "UX Researcher",
    avatar: "LW",
    bio: "Data-driven designer advocating for user needs.",
  },
  {
    name: "James Miller",
    role: "DevOps Engineer",
    avatar: "JM",
    bio: "Cloud infrastructure specialist ensuring 99.9% uptime.",
  },
];

const ceoData = {
  name: "Mr.B.Kesavan M.E",
  role: "Founder/CEO",
  description:
    "Visionary leader with 15+ years of experience in the tech industry. Kesavan founded Izone Technologies with a mission to democratize world-class web development and help businesses of all sizes achieve digital excellence.",
};

const milestones = [
  {
    year: "2014",
    title: "Founded",
    description:
      "Izone Technologies was born with a vision to transform digital experiences.",
  },
  {
    year: "2016",
    title: "First Major Client",
    description: "Partnered with Fortune 500 company for enterprise solution.",
  },
  {
    year: "2018",
    title: "Team Expansion",
    description: "Grew to 25+ team members across multiple countries.",
  },
  {
    year: "2020",
    title: "Global Reach",
    description: "Expanded services to clients in 15+ countries worldwide.",
  },
  {
    year: "2022",
    title: "Industry Award",
    description: "Recognized as Top Web Development Agency of the Year.",
  },
  {
    year: "2024",
    title: "Innovation Hub",
    description: "Launched R&D division for emerging technologies.",
  },
];

const techStack = [
  {
    title: "Frontend",
    icon: Code2,
    desc: "Modern UI frameworks and tooling for fast, responsive experiences.",
    items: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vue.js"],
  },
  {
    title: "Backend",
    icon: Server,
    desc: "APIs and services built for scale, security, and performance.",
    items: ["Node.js", "Python", "GraphQL"],
  },
  {
    title: "Database",
    icon: Database,
    desc: "Reliable data layers and cloud-ready infrastructure foundations.",
    items: ["PostgreSQL", "MongoDB", "AWS", "Docker"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const About = () => {
  const { sitePhotos } = useAdmin();
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const orderedPhotos = useMemo(() => [...sitePhotos].reverse(), [sitePhotos]);
  const previewPhotos = orderedPhotos.slice(0, 5);

  const openGalleryAt = useCallback((index) => {
    setActivePhotoIndex(index);
    setShowAllPhotos(true);
  }, []);

  const closeGallery = useCallback(() => setShowAllPhotos(false), []);
  const showPrevPhoto = useCallback(() => {
    if (!orderedPhotos.length) return;
    setActivePhotoIndex((prev) => (prev - 1 + orderedPhotos.length) % orderedPhotos.length);
  }, [orderedPhotos.length]);
  const showNextPhoto = useCallback(() => {
    if (!orderedPhotos.length) return;
    setActivePhotoIndex((prev) => (prev + 1) % orderedPhotos.length);
  }, [orderedPhotos.length]);

  useEffect(() => {
    if (!showAllPhotos) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeGallery();
      if (e.key === "ArrowLeft") showPrevPhoto();
      if (e.key === "ArrowRight") showNextPhoto();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [closeGallery, showAllPhotos, showNextPhoto, showPrevPhoto]);

  const activePhoto = orderedPhotos[activePhotoIndex];
  return (
    <Layout hideNavbar={showAllPhotos}>
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="page-badge">About Us</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Innovating the
              <span className="block mt-2 overflow-visible">
                <span className="inline-block leading-[1.25] pb-[0.15em] gradient-text -mt-5">
                  Digital Landscape
                </span>
              </span>
            </h1>
            <p className="text-lg text-muted-foreground -mt-5">
              Izone Technology was established in 2016 at Trichy with diverse
              range of Knowledge, where "Izone Technology" is an IT Hub consists
              of all types of IT Services includes Web Designing and
              Development, Software and Mobile App Development, Digital
              Marketing Services Like Bulk SMS, Bulk Voice Call & Bulk WhatsApp,
              and also Students Career Development programs along with Final
              Year project Guidance Etc.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {[{
              icon: Target, title: "Our Mission", dir: -30,
              text: "We strive to develop smart application and websites for our clients for their IT efficiency and business profitability and to be a global leader and expert in providing Smart Training with smart skills.",
              tags: ["Smart Apps", "IT Efficiency", "Global Leader", "Smart Training"],
            }, {
              icon: Eye, title: "Our Vision", dir: 30,
              text: "Our Vision is to provide a smart training with smart skills and developing smart application and website with enthusiastically and with innovative methods in full-fledged customer satisfaction and beyond customer expectation.",
              tags: ["Smart Skills", "Innovation", "Customer First", "Excellence"],
            }].map(({ icon: Icon, title, dir, text, tags }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: dir }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                className="stack-card-wrapper"
              >
                <div className="stack-card p-7 sm:p-8">
                  <div className="relative z-10 flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <h2 className="font-display text-xl font-bold">{title}</h2>
                  </div>
                  <p className="relative z-10 text-muted-foreground text-sm leading-relaxed mb-5">{text}</p>
                  <div className="relative z-10 flex flex-wrap gap-2">
                    {tags.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full border border-primary/20 bg-card/80 text-xs font-medium text-foreground/80">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-16"
          >
            <span className="section-label">Our Values</span>
            <h2 className="section-title">What Drives Us</h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value, index) => {
              const palettes = [
                { line: "from-pink-500", ring: "ring-pink-500/40", pulse: "bg-pink-500", glow: "shadow-pink-500/20", bg: "bg-pink-500/10 border-pink-500/25", text: "text-pink-400" },
                { line: "from-violet-500", ring: "ring-violet-500/40", pulse: "bg-violet-500", glow: "shadow-violet-500/20", bg: "bg-violet-500/10 border-violet-500/25", text: "text-violet-400" },
                { line: "from-cyan-500", ring: "ring-cyan-500/40", pulse: "bg-cyan-500", glow: "shadow-cyan-500/20", bg: "bg-cyan-500/10 border-cyan-500/25", text: "text-cyan-400" },
                { line: "from-amber-500", ring: "ring-amber-500/40", pulse: "bg-amber-500", glow: "shadow-amber-500/20", bg: "bg-amber-500/10 border-amber-500/25", text: "text-amber-400" },
              ];
              const p = palettes[index % palettes.length];
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className={`group relative rounded-2xl border border-border/30 bg-card overflow-hidden cursor-default shadow-xl ${p.glow}`}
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

                  <div className="relative z-10 p-5 sm:p-6">
                    {/* icon with pulse ring */}
                    <div className="relative w-14 h-14 mb-4">
                      <motion.div
                        animate={{ scale: [1, 1.15, 1] }}
                        transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.4 }}
                        className={`absolute inset-0 rounded-2xl ring-2 ${p.ring} opacity-50`}
                      />
                      <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${p.bg}`}>
                        <value.icon className={`w-7 h-7 ${p.text}`} />
                      </div>
                      <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${p.pulse} animate-ping opacity-60`} />
                      <span className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${p.pulse}`} />
                    </div>

                    <h3 className={`font-bold text-base mb-1.5 group-hover:${p.text} transition-colors`}>{value.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-3">{value.description}</p>

                    {/* animated progress bar */}
                    <div className="h-0.5 w-full bg-border/30 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: "100%" }}
                        viewport={{ once: false }}
                        transition={{ duration: 1.4, delay: index * 0.12, ease: "easeOut" }}
                        className={`h-full bg-gradient-to-r ${p.line} to-transparent rounded-full`}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="section-padding">
        <div className="container-custom">
          {/* CEO Highlight Card */}
          <CEOCard
            name={ceoData.name}
            role={ceoData.role}
            description={ceoData.description}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-16"
          >
            <span className="section-label">Our Team</span>
            <h2 className="section-title">Meet the Experts</h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {team.map((member, index) => (
              <motion.div key={index} variants={itemVariants}>
                <ExpertCard
                  name={member.name}
                  role={member.role}
                  avatar={member.avatar}
                  bio={member.bio}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-16"
          >
            <span className="section-label">Our Journey</span>
            <h2 className="section-title">Company Timeline</h2>
          </motion.div>

          <div className="relative max-w-3xl mx-auto">
            {/* Animated vertical line */}
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary/20 origin-top hidden md:block"
            />

            {milestones.map((milestone, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: index * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-center mb-10 ${
                    isLeft ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-col md:flex-row`}
                >
                  {/* Card */}
                  <div className={`w-full md:w-[calc(50%-2rem)] ${
                    isLeft ? "md:pr-8" : "md:pl-8"
                  }`}>
                    <motion.div
                      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
                      className="group relative rounded-2xl border border-border/40 bg-card/90 backdrop-blur-xl p-5 overflow-hidden shadow-lg hover:border-primary/40 hover:shadow-primary/10 hover:shadow-xl transition-all duration-300"
                    >
                      {/* colour accent */}
                      <div className={`absolute top-0 ${
                        isLeft ? "right-0" : "left-0"
                      } bottom-0 w-1 bg-gradient-to-b from-primary to-accent rounded-full`} />
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                      <div className="relative z-10">
                        {/* year badge */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 mb-3">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          <span className="text-primary text-xs font-bold">{milestone.year}</span>
                        </div>
                        <h3 className="font-bold text-base mb-1.5 group-hover:text-primary transition-colors">{milestone.title}</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed">{milestone.description}</p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Centre dot */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 300 }}
                    className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-primary border-4 border-background shadow-lg shadow-primary/40 z-10"
                  />
                  {/* Mobile dot */}
                  <div className="md:hidden w-3 h-3 rounded-full bg-primary border-2 border-background my-2" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Site Photos — after timeline, grid preview + explore modal */}
      {orderedPhotos.length > 0 && (
        <section className="section-padding">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              className="rounded-3xl border border-border/70 bg-card/60 p-5 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
                <div>
                  <span className="text-primary font-medium text-xs uppercase tracking-[0.22em]">Gallery</span>
                  <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold mt-1">Our Moments</h2>
                  <p className="text-sm text-muted-foreground mt-1">Captured photos uploaded by admin.</p>
                </div>
                <button
                  onClick={() => openGalleryAt(0)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 border border-primary/30 text-primary text-sm font-semibold hover:bg-primary/20 transition-colors"
                >
                  <Images size={15} />
                  Explore All ({orderedPhotos.length})
                </button>
              </div>
            
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4">
                <motion.button
                  type="button"
                  variants={itemVariants}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => openGalleryAt(0)}
                  className="group relative lg:col-span-7 rounded-2xl overflow-hidden min-h-[240px] sm:min-h-[300px] border border-border/60"
                >
                  <img
                    src={previewPhotos[0]?.url}
                    alt={previewPhotos[0]?.name || "Gallery photo"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
                  <div className="absolute left-4 bottom-4 text-left text-white">
                    <p className="text-xs uppercase tracking-[0.2em] opacity-80">Featured</p>
                    <p className="text-sm sm:text-base font-semibold truncate max-w-[22rem]">{previewPhotos[0]?.name}</p>
                  </div>
                </motion.button>

                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false }}
                  className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4"
                >
                  {previewPhotos.slice(1).map((photo, idx) => (
                    <motion.button
                      type="button"
                      key={photo.id}
                      variants={itemVariants}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => openGalleryAt(idx + 1)}
                      className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-border/60"
                    >
                      <img src={photo.url} alt={photo.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </motion.button>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {showAllPhotos && activePhoto ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              onClick={closeGallery}
              aria-label="Close gallery"
            />

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-6xl"
            >
              <div className="rounded-2xl border border-white/20 bg-black/80 p-3 sm:p-4">
                <div className="relative rounded-xl overflow-hidden bg-black">
                  <img
                    src={activePhoto.url}
                    alt={activePhoto.name || "Gallery image"}
                    className="w-full h-[56vh] sm:h-[68vh] object-contain"
                  />

                  <button
                    type="button"
                    onClick={showPrevPhoto}
                    className="absolute left-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/15 border border-white/30 text-white hover:bg-white/30 transition-colors flex items-center justify-center"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={showNextPhoto}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/15 border border-white/30 text-white hover:bg-white/30 transition-colors flex items-center justify-center"
                    aria-label="Next photo"
                  >
                    <ChevronRight size={20} />
                  </button>

                  <button
                    type="button"
                    onClick={closeGallery}
                    className="absolute right-3 top-3 h-9 w-9 rounded-full bg-white/15 border border-white/30 text-white hover:bg-white/30 transition-colors flex items-center justify-center"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="mt-3 flex items-center justify-between text-white/90 text-xs sm:text-sm">
                  <p className="truncate pr-4">{activePhoto.name || "Photo"}</p>
                  <p>{activePhotoIndex + 1} / {orderedPhotos.length}</p>
                </div>

                <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                  {orderedPhotos.map((photo, idx) => (
                    <button
                      type="button"
                      key={photo.id}
                      onClick={() => setActivePhotoIndex(idx)}
                      className={`relative h-14 w-20 sm:h-16 sm:w-24 shrink-0 rounded-lg overflow-hidden border transition-colors ${idx === activePhotoIndex ? "border-primary" : "border-white/20"}`}
                    >
                      <img src={photo.url} alt={photo.name || `Photo ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Technology Stack */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            className="text-center mb-16"
          >
            <span className="section-label">Our Stack</span>
            <h2 className="section-title">Technologies We Master</h2>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
          >
            {techStack.map((stack) => (
              <motion.div
                key={stack.title}
                variants={itemVariants}
                className="stack-card-wrapper"
              >
                <div className="stack-card p-7 sm:p-8">
                  <div className="relative z-10 flex items-center gap-3 mb-4">
                    <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                      <stack.icon size={18} className="text-primary" />
                    </div>
                    <h3 className="font-display text-lg font-bold">{stack.title}</h3>
                  </div>
                  <p className="relative z-10 text-muted-foreground text-sm leading-relaxed mb-5">{stack.desc}</p>
                  <div className="relative z-10 flex flex-wrap gap-2">
                    {stack.items.map((t) => (
                      <span key={t} className="px-3 py-1 rounded-full border border-primary/20 bg-card/80 text-xs font-medium text-foreground/80">{t}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
