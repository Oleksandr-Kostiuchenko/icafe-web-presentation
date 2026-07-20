import { motion, useReducedMotion } from "framer-motion";

export default function Divider() {
  const reduce = useReducedMotion();
  return (
    <div className="relative h-px w-full bg-ink/10">
      <motion.div
        className="absolute inset-0 origin-left bg-bronze"
        initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
