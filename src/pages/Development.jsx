import { motion } from "framer-motion";
import { Code, Globe, Smartphone, Database, Shield, Zap, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { Button } from "../components/ui/button";
import StackStatCard from "@/components/ui/StackStatCard";

const services = [
  {
    title: "Custom Web Applications",
    summary:
      "Tailored solutions built from scratch using modern frameworks like React, Next.js, and Vue.",
    fullContent:
      "We create bespoke web applications that perfectly align with your business requirements. Our team uses cutting-edge technologies including React, Next.js, Vue.js, and Angular to deliver scalable, maintainable solutions.",
    icon: Code,
    features: [
      "React & Next.js",
      "Vue.js & Nuxt",
      "TypeScript",
      "State Management",
      "API Integration",
      "Testing & QA",
    ],
  },
  {
    title: "Responsive Design",
    summary:
      "Mobile-first designs that look stunning and perform flawlessly across all devices.",
    fullContent:
      "Every website we build is fully responsive, ensuring a seamless experience from smartphones to large desktop monitors. We implement mobile-first strategies and test across multiple devices.",
    icon: Smartphone,
    features: [
      "Mobile-First Approach",
      "Cross-Browser Testing",
      "Fluid Layouts",
      "Touch Optimization",
      "PWA Support",
    ],
  },
  {
    title: "E-Commerce Solutions",
    summary:
      "Full-featured online stores with secure payments, inventory management, and analytics.",
    fullContent:
      "Build your online store with powerful e-commerce features including product management, secure checkout, payment gateway integration, and real-time analytics to grow your business.",
    icon: Globe,
    features: [
      "Shopify & WooCommerce",
      "Custom Storefronts",
      "Payment Integration",
      "Inventory System",
      "Order Management",
    ],
  },
  {
    title: "Backend Development",
    summary:
      "Robust server-side solutions with Node.js, Python, and cloud infrastructure.",
    fullContent:
      "Our backend expertise includes building RESTful APIs, GraphQL services, microservices architecture, and database design to power your applications with reliable, scalable infrastructure.",
    icon: Database,
    features: [
      "Node.js & Express",
      "Python & Django",
      "GraphQL APIs",
      "PostgreSQL & MongoDB",
      "Redis Caching",
    ],
  },
  {
    title: "Security & Compliance",
    summary:
      "Enterprise-grade security practices to protect your data and ensure compliance.",
    fullContent:
      "We implement industry-standard security measures including SSL/TLS encryption, input validation, authentication systems, and regular security audits to keep your applications safe.",
    icon: Shield,
    features: [
      "SSL/TLS Encryption",
      "OAuth & JWT",
      "GDPR Compliance",
      "Security Audits",
      "Penetration Testing",
    ],
  },
  {
    title: "Performance Optimization",
    summary:
      "Lightning-fast applications optimized for speed, SEO, and exceptional user experience.",
    fullContent:
      "Speed matters. We optimize every aspect of your application from code splitting and lazy loading to CDN integration and database query optimization for the best performance.",
    icon: Zap,
    features: [
      "Code Splitting",
      "Image Optimization",
      "CDN Integration",
      "Core Web Vitals",
      "SEO Best Practices",
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const Development = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 md:px-8 relative overflow-hidden min-h-svh flex items-center">
        <div className="absolute inset-0 hero-gradient" />
        <div className="absolute inset-0 grid-pattern opacity-[0.22]" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="page-badge">Our Services</span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Build Your Digital
              <span className="gradient-text block">Presence</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              From stunning websites to powerful web applications, we deliver
              cutting-edge solutions that drive business growth.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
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
            <h2 className="section-title">Technologies We Master</h2>
            <p className="section-subtitle">Modern tooling and practices across frontend, backend, and infrastructure.</p>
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
                description={service.summary}
                Icon={service.icon}
                tags={service.features?.slice(0, 5)}
                delay={index * 0.05}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false }}
            className="stack-card-wrapper p-px max-w-4xl mx-auto"
          >
            <div className="stack-card p-12 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/8 via-transparent to-accent/8" />
              <div className="relative z-10">
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                  Ready to Build Your Website?
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                  Let's discuss your project and create something extraordinary together.
                </p>
                <Link to="/contact">
                  <Button size="lg" className="rounded-full px-8">
                    Start Your Project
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

export default Development;
