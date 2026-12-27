"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { courseNav, menuTiles, navLeft, navRight, site } from "@/data/site";
import { HexIcon } from "./HexIcon";
import { Icon } from "./Icon";
import { Cap } from "./ui";

/** The crest sits in the middle with links on both sides. On phones the menu is a honeycomb. */
export function Header() {
  const path = usePathname();
  const [courses, setCourses] = useState(false);
  const [menu, setMenu] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const later = (open: boolean, wait: number) => { clearTimeout(timer.current); timer.current = setTimeout(() => setCourses(open), wait); };
  const here = (href: string) => (path === href ? "page" as const : undefined);

  useEffect(() => { setCourses(false); setMenu(false); }, [path]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setCourses((was) => { if (was && bar.current?.querySelector(".sheet")?.contains(document.activeElement)) opener.current?.focus(); return false; });
      setMenu((was) => { if (was) toggle.current?.focus(); return false; });
    };
    const away = (e: PointerEvent) => { if (!bar.current?.contains(e.target as Node)) setCourses(false); };
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", away);
    return () => { clearTimeout(timer.current); document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", away); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
    if (menu) sheet.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => { document.body.style.overflow = ""; };
  }, [menu]);

  return (
    <>
      <header className="bar" ref={bar} data-solid={courses || menu || undefined} onPointerLeave={(e) => e.pointerType === "mouse" && later(false, 160)}>
        <nav className="bar-side" aria-label="Main">
          <button ref={opener} type="button" aria-expanded={courses} aria-controls="courses-sheet" data-on={path.startsWith("/programs") || undefined} onPointerEnter={(e) => e.pointerType === "mouse" && later(true, 70)}
            onClick={(e) => { clearTimeout(timer.current); const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse"; setCourses((was) => mouse || !was); }}>Courses<Icon name="chevron" size={14} /></button>
          {navLeft.map((n) => <Link key={n.href} href={n.href} aria-current={here(n.href)} onPointerEnter={() => later(false, 60)}>{n.label}</Link>)}
        </nav>
        <Link className="brand" href="/" aria-label={`${site.name}, home`}><img src="/sims-crest.webp" width={39} height={52} alt="" /><span><b>SIMS</b>College of Pharmacy</span></Link>
        <nav className="bar-side is-right" aria-label="More">
          {navRight.map((n) => <Link key={n.href} href={n.href} aria-current={here(n.href)} onPointerEnter={() => later(false, 60)}>{n.label}</Link>)}
        </nav>
        <Link className="btn bar-cta" href="/admissions#enquiry"><Cap>Apply</Cap></Link>
        <button ref={toggle} type="button" className="burger" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} aria-controls="menu" onClick={() => setMenu((m) => !m)}><Icon name={menu ? "close" : "menu"} size={26} /></button>
        <div className="sheet" id="courses-sheet" data-open={courses || undefined}>
          {courseNav.map((c, i) => (
            <Link key={c.href} href={c.href} aria-current={here(c.href)} style={{ "--i": i } as CSSProperties} onClick={() => setCourses(false)}>
              <HexIcon name={c.icon} size={54} /><span><b>{c.label}</b><small>{c.full}, {c.years}</small><small>{c.note}</small></span>
            </Link>
          ))}
        </div>
      </header>
      <div className="menu" id="menu" data-open={menu || undefined} inert={!menu} ref={sheet}>
        <nav aria-label="Mobile">{menuTiles.map((t, i) => (
          <Link key={t.href} href={t.href} aria-current={here(t.href)} style={{ "--c": i % 3, "--r": Math.floor(i / 3), "--i": i } as CSSProperties} onClick={() => setMenu(false)}><HexIcon name={t.icon} size={34} /><span>{t.label}</span></Link>
        ))}</nav>
        <div className="row"><Link className="btn" href="/admissions#enquiry" onClick={() => setMenu(false)}><Cap>Apply now</Cap></Link><a className="btn btn-line" href={site.phones[0].href}><Cap icon="phone">Call us</Cap></a></div>
      </div>
    </>
  );
}
