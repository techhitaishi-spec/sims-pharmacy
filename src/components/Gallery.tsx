"use client";
import { useCallback, useState, type CSSProperties } from "react";
import type { PhotoInfo } from "@/data/photos";
import { Viewer } from "./Viewer";

const sides = ["left", "bottom", "right"];

export function Gallery({ photos, groups }: { photos: PhotoInfo[]; groups: { id: string; label: string }[] }) {
  const [group, setGroup] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const list = group === "all" ? photos : photos.filter((p) => p.cat === group);
  const close = useCallback(() => setOpen(null), []);
  return (
    <>
      <div className="tabs" role="group" aria-label="Filter photos">{[{ id: "all", label: "All photos" }, ...groups].map((g) => <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>{g.label}</button>)}</div>
      <div className="wall" key={group}>{list.map((p, i) => (
        <button key={p.slug} type="button" className={p.h > p.w ? "is-tall" : ""} data-reveal={sides[i % 3]} style={{ "--d": `${(i % 3) * 70}ms` } as CSSProperties} aria-label={`Open photo: ${p.alt}`} onClick={() => setOpen(i)}>
          <img src={`/images/${p.slug}-${p.widths[0]}.webp`} srcSet={p.widths.slice(0, 2).map((w) => `/images/${p.slug}-${w}.webp ${w}w`).join(", ")} sizes="(max-width: 699px) 50vw, 33vw" width={p.w} height={p.h} alt={p.alt} loading="lazy" decoding="async" style={{ backgroundImage: `url(${p.blur})` }} />
        </button>
      ))}</div>
      <Viewer views={list.map((p) => ({ src: `/images/${p.slug}-${[...p.widths].reverse().find((w) => w <= 1600)}.webp`, w: p.w, h: p.h, alt: p.alt, blur: p.blur }))} start={open} onClose={close} />
    </>
  );
}
