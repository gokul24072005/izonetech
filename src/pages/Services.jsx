import { motion } from "framer-motion";
import { MessageSquare, Phone, MessageCircle, Megaphone, Vote, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { Button } from "../components/ui/button";

const services = [
  {
    icon: MessageSquare,
    title: "Bulk SMS",
    description: "Send thousands of messages instantly to your audience with our robust bulk SMS platform.",
    path: "/services/bulk-sms",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: Phone,
    title: "Voice SMS",
    description: "Deliver personalized voice messages to your customers at scale with high clarity.",
    path: "/services/voice-sms",
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp Panel",
    description: "Manage and send bulk WhatsApp messages through our easy-to-use panel.",
    path: "/services/whatsapp-panel",
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
  },
  {
    icon: Megaphone,
    title: "WhatsApp Marketing",
    description: "Run powerful WhatsApp marketing campaigns to engage and convert your audience.",
    path: "/services/whatsapp-marketing",
    color: "text-pink-500",
    bg: "bg-pink-500/10",
  },
  {
    icon: Vote,
    title: "Digital Election Campaign",
    description: "Comprehensive digital campaign solutions for political outreach and voter engagement.",
    path: "/services/digital-election-campaign",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Services = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              Our Services
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Communication
              <span className="gradient-text block">Solutions</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Powerful messaging and marketing services to connect your business with customers at scale.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Link
                  to={service.path}
                  className="glass-card p-8 hover-glow group flex flex-col h-full block"
                >
                  <div className={`w-16 h-16 rounded-xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <service.icon className={`w-8 h-8 ${service.color}`} />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-sm flex-1">{service.description}</p>
                  <div className="flex items-center gap-2 mt-6 text-primary text-sm font-medium">
                    Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card glow-border p-12 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Contact us today to find the right communication solution for your business.
              </p>
              <Link to="/contact">
                <Button size="lg" className="glow-border hover-glow">
                  Contact Us
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
