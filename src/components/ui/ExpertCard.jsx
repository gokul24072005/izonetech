import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Linkedin, Twitter } from "lucide-react";

export default function ExpertCard({ name, role, avatar, bio, image }) {
  const [hovered, setHovered] = useState(false);
  const imageUrl = image || `https://api.dicebear.com/7.x/personas/svg?seed=${name.replace(/\s/g, "")}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl border border-border/50 bg-card/80 backdrop-blur-lg overflow-hidden cursor-default"
    >
      {/* Top accent line */}
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.35 }}
        className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary origin-left"
      />

      {/* Glow bg */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 pointer-events-none"
      />

      <div className="relative p-5">
        {/* Header row */}
        <div className="flex items-start gap-4 mb-4">
          {/* Avatar with ring */}
          <div className="relative shrink-0">
            <motion.div
              animate={{ scale: hovered ? 1.05 : 1 }}
              transition={{ duration: 0.3 }}
              className="w-14 h-14 rounded-xl overflow-hidden border-2 border-primary/25 bg-primary/10"
            >
              <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
            </motion.div>
            {/* Status dot */}
            <motion.span
              animate={{ scale: hovered ? 1.3 : 1 }}
              className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-primary border-2 border-card"
            />
          </div>

          {/* Name + role */}
          <div className="flex-1 min-w-0 pt-0.5">
            <h3 className="font-bold text-sm text-foreground truncate">{name}</h3>
            <span className="text-primary text-xs font-medium">{role}</span>
          </div>

          {/* Initials badge */}
          <div className="shrink-0 w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-xs font-extrabold text-primary">
            {avatar}
          </div>
        </div>

        {/* Bio */}
        <p className="text-muted-foreground text-xs leading-relaxed mb-4">{bio}</p>

        {/* Social links — slide up on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="flex gap-2"
            >
              {[Linkedin, Twitter].map((Icon, i) => (
                <button
                  key={i}
                  className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
