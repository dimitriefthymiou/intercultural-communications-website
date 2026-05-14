"use client";
import { useEffect, useRef } from "react";

interface ColumnSVGProps {
  flip?: boolean;
}

export default function ColumnSVG({ flip = false }: ColumnSVGProps) {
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
      path.style.strokeDashoffset = `${length}`;

      const drawStart = (totalPaths - 1 - i) * stagger;
      const undrawStart = totalDraw + pause + i * stagger;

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

  const addRef = (el: SVGPathElement | null, i: number) => {
    if (el) pathRefs.current[i] = el;
  };

  const cols = flip
    ? [{ x: 110, opacity: 1 }, { x: 50, opacity: 0.45 }]
    : [{ x: 50, opacity: 0.45 }, { x: 110, opacity: 1 }];

  let idx = 0;
  const paths: React.ReactElement[] = [];

  cols.forEach(({ x, opacity }) => {
    const i = idx;
    paths.push(
      <g key={x} opacity={opacity}>
        <path ref={(el) => addRef(el, i + 0)} d={`M${x} 9999 V220`}            stroke="#1a1a18" strokeWidth="1.4" strokeLinecap="round" />
        <path ref={(el) => addRef(el, i + 1)} d={`M${x - 9} 9999 V230`}        stroke="#1a1a18" strokeWidth="0.5" strokeLinecap="round" opacity="0.35" />
        <path ref={(el) => addRef(el, i + 2)} d={`M${x + 9} 9999 V230`}        stroke="#1a1a18" strokeWidth="0.5" strokeLinecap="round" opacity="0.35" />
        <path ref={(el) => addRef(el, i + 3)} d={`M${x - 34} 195 H${x + 34}`}  stroke="#1a1a18" strokeWidth="2"   strokeLinecap="round" />
        <path ref={(el) => addRef(el, i + 4)} d={`M${x - 24} 210 H${x + 24}`}  stroke="#1a1a18" strokeWidth="1.4" strokeLinecap="round" />
        <path ref={(el) => addRef(el, i + 5)} d={`M${x - 15} 220 H${x + 15}`}  stroke="#1a1a18" strokeWidth="1"   strokeLinecap="round" />
        <path ref={(el) => addRef(el, i + 6)} d={`M${x - 30} 9999 H${x + 30}`} stroke="#1a1a18" strokeWidth="1.6" strokeLinecap="round" />
        <path ref={(el) => addRef(el, i + 7)} d={`M${x - 40} 9999 H${x + 40}`} stroke="#1a1a18" strokeWidth="2"   strokeLinecap="round" />
        <path ref={(el) => addRef(el, i + 8)} d={`M${x - 34} 204 H${x + 34}`}  stroke="#c4603a" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
      </g>
    );
    idx += 9;
  });

  return (
    <svg
      viewBox="0 0 160 10000"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", height: "100%" }}
      preserveAspectRatio="xMidYMin meet"
    >
      {paths}
    </svg>
  );
}