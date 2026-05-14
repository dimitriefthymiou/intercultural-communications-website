"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/intercultural", label: "Intercultural Encounter" },
  { href: "/cultural-representation", label: "Cultural Representation" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav style={{
      borderBottom: "1px solid #d6d0c4",
      padding: "1.25rem 2.5rem",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "var(--stone)",
      position: "sticky",
      top: 0,
      zIndex: 50,
    }}>
      <span style={{
        fontFamily: "var(--font-serif)",
        fontSize: "1.1rem",
        fontWeight: 300,
        letterSpacing: "0.05em",
      }}>
        Architecture &amp; Culture
      </span>

      <ul style={{ display: "flex", gap: "2rem", listStyle: "none", margin: 0, padding: 0 }}>
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link href={href} style={{
              fontFamily: "var(--font-sans)",
              fontSize: "0.8rem",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              textDecoration: "none",
              color: pathname === href ? "var(--terracotta)" : "var(--muted)",
              borderBottom: pathname === href ? "1px solid var(--terracotta)" : "none",
              paddingBottom: "2px",
              transition: "color 0.2s",
            }}>
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}