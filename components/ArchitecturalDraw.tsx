"use client";
import { useEffect, useRef } from "react";

interface ColumnProps {
  x: number;
  pathRefs: React.MutableRefObject<SVGPathElement[]>;
  startIndex: number;
  opacity?: number;
}

function Column({ x, pathRefs, startIndex, opacity = 1 }: ColumnProps) {
  const addRef = (el: SVGPathElement | null, i: number) => {
    if (el) pathRefs.current[startIndex + i] = el;
  };

  return (
    <g opacity={opacity}>
      {/* Shaft */}
      <path ref={(el) => addRef(el, 0)} d={`M${x} 820 V280`} stroke="#1a1a18" strokeWidth="1.4" strokeLinecap="round" />
      {/* Fluting left */}
      <path ref={(el) => addRef(el, 1)} d={`M${x - 8} 820 V290`} stroke="#1a1a18" strokeWidth="0.5" strokeLinecap="round" opacity="0.35" />
      {/* Fluting right */}
      <path ref={(el) => addRef(el, 2)} d={`M${x + 8} 820 V290`} stroke="#1a1a18" strokeWidth="0.5" strokeLinecap="round" opacity="0.35" />
      {/* Capital top bar */}
      <path ref={(el) => addRef(el, 3)} d={`M${x - 32} 260 H${x + 32}`} stroke="#1a1a18" strokeWidth="2" strokeLinecap="round" />
      {/* Capital mid bar */}
      <path ref={(el) => addRef(el, 4)} d={`M${x - 22} 275 H${x + 22}`} stroke="#1a1a18" strokeWidth="1.4" strokeLinecap="round" />
      {/* Capital neck */}
      <path ref={(el) => addRef(el, 5)} d={`M${x - 14} 280 H${x + 14}`} stroke="#1a1a18" strokeWidth="1" strokeLinecap="round" />
      {/* Base top */}
      <path ref={(el) => addRef(el, 6)} d={`M${x - 28} 830 H${x + 28}`} stroke="#1a1a18" strokeWidth="1.6" strokeLinecap="round" />
      {/* Base bottom */}
      <path ref={(el) => addRef(el, 7)} d={`M${x - 36} 844 H${x + 36}`} stroke="#1a1a18" strokeWidth="2" strokeLinecap="round" />
      {/* Terracotta accent */}
      <path ref={(el) => addRef(el, 8)} d={`M${x - 32} 268 H${x + 32}`} stroke="#c4603a" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

export default function ArchitecturalDraw() {
  const pathRefs = useRef<SVGPathElement[]>([]);

  useEffect(() => {
    const paths = pathRefs.current.filter(Boolean);
    const totalPaths = paths.length;
    const perPath = 1100;
    const stagger = 120;
    const totalDraw = perPath + stagger * (totalPaths - 1);
    const pause = 1800;
    const totalCycle = totalDraw * 2 + pause * 2;

    paths.forEach((path, i) => {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;

      const drawStart = i * stagger;
      const undrawStart = totalDraw + pause + (totalPaths - 1 - i) * stagger;

      const keyframes = [
        { strokeDashoffset: length, offset: 0 },
        { strokeDashoffset: length, offset: drawStart / totalCycle },
        { strokeDashoffset: 0,      offset: (drawStart + perPath) / totalCycle },
        { strokeDashoffset: 0,      offset: undrawStart / totalCycle },
        { strokeDashoffset: length, offset: Math.min((undrawStart + perPath) / totalCycle, 1) },
        { strokeDashoffset: length, offset: 1 },
      ];

      path.animate(keyframes, {
        duration: totalCycle,
        iterations: Infinity,
        easing: "ease-in-out",
        fill: "forwards",
      });
    });
  }, []);

  return (
    <svg
      viewBox="0 0 100 900"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Left side columns */}
      <Column x={50}  pathRefs={pathRefs} startIndex={0}  opacity={1} />
      <Column x={110} pathRefs={pathRefs} startIndex={9}  opacity={0.5} />

      {/* Right side columns */}
      <Column x={-10} pathRefs={pathRefs} startIndex={18} opacity={0.7} />
    </svg>
  );
}