import { motion } from "framer-motion";
import { Brain, Bot, BarChart3, Eye, Cpu, Layers, ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import FlipCard from "@/components/ui/FlipCard";

const services = [
  {
    title: "Machine Learning Models",
    summary: "Custom ML models trained on your data to automate decisions and uncover insights.",
    fullContent: "We build and deploy custom machine learning models tailored to your business needs — from classification and regression to clustering and recommendation systems.",
    icon: <Brain className="w-7 h-7 text-primary" />,
    features: ["Supervised Learning", "Unsupervised Learning", "Model Training", "Hyperparameter Tuning", "Model Deployment"],
    shape3D: "cube",
  },
  {
    title: "Natural Language Processing",
    summary: "Understand and process human language with chatbots, sentiment analysis, and more.",
    fullContent: "Leverage NLP to build intelligent chatbots, automate document processing, perform sentiment analysis, and extract meaningful insights from unstructured text data.",
    icon: <Bot className="w-7 h-7 text-primary" />,
    features: ["Chatbot Development", "Sentiment Analysis", "Text Classification", "Named Entity Recognition", "Language Translation"],
    shape3D: "sphere",
  },
  {
    title: "Predictive Analytics",
    summary: "Forecast trends and outcomes using advanced statistical and AI-driven models.",
    fullContent: "Turn your historical data into future insights. Our predictive analytics solutions help you anticipate customer behavior, market trends, and operational risks.",
    icon: <BarChart3 className="w-7 h-7 text-primary" />,
    features: ["Demand Forecasting", "Churn Prediction", "Risk Assessment", "Sales Forecasting", "Anomaly Detection"],
    shape3D: "torus",
  },
  {
    title: "Computer Vision",
    summary: "Enable machines to interpret and understand visual data from images and videos.",
    fullContent: "Build powerful computer vision applications for object detection, facial recognition, quality inspection, and real-time video analytics.",
    icon: <Eye className="w-7 h-7 text-primary" />,
    features: ["Object Detection", "Image Classification", "Facial Recognition", "OCR", "Video Analytics"],
    shape3D: "octahedron",
  },
  {
    title: "AI Integration",
    summary: "Seamlessly integrate AI capabilities into your existing systems and workflows.",
    fullContent: "We integrate AI APIs and custom models into your existing platforms — from CRMs and ERPs to mobile apps and web services — with minimal disruption.",
    icon: <Cpu className="w-7 h-7 text-primary" />,
    features: ["API Integration", "OpenAI / Gemini", "Custom Pipelines", "Cloud AI Services", "Edge AI"],
    shape3D: "cube",
  },
  {
    title: "Deep Learning Solutions",
    summary: "Advanced neural networks for complex pattern recognition and generative AI tasks.",
    fullContent: "Harness the power of deep learning with neural network architectures for image generation, speech recognition, and complex data pattern analysis.",
    icon: <Layers className="w-7 h-7 text-primary" />,
    features: ["Neural Networks", "CNNs & RNNs", "Transformers", "Generative AI", "Transfer Learning"],
    shape3D: "sphere",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const AiMlDevelopment = () => {
  return (
    <Layout>
      <section className="pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6">
              AI & Machine Learning
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Intelligent Solutions
              <span className="gradient-text block">Powered by AI</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Transform your business with cutting-edge artificial intelligence and machine learning solutions built for real-world impact.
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
            viewport={{ once: false }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service, index) => (
              <FlipCard
                key={index}
                title={service.title}
                summary={service.summary}
                fullContent={service.fullContent}
                icon={service.icon}
                features={service.features}
                use3D={true}
                shape3D={service.shape3D}
                delay={index * 0.1}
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
            className="glass-card glow-border p-12 md:p-16 text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5" />
            <div className="relative z-10">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
                Ready to Leverage AI?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Let's build intelligent solutions that give your business a competitive edge.
              </p>
              <Link to="/contact">
                <Button size="lg" className="glow-border hover-glow">
                  Start Your AI Project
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

export default AiMlDevelopment;
