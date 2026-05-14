"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface Slide {
  src: string;
  caption: string;
}

interface ImageSlideshowProps {
  slides: Slide[];
  alt: string;
}

export default function ImageSlideshow({ slides, alt }: ImageSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const paginate = (newDirection: number) => {
    setDirection(newDirection);
    setIndex((prev) => (prev + newDirection + slides.length) % slides.length);
  };

  return (
    <div style={{ margin: "3rem 0 3.5rem" }}>

      {/* Image container */}
      <div style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 10",
        overflow: "hidden",
        backgroundColor: "#e8e2d9",
      }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={slides[index].src}
              alt={`${alt} — ${index + 1}`}
              fill
              style={{ objectFit: "cover" }}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation arrows */}
        {slides.length > 1 && (
          <>
            <button
              onClick={() => paginate(-1)}
              style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(245, 240, 232, 0.85)",
                border: "none",
                width: "36px",
                height: "36px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 2,
                fontFamily: "var(--font-serif)",
                fontSize: "1.1rem",
                color: "var(--ink)",
              }}
            >
              ←
            </button>
            <button
              onClick={() => paginate(1)}
              style={{
                position: "absolute",
                right: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                background: "rgba(245, 240, 232, 0.85)",
                border: "none",
                width: "36px",
                height: "36px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 2,
                fontFamily: "var(--font-serif)",
                fontSize: "1.1rem",
                color: "var(--ink)",
              }}
            >
              →
            </button>
          </>
        )}

        {/* Slide counter */}
        <div style={{
          position: "absolute",
          bottom: "1rem",
          right: "1rem",
          fontFamily: "var(--font-sans)",
          fontSize: "0.65rem",
          letterSpacing: "0.1em",
          color: "var(--stone)",
          backgroundColor: "rgba(26, 26, 24, 0.45)",
          padding: "0.25rem 0.6rem",
          zIndex: 2,
        }}>
          {index + 1} / {slides.length}
        </div>
      </div>

      {/* Caption */}
      <div style={{
        borderLeft: "2px solid var(--terracotta)",
        paddingLeft: "1rem",
        marginTop: "1rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: "1rem",
      }}>
        <AnimatePresence mode="wait">
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.78rem",
              fontWeight: 300,
              lineHeight: 1.6,
              color: "var(--muted)",
              fontStyle: "italic",
            }}
          >
            {slides[index].caption}
          </motion.p>
        </AnimatePresence>

        {/* Dot indicators */}
        {slides.length > 1 && (
          <div style={{ display: "flex", gap: "6px", flexShrink: 0, paddingTop: "4px" }}>
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); }}
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  border: "none",
                  cursor: "pointer",
                  padding: 0,
                  backgroundColor: i === index ? "var(--terracotta)" : "#d6d0c4",
                  transition: "background-color 0.3s",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}