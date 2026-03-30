import { motion } from "framer-motion";
import { Linkedin, Twitter } from "lucide-react";

export default function ExpertCard({ name, role, avatar, bio, image }) {
  const imageUrl = image || `https://api.dicebear.com/7.x/personas/svg?seed=${name.replace(/\s/g, "")}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="expert-flip-wrapper"
    >
      <div className="expert-flip-inner">

        {/* ── Front ── */}
        <div className="expert-flip-face">
          {/* Top accent bar */}
          <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary" />

          <div className="relative z-10 p-6 flex flex-col items-center text-center h-full justify-center gap-3">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-primary/30 bg-primary/10">
                <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
              </div>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-primary border-2 border-card" />
            </div>

            <div>
              <h3 className="font-bold text-sm text-foreground">{name}</h3>
              <span className="text-primary text-xs font-semibold">{role}</span>
            </div>

            <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2 max-w-[180px]">{bio}</p>

            <div className="flex items-center gap-1.5 text-[10px] text-primary/50 font-medium tracking-widest uppercase mt-1">
              <span className="w-4 h-px bg-primary/30" />
              hover to flip
              <span className="w-4 h-px bg-primary/30" />
            </div>
          </div>
        </div>

        {/* ── Back ── */}
        <div className="expert-flip-back expert-flip-face">
          {/* Gradient bg */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
          <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-accent via-primary to-accent" />

          <div className="relative z-10 p-6 flex flex-col h-full justify-between">
            {/* Header */}
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl overflow-hidden border-2 border-primary/30 shrink-0">
                <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-foreground leading-tight">{name}</h3>
                <span className="text-primary text-xs font-semibold">{role}</span>
              </div>
              <div className="ml-auto w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-[10px] font-extrabold text-primary shrink-0">
                {avatar}
              </div>
            </div>

            {/* Bio */}
            <p className="text-muted-foreground text-xs leading-relaxed flex-1 mt-3">{bio}</p>

            {/* Social */}
            <div className="flex gap-2 mt-3">
              {[Linkedin, Twitter].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
