"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import ColumnSVG from "@/components/ColumnSVG";

function RevealBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <div style={{ backgroundColor: "var(--stone)", minHeight: "100vh", position: "relative" }}>

      {/* Left column */}
      <div style={{
        position: "absolute", left: 0, top: 0,
        width: "130px", height: "100%",
        opacity: 0.35, pointerEvents: "none", zIndex: 0,
      }}>
        <ColumnSVG flip={false} />
      </div>

      {/* Right column */}
      <div style={{
        position: "absolute", right: 0, top: 0,
        width: "130px", height: "100%",
        opacity: 0.35, pointerEvents: "none", zIndex: 0,
      }}>
        <ColumnSVG flip={true} />
      </div>

      {/* Header */}
      <div style={{
        borderBottom: "1px solid #d6d0c4",
        padding: "5rem 2.5rem 3rem",
        maxWidth: "900px",
        margin: "0 auto",
        position: "relative",
        zIndex: 1,
      }}>
        <RevealBlock>
          <p style={{
            fontFamily: "var(--font-sans)",
            fontSize: "0.75rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--terracotta)",
            marginBottom: "1.25rem",
          }}>
            About
          </p>
        </RevealBlock>
        <RevealBlock delay={0.1}>
          <h1 style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(2.2rem, 5vw, 4rem)",
            fontWeight: 300,
            lineHeight: 1.1,
          }}>
            The Amazing<br /><em>Author</em>
          </h1>
        </RevealBlock>
      </div>

      {/* Body */}
      <div style={{
        maxWidth: "780px",
        margin: "0 auto",
        padding: "4rem 2.5rem 6rem",
        position: "relative",
        zIndex: 1,
      }}>

        {/* Image + bio grid */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "3.5rem",
          alignItems: "start",
          marginBottom: "3.5rem",
        }}>

          {/* Image slot */}
          <RevealBlock>
            <div>
              <div style={{
                position: "relative",
                width: "100%",
                aspectRatio: "3 / 4",
                backgroundColor: "#e8e2d9",
                overflow: "hidden",
              }}>
                {/* Replace the src below with your own image path once ready */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: "0.75rem",
                }}>
                  <div style={{
                    width: "32px",
                    height: "1px",
                    backgroundColor: "#d6d0c4",
                  }} />
                  <p style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#b8b2a8",
                  }}>
                    Your photo here
                  </p>
                  <div style={{
                    width: "32px",
                    height: "1px",
                    backgroundColor: "#d6d0c4",
                  }} />
                </div>
                { 
                <Image
                  src="/images/me_photo.png"
                  alt="Dimitrios Efthymiou"
                  fill
                  style={{ objectFit: "cover" }}
                />
                }
              </div>

              {/* Image caption */}
              <div style={{
                borderLeft: "2px solid var(--terracotta)",
                paddingLeft: "1rem",
                marginTop: "1rem",
              }}>
                <p style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.75rem",
                  fontWeight: 300,
                  fontStyle: "italic",
                  lineHeight: 1.6,
                  color: "var(--muted)",
                }}>
                  Me.
                </p>
              </div>
            </div>
          </RevealBlock>

          {/* Bio text */}
          <RevealBlock delay={0.15}>
            <div style={{ paddingTop: "0.5rem" }}>

              <div style={{
                width: "40px",
                height: "1px",
                backgroundColor: "#d6d0c4",
                marginBottom: "2rem",
              }} />

              {/* Bio paragraph */}
              <p style={{
                fontFamily: "var(--font-serif)",
                fontSize: "1.1rem",
                fontWeight: 300,
                lineHeight: 1.9,
                color: "var(--ink)",
              }}>
                Hi I'm Dimitri, 21, and I have been living in Cambridge since 2016. Long enough to feel right at home but still not enough to not be regularly surprised. Over these years I have experienced both sides of this intercultural encounter. I was once the outsider trying to make sense of the place, and the local trying to explain it to family and friends from abroad.
              </p>
            </div>
          </RevealBlock>
        </div>

        {/* Continuation paragraph — full width */}
        <RevealBlock delay={0.2}>
          <div style={{
            borderTop: "1px solid #d6d0c4",
            paddingTop: "3rem",
          }}>
            <p style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.15rem",
              fontWeight: 300,
              lineHeight: 1.9,
              color: "var(--ink)",
              marginBottom: "2rem",
            }}>
              What fascinated me most when I first arrived was ofcourse the weather and the food but also some smaller, stranger things. Windows that could not open fully. Broomsticks angled at exactly forty-five degrees. These details accumulated into a question that I think crosses everyone's mind: why does a place feel the way it does?
            </p>
            <p style={{
              fontFamily: "var(--font-serif)",
              fontSize: "1.15rem",
              fontWeight: 300,
              lineHeight: 1.9,
              color: "var(--ink)",
            }}>
              I decided to explore this question through the lens of architecture. The grand, the canonical, the small and the everyday: the terrace, the flat block, the parliament. To show that how a people builds is inseparable from how a people thinks, and that learning to understand it, is quietly, a way of learning to understand each other.
            </p>
          </div>
        </RevealBlock>

      </div>
    </div>
  );
}