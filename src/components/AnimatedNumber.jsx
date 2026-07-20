import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

const NUMBER_RE = /\d[\d\s ]*\d|\d/;

function group(n) {
  const sign = n < 0 ? "-" : "";
  return sign + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

// Counts the numeric part of a stat value up from 0 on first scroll into
// view (e.g. "≈10 800 €" -> prefix "≈", animated "10 800", suffix " €").
// Non-numeric strings render as-is; reduced motion skips straight to the
// final value.
export default function AnimatedNumber({ value, duration = 1.4, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();

  const match = typeof value === "string" ? value.match(NUMBER_RE) : null;
  const target = match ? parseFloat(match[0].replace(/[\s ]/g, "").replace(",", ".")) : 0;

  const [display, setDisplay] = useState(() => group(reduce ? target : 0));

  useEffect(() => {
    if (!match || !inView || reduce) return;
    const controls = animate(0, target, {
      duration,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(group(v)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  if (!match) {
    return <span ref={ref}>{value}</span>;
  }

  const prefix = value.slice(0, match.index);
  const suffix = value.slice(match.index + match[0].length);

  return (
    <span ref={ref} className="tabular">
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
