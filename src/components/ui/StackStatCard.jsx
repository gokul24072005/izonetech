import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function StackStatCard({
  title,
  description,
  Icon,
  tags = [],
  to,
  className = "",
  iconClassName = "",
  delay = 0,
}) {
  const inner = (
    <div className={`stack-card p-7 sm:p-8 h-full ${className}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-background/70 border border-border flex items-center justify-center shadow-[0_12px_40px_rgba(20,30,60,0.08)]">
            {Icon ? <Icon className={`h-5 w-5 text-primary ${iconClassName}`} /> : null}
          </div>
          <h3 className="font-display text-lg sm:text-xl font-bold leading-tight">{title}</h3>
        </div>
        {to ? (
          <span className="h-10 w-10 rounded-2xl border border-border bg-background/60 flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/40 transition-colors">
            <ArrowRight className="h-4 w-4" />
          </span>
        ) : null}
      </div>

      {description ? (
        <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{description}</p>
      ) : null}

      {tags?.length ? (
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((t) => (
            <span key={t} className="tag-pill bg-background/60">
              {t}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <div className="stack-card-wrapper h-full">
        {to ? (
          <Link to={to} className="group block h-full">
            {inner}
          </Link>
        ) : (
          inner
        )}
      </div>
    </motion.div>
  );
}

