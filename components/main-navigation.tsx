"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About me", href: "/#about" },
  { id: "expertise", label: "Expertise", href: "/#expertise" },
  { id: "work", label: "Selected work", href: "/#work" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "resume", label: "Résumé", href: "/resume/" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

// Only the active navigation marker needs browser state. Links render on the server.
export function MainNavigation() {
  const pathname = usePathname();
  const [section, setSection] = useState("home");

  useEffect(() => {
    if (pathname !== "/") return;
    let frame = 0;
    const update = () => {
      const candidates = links
        .map(({ id }) => ({ id, element: document.getElementById(id) }))
        .filter(({ element }) => element !== null)
        .map(({ id, element }) => ({ id, top: element!.getBoundingClientRect().top }))
        .filter(({ top }) => top <= window.innerHeight * 0.35)
        .sort((a, b) => b.top - a.top);
      const nearest = candidates[0];
      const anchor = candidates.find(({ id }) => id === window.location.hash.slice(1));
      // About and Expertise share a row on desktop. Keep the chosen anchor active.
      setSection(anchor && nearest && Math.abs(anchor.top - nearest.top) <= 80 ? anchor.id : nearest?.id ?? "home");
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("hashchange", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onScroll);
    };
  }, [pathname]);

  const active = pathname === "/" ? section : pathname.startsWith("/resume") ? "resume" : pathname.startsWith("/work/") ? "work" : null;
  return <nav className="main-nav" aria-label="Main navigation">{links.map(({ id, label, href }) => {
    const current = active === id ? (pathname === "/" ? "location" : "page") : undefined;
    return pathname === "/" && id !== "resume"
      ? <a key={id} href={id === "home" ? "#home" : href.slice(1)} aria-current={current}>{label}</a>
      : <Link key={id} href={href} aria-current={current}>{label}</Link>;
  })}</nav>;
}
