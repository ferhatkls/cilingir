"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { paths, nav } from "./data";
import { usePathname } from "next/navigation";
export function MenuBar() {
  const [open, set] = useState(false),
    path = usePathname();
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          observer.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll("section,article,figure")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [path]);
  return (
    <>
      <button
        className="menu"
        aria-label="Menü"
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "open" : ""}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <a
            key={i}
            className={
              path === paths[i] || (i === 1 && path.startsWith("/hizmetler/"))
                ? "active"
                : ""
            }
            href={paths[i]}
          >
            {i === 4 ? "SSS" : nav[i]}
          </a>
        ))}
      </nav>
    </>
  );
}
