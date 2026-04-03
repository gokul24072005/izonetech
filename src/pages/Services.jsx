import { motion } from "framer-motion";
import { MessageSquare, Phone, MessageCircle, Megaphone, Vote, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { Button } from "../components/ui/button";
import StackStatCard from "@/components/ui/StackStatCard";

const services = [
  {
    icon: MessageSquare,
    title: "Bulk SMS",
    description: "Send messages at scale with reliable delivery, smart routing, and reporting.",
    path: "/services/bulk-sms",
    tags: ["OTP", "Promotional", "DLT Ready"],
  },
  {
    icon: Phone,
    title: "Voice SMS",
    description: "Reach customers with clear voice campaigns, alerts, and reminders.",
    path: "/services/voice-sms",
    tags: ["IVR", "Campaigns", "Multi-language"],
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Panel",
    description: "Manage templates, send broadcasts, and track engagement with ease.",
    path: "/services/whatsapp-panel",
    tags: ["Templates", "Broadcasts", "Reports"],
  },
  {
    icon: Megaphone,
    title: "WhatsApp Marketing",
    description: "Run targeted campaigns that engage, convert, and retain customers.",
    path: "/services/whatsapp-marketing",
    tags: ["Segmentation", "Automation", "Analytics"],
  },
  {
    icon: Vote,
    title: "Digital Election Campaign",
    description: "Digital outreach, content, and targeting to amplify your campaign impact.",
    path: "/services/digital-election-campaign",
    tags: ["Targeting", "Ads", "Insights"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const Services = () => {
  return (
    <Layout>
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 md:px-8 relative overflow-hidden min-h-svh flex items-center">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 grid-pattern opacity-[0.22]" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="page-badge">Our Services</span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight break-words mb-5">
              Communication
              <span className="gradient-text block">Solutions</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful messaging and marketing services to connect your business with customers at scale.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-center mb-10 sm:mb-14"
          >
            <span className="section-label">Our Stack</span>
            <h2 className="section-title">Services We Deliver</h2>
            <p className="section-subtitle">Clean, modern cards with clear details—built for readability and trust.</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, index) => (
              <StackStatCard
                key={service.title}
                title={service.title}
                description={service.description}
                Icon={service.icon}
                tags={service.tags}
                to={service.path}
                delay={index * 0.05}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            className="stack-card-wrapper p-px max-w-4xl mx-auto"
          >
            <div className="stack-card p-7 sm:p-10 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/8 via-transparent to-accent/8" />
              <div className="relative z-10">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  Ready to Get Started?
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                  Contact us today to find the right communication solution for your business.
                </p>
                <Link to="/contact">
                  <Button size="lg" className="rounded-full px-8">
                    Contact Us
                    <ArrowRight className="ml-2 w-4 h-4" />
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

export default Services;
