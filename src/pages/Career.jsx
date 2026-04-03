import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import {
  Heart, Coffee, Laptop, Globe, Users, Rocket,
  MapPin, Briefcase, Clock, X, Upload, GraduationCap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Layout from "@/components/Layout";
import { useAdmin } from "@/context/AdminContext";
import { useToast } from "@/hooks/use-toast";

const benefits = [
  { icon: Heart, title: "Health Insurance", description: "Comprehensive medical coverage for you and your family." },
  { icon: Coffee, title: "Free Snacks & Coffee", description: "Fully stocked kitchen with premium coffee and snacks." },
  { icon: Laptop, title: "Latest Equipment", description: "Top-of-the-line tools you need to succeed." },
  { icon: Globe, title: "Remote Flexibility", description: "Work from anywhere with our hybrid remote-first culture." },
  { icon: Users, title: "Team Events", description: "Regular team outings, hackathons, and company retreats." },
  { icon: Rocket, title: "Learning Budget", description: "Annual budget for courses and professional development." },
];

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const emptyJob = { name: "", email: "", phone: "", qualification: "", experience: "", location: "", message: "", resume: "", resumeName: "" };
const emptyIntern = { name: "", email: "", phone: "", address: "", role: "", duration: "", qualification: "", skills: "", message: "", resume: "", resumeName: "" };

function Field({ label, error, children }) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">{label}</label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

function ApplyModal({ title, onClose, onSubmit, children }) {
  const scrollRef = useRef(null);
  const [mobileActionsInContent, setMobileActionsInContent] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    document.documentElement.classList.add("modal-open");
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.documentElement.classList.remove("modal-open");
    };
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const compute = () => {
      const threshold = 8;
      const scrollable = el.scrollHeight - el.clientHeight > 1;
      const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight <= threshold;
      setMobileActionsInContent(!scrollable || atBottom);
    };

    const onScroll = () => compute();
    compute();
    requestAnimationFrame(compute);

    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", compute, { passive: true });

    const mo = new MutationObserver(compute);
    mo.observe(el, { childList: true, subtree: true, characterData: true });

    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", compute);
      mo.disconnect();
    };
  }, []);

  const modal = (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="bg-card border border-border rounded-xl w-full max-w-lg shadow-2xl flex flex-col"
        style={{ maxHeight: "calc(100vh - 2rem)" }}
      >
        <div className="flex items-center justify-between p-5 border-b border-border shrink-0">
          <h3 className="font-display font-semibold text-lg">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="h-8 w-8 flex items-center justify-center rounded-full bg-muted hover:bg-destructive/10 hover:text-destructive text-muted-foreground transition-colors"
            aria-label="Close"
          >
            <X size={16} />
          </button>
        </div>
        <form onSubmit={onSubmit} className="flex flex-col min-h-0 flex-1">
          <div ref={scrollRef} className="overflow-y-auto p-5 space-y-4 flex-1">
            {children}
            <div className="md:hidden pt-3">
              <div
                className={`flex flex-col gap-3 transition-opacity duration-200 ${
                  mobileActionsInContent ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                aria-hidden={!mobileActionsInContent}
              >
                <Button size="sm" type="submit" className="w-full">Submit Application</Button>
                <Button size="sm" type="button" variant="outline" onClick={onClose} className="w-full">Cancel</Button>
              </div>
            </div>
          </div>
          <div className="hidden md:block p-5 border-t border-border shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex flex-1 flex-col md:flex-row gap-3 md:justify-end">
                <Button size="sm" type="submit" className="w-full md:w-auto">Submit Application</Button>
                 <Button size="sm" type="button" variant="outline" onClick={onClose} className="w-full md:w-auto">Cancel</Button>
              </div>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modal, document.body);
}

export default function Career() {
  const { jobRoles, internRoles, addJobApplication, addInternApplication } = useAdmin();
  const { toast } = useToast();

  const [jobModal, setJobModal] = useState(null);
  const [internModal, setInternModal] = useState(false);
  const [jobForm, setJobForm] = useState(emptyJob);
  const [internForm, setInternForm] = useState(emptyIntern);
  const [jobErrors, setJobErrors] = useState({});
  const [internErrors, setInternErrors] = useState({});

  const setJ = (k) => (e) => setJobForm((f) => ({ ...f, [k]: e.target.value }));
  const setI = (k) => (e) => setInternForm((f) => ({ ...f, [k]: e.target.value }));

  const handleFile = (setter) => (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setter((f) => ({ ...f, resume: ev.target.result, resumeName: file.name }));
    reader.readAsDataURL(file);
  };

  const validateJob = () => {
    const e = {};
    if (!jobForm.name.trim()) e.name = "Required";
    if (!jobForm.email.trim()) e.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(jobForm.email)) e.email = "Invalid email";
    if (!jobForm.phone.trim()) e.phone = "Required";
    if (!jobForm.qualification.trim()) e.qualification = "Required";
    if (!jobForm.experience.trim()) e.experience = "Required";
    setJobErrors(e);
    return !Object.keys(e).length;
  };

  const validateIntern = () => {
    const e = {};
    if (!internForm.name.trim()) e.name = "Required";
    if (!internForm.email.trim()) e.email = "Required";
    else if (!/\S+@\S+\.\S+/.test(internForm.email)) e.email = "Invalid email";
    if (!internForm.phone.trim()) e.phone = "Required";
    if (!internForm.address.trim()) e.address = "Required";
    if (!internForm.role.trim()) e.role = "Required";
    if (!internForm.qualification.trim()) e.qualification = "Required";
    setInternErrors(e);
    return !Object.keys(e).length;
  };

  const submitJob = (e) => {
    e.preventDefault();
    if (!validateJob()) return;
    addJobApplication({ ...jobForm, jobRole: jobModal.roleName });
    setJobModal(null);
    setJobForm(emptyJob);
    setJobErrors({});
    toast({ title: "Application Submitted!", description: "We'll get back to you soon." });
  };

  const submitIntern = (e) => {
    e.preventDefault();
    if (!validateIntern()) return;
    addInternApplication(internForm);
    setInternModal(false);
    setInternForm(emptyIntern);
    setInternErrors({});
    toast({ title: "Application Submitted!", description: "We'll review your internship application." });
  };

  return (
    <Layout hideScrollToTop={Boolean(jobModal || internModal)} hideFooter={Boolean(internModal)}>
      {/* Hero */}
      <section className="pt-28 pb-16 px-4 md:px-8 relative overflow-hidden min-h-svh flex items-center">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="page-badge">Join Our Team</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-5">
              Build Your Career
              <span className="gradient-text block">With Us</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto">
              Join a team of passionate innovators shaping the future of web development.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} className="text-center mb-16">
            <span className="section-label">Benefits & Perks</span>
            <h2 className="section-title">We Take Care of Our Team</h2>
          </motion.div>
          <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: false }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <motion.div key={i} variants={itemVariants} className="glass-card p-6 hover-glow flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <b.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-1">{b.title}</h3>
                  <p className="text-muted-foreground text-sm">{b.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} className="text-center mb-16">
            <span className="section-label">Open Positions</span>
            <h2 className="section-title">Current Openings</h2>
          </motion.div>

          {jobRoles.length === 0 ? (
            <p className="text-center text-muted-foreground py-12">No open positions at the moment. Check back soon!</p>
          ) : (
            <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: false }} className="space-y-4 max-w-4xl mx-auto">
              {jobRoles.map((job) => (
                <motion.div key={job.id} variants={itemVariants} className="glass-card p-6 hover-glow flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-display font-semibold text-lg mb-2">{job.roleName}</h3>
                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><GraduationCap className="w-4 h-4" />{job.qualification}</span>
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{job.workTiming}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{job.location}</span>
                      <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${job.workCulture === "Remote" ? "bg-blue-500/20 text-blue-400" : "bg-orange-500/20 text-orange-400"}`}>
                        <Briefcase className="w-3 h-3" />{job.workCulture}
                      </span>
                    </div>
                  </div>
                  <Button
                    className="glow-border hover-glow shrink-0"
                    onClick={() => { setJobModal(job); setJobForm(emptyJob); setJobErrors({}); }}
                  >
                    Apply Now
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      {/* Internship Program */}
      <section className="section-padding bg-card/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            className="glass-card glow-border p-12 text-center relative overflow-hidden max-w-3xl mx-auto"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
            <div className="relative z-10">
              <span className="text-primary font-medium">Internship Program</span>
              <h2 className="font-display text-3xl font-bold mt-2 mb-4">Start Your Journey With Us</h2>
              <p className="text-muted-foreground mb-8">
                We offer internship opportunities for students and fresh graduates. Gain real-world experience working alongside our expert team.
              </p>
              <Button
                size="lg"
                className="glow-border hover-glow"
                onClick={() => { setInternModal(true); setInternForm(emptyIntern); setInternErrors({}); }}
              >
                Apply for Internship
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Job Apply Modal */}
      {jobModal && (
        <ApplyModal title={`Apply — ${jobModal.roleName}`} onClose={() => setJobModal(null)} onSubmit={submitJob}>
          <Field label="Full Name *" error={jobErrors.name}>
            <Input placeholder="John Doe" value={jobForm.name} onChange={setJ("name")} className="bg-background border-border" />
          </Field>
          <Field label="Email *" error={jobErrors.email}>
            <Input type="email" placeholder="john@example.com" value={jobForm.email} onChange={setJ("email")} className="bg-background border-border" />
          </Field>
          <Field label="Phone Number *" error={jobErrors.phone}>
            <Input placeholder="+91 9999999999" value={jobForm.phone} onChange={setJ("phone")} className="bg-background border-border" />
          </Field>
          <Field label="Qualification *" error={jobErrors.qualification}>
            <Input placeholder="e.g. B.Tech in Computer Science" value={jobForm.qualification} onChange={setJ("qualification")} className="bg-background border-border" />
          </Field>
          <Field label="Experience *" error={jobErrors.experience}>
            <Input placeholder="e.g. 2 years in React development" value={jobForm.experience} onChange={setJ("experience")} className="bg-background border-border" />
          </Field>
          <Field label="Current Location">
            <Input placeholder="e.g. Chennai, Tamil Nadu" value={jobForm.location} onChange={setJ("location")} className="bg-background border-border" />
          </Field>
          <Field label="Cover Letter">
            <Textarea placeholder="Tell us why you're a great fit..." rows={3} value={jobForm.message} onChange={setJ("message")} className="bg-background border-border resize-none" />
          </Field>
          <Field label="Resume / Document">
            <label className="flex items-center gap-3 px-4 py-3 rounded-lg border border-dashed border-border bg-background cursor-pointer hover:border-primary/50 transition-colors">
              <Upload size={16} className="text-muted-foreground shrink-0" />
              <span className="text-sm text-muted-foreground truncate">{jobForm.resumeName || "Upload resume (PDF, DOC)"}</span>
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFile(setJobForm)} />
            </label>
          </Field>
        </ApplyModal>
      )}

      {/* Intern Apply Modal */}
      {internModal && (
        <ApplyModal title="Apply for Internship" onClose={() => setInternModal(false)} onSubmit={submitIntern}>
          <Field label="Full Name *" error={internErrors.name}>
            <Input placeholder="John Doe" value={internForm.name} onChange={setI("name")} className="bg-background border-border" />
          </Field>
          <Field label="Email *" error={internErrors.email}>
            <Input type="email" placeholder="john@example.com" value={internForm.email} onChange={setI("email")} className="bg-background border-border" />
          </Field>
          <Field label="Phone Number *" error={internErrors.phone}>
            <Input placeholder="+91 9999999999" value={internForm.phone} onChange={setI("phone")} className="bg-background border-border" />
          </Field>
          <Field label="Address *" error={internErrors.address}>
            <Input placeholder="Your full address" value={internForm.address} onChange={setI("address")} className="bg-background border-border" />
          </Field>
          <Field label="Internship Role *" error={internErrors.role}>
            {internRoles.length > 0 ? (
              <select
                value={internForm.role}
                onChange={setI("role")}
                className="w-full h-10 px-3 rounded-md border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select a role...</option>
                {internRoles.map((r) => (
                  <option key={r.id} value={r.roleName}>{r.roleName}</option>
                ))}
              </select>
            ) : (
              <Input placeholder="e.g. Frontend Development Intern" value={internForm.role} onChange={setI("role")} className="bg-background border-border" />
            )}
          </Field>
          <Field label="Qualification *" error={internErrors.qualification}>
            <Input placeholder="e.g. B.Tech 3rd Year, CS" value={internForm.qualification} onChange={setI("qualification")} className="bg-background border-border" />
          </Field>
          <Field label="Skills">
            <Input placeholder="e.g. React, Node.js, Python" value={internForm.skills} onChange={setI("skills")} className="bg-background border-border" />
          </Field>
          <Field label="Preferred Duration">
            <Input placeholder="e.g. 3 months" value={internForm.duration} onChange={setI("duration")} className="bg-background border-border" />
          </Field>
          <Field label="Message">
            <Textarea placeholder="Tell us about yourself..." rows={3} value={internForm.message} onChange={setI("message")} className="bg-background border-border resize-none" />
          </Field>
          <Field label="Resume / Document">
            <label className="flex items-center gap-3 px-4 py-3 rounded-lg border border-dashed border-border bg-background cursor-pointer hover:border-primary/50 transition-colors">
              <Upload size={16} className="text-muted-foreground shrink-0" />
              <span className="text-sm text-muted-foreground truncate">{internForm.resumeName || "Upload resume (PDF, DOC)"}</span>
              <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFile(setInternForm)} />
            </label>
          </Field>
        </ApplyModal>
      )}
    </Layout>
  );
}
