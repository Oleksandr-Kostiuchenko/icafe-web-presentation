import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

function ExpandIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 3H3v6M15 3h6v6M21 15v6h-6M3 15v6h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Lightbox({ image, alt, onClose }) {
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return createPortal(
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={alt}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-night/92 p-4 backdrop-blur-sm sm:p-10"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        onClick={onClose}
      >
        <motion.img
          src={image}
          alt={alt}
          className="max-h-full max-w-full rounded-lg object-contain shadow-2xl"
          initial={reduce ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити зображення"
          className="fixed top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-paper/10 text-paper backdrop-blur-md transition-colors duration-200 hover:bg-paper/20 sm:top-6 sm:right-6"
        >
          <CloseIcon />
        </button>
      </motion.div>
    </AnimatePresence>,
    document.body
  );
}

export default function Exhibit({ url, href, image, alt, caption, tag, old = false, dark = false, className = "" }) {
  const [open, setOpen] = useState(false);

  return (
    <figure className={className}>
      {tag && (
        <span
          className={
            "mb-3.5 inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] " +
            (old ? "bg-ink/8 text-ink-soft" : "bg-bronze text-paper")
          }
        >
          {tag}
        </span>
      )}
      <div
        className={
          "flex items-center gap-2 rounded-t-xl border border-b-0 px-3.5 py-2.5 " +
          (dark ? "border-paper/15 bg-paper/5" : "border-ink/10 bg-stone")
        }
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={"exhibit-dot " + (dark ? "bg-paper" : "bg-ink-soft/35")}
          />
        ))}
        {url && href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              "ml-1 truncate font-mono text-[11px] tracking-tight underline decoration-dotted underline-offset-2 transition-colors duration-200 " +
              (dark ? "text-paper/55 hover:text-paper" : "text-ink-soft hover:text-bronze")
            }
          >
            {url} ↗
          </a>
        ) : (
          url && (
            <span className={"ml-1 font-mono text-[11px] tracking-tight " + (dark ? "text-paper/55" : "text-ink-soft")}>
              {url}
            </span>
          )
        )}
      </div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Відкрити зображення на весь екран"
        className={
          "group relative block w-full cursor-zoom-in overflow-hidden rounded-b-xl border bg-black " +
          (dark ? "border-paper/15" : "border-ink/10")
        }
      >
        <img
          src={image}
          alt={alt}
          className={"w-full " + (old ? "saturate-[0.9] contrast-[0.97] brightness-[0.96] sepia-[0.16] grayscale-[0.55]" : "")}
        />
        <span className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink/55 text-paper backdrop-blur-sm transition-transform duration-200 group-hover:scale-110">
          <ExpandIcon />
        </span>
      </button>
      {caption && (
        <figcaption className={"mt-3 text-[13px] leading-relaxed " + (dark ? "text-paper/60" : "text-ink-soft")}>
          {caption}
        </figcaption>
      )}

      {open && <Lightbox image={image} alt={alt} onClose={() => setOpen(false)} />}
    </figure>
  );
}
