"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import ColumnSVG from "@/components/ColumnSVG";

const quotes = [
  { text: "Architecture is the learned game, correct and magnificent, of forms assembled in the light.", author: "Le Corbusier" },
  { text: "A building has integrity just like a man — and just as seldom.", author: "Ayn Rand" },
  { text: "Space is the breath of art.", author: "Frank Lloyd Wright" },
  { text: "Architecture is inhabited sculpture.", author: "Constantin Brancusi" },
  { text: "The details are not the details. They make the design.", author: "Charles Eames" },
];

function RotatingQuotes() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      justifyContent: "flex-end",
      minHeight: "8rem",
      width: "280px",
      flexShrink: 0,
    }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.6 }}
        >
          <p style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(0.85rem, 1.2vw, 1rem)",
            fontWeight: 300,
            fontStyle: "italic",
            lineHeight: 1.6,
            color: "var(--muted)",
            marginBottom: "0.5rem",
          }}>
            "{quotes[index].text}"
          </p>
          <p style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.7rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--terracotta)",
          }}>
            — {quotes[index].author}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", position: "relative", display: "flex" }}>

      {/* Left columns */}
      <div style={{
        position: "fixed",
        left: 0,
        top: 0,
        width: "130px",
        height: "100vh",
        opacity: 0.35,
        pointerEvents: "none",
        zIndex: 0,
      }}>
        <ColumnSVG flip={false} />
      </div>

      {/* Right columns */}
      <div style={{
        position: "fixed",
        right: 0,
        top: 0,
        width: "130px",
        height: "100vh",
        opacity: 0.35,
        pointerEvents: "none",
        zIndex: 0,
      }}>
        <ColumnSVG flip={true} />
      </div>

      {/* Main content */}
      <div style={{ flex: 1, position: "relative", zIndex: 1 }}>

        {/* Hero */}
        <section style={{
          padding: "8rem 2.5rem 6rem",
          maxWidth: "900px",
          margin: "0 auto",
        }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "var(--terracotta)",
              marginBottom: "1.5rem",
            }}>
            Intercultural Communications in a Global World: A Portfolio
          </motion.p>

          {/* Title + divider + quotes */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: "2.5rem", marginBottom: "2rem" }}>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(2.8rem, 6vw, 5rem)",
                fontWeight: 300,
                lineHeight: 1.1,
                marginBottom: "2rem",
                flexShrink: 0,
              }}>
              Space, Stone,<br />
              <em>and Meaning</em>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{
                width: "1px",
                minHeight: "8rem",
                backgroundColor: "#d6d0c4",
                flexShrink: 0,
                alignSelf: "stretch",
              }}
            />

            <RotatingQuotes />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "1.05rem",
              fontWeight: 300,
              lineHeight: 1.8,
              color: "var(--muted)",
              maxWidth: "580px",
              marginBottom: "3rem",
            }}>
            An exploration into how architecture communicates personal values,
            identity and self-perception: From the built environments of
            Greece and the United Kingdom.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
            <Link href="/intercultural" style={{
              backgroundColor: "var(--ink)",
              color: "var(--stone)",
              padding: "0.85rem 2rem",
              fontFamily: "var(--font-sans)",
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}>
              Intercultural Encounter →
            </Link>
            <Link href="/cultural-representation" style={{
              border: "1px solid var(--ink)",
              color: "var(--ink)",
              padding: "0.85rem 2rem",
              fontFamily: "var(--font-sans)",
              fontSize: "0.8rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}>
              Cultural Representation →
            </Link>
          </motion.div>
        </section>

        {/* Divider */}
        <div style={{ borderTop: "1px solid #d6d0c4", margin: "0 2.5rem" }} />

        {/* Section previews */}
        <section style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          maxWidth: "900px",
          margin: "0 auto",
        }}>
          {[
            {
              num: "01",
              title: "Intercultural Encounter",
              desc: "A personal experience of architectural meaning across cultures: From the plateia to the high street.",
            },
            {
              num: "02",
              title: "Cultural Representation",
              desc: "A theoretical exploration of built forms as carriers of cultural meaning and personal identity.",
            },
          ].map(({ num, title, desc }) => (
            <div
              key={num}
              style={{
                padding: "3rem 2.5rem",
                borderRight: num === "01" ? "1px solid #d6d0c4" : "none",
                borderBottom: "1px solid #d6d0c4",
              }}>
              <p style={{
                fontFamily: "var(--font-serif)",
                fontSize: "0.85rem",
                color: "var(--terracotta)",
                marginBottom: "1rem",
              }}>{num}</p>
              <h2 style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.6rem",
                fontWeight: 400,
                marginBottom: "1rem",
                lineHeight: 1.2,
              }}>{title}</h2>
              <p style={{
                fontFamily: "var(--font-sans)",
                fontSize: "0.9rem",
                color: "var(--muted)",
                lineHeight: 1.7,
                fontWeight: 300,
              }}>{desc}</p>
            </div>
          ))}
        </section>

      </div>
    </div>
  );
}