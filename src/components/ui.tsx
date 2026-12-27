import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { HexIcon, type HexIconName } from "./HexIcon";
import { Icon, type IconName } from "./Icon";
import { Photo } from "./Photo";

export type From = "left" | "right" | "top" | "bottom" | "hex" | "wipe-left" | "wipe-right" | "wipe-top" | "wipe-bottom";
export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** The two halves of a capsule. They part slightly on hover. */
export const Cap = ({ children, icon = "arrow" }: { children: ReactNode; icon?: IconName }) => <><span className="cap-a">{children}</span><span className="cap-b"><Icon name={icon} size={18} /></span></>;

export function Button({ href, children, icon, tone }: { href: string; children: ReactNode; icon?: IconName; tone?: "line" | "dark" }) {
  const cls = `btn${tone ? ` btn-${tone}` : ""}`;
  if (href.startsWith("/")) return <Link className={cls} href={href}><Cap icon={icon}>{children}</Cap></Link>;
  return <a className={cls} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}><Cap icon={icon}>{children}</Cap></a>;
}

/** A photo that opens from a hexagon, or wipes in from one side, with a slow drift inside its frame. */
export function Shot({ slug, sizes, from = "hex", wait = 0, className = "", focus, drift = 0.05 }: { slug: string; sizes: string; from?: From; wait?: number; className?: string; focus?: string; drift?: number }) {
  return (
    <figure className={`shot ${className}`} data-reveal={from} style={delay(wait)}>
      <div className="shot-in"><div className="shot-drift" data-parallax={drift}><Photo slug={slug} sizes={sizes} focus={focus} /></div></div>
    </figure>
  );
}

/** Opening of every inner page: a wide photo with a cream label sitting on its lower edge. */
export function PageHero({ title, lead, photo, focus, icon, children }: { title: string; lead: string; photo: string; focus?: string; icon: HexIconName; children?: ReactNode }) {
  return (
    <section className="top">
      <div className="top-photo"><div data-parallax="-0.1"><Photo slug={photo} sizes="100vw" priority focus={focus} /></div></div>
      <div className="wrap"><div className="label top-label">
        <span className="top-hex"><HexIcon name={icon} size={40} /></span>
        <h1>{title}</h1><p>{lead}</p>{children}
      </div></div>
    </section>
  );
}

export function NextStep({ title, text, topic }: { title: string; text: string; topic?: string }) {
  return (
    <section className="next"><div className="wrap next-in">
      <div data-reveal="left"><h2>{title}</h2><p>{text}</p></div>
      <div className="row" data-reveal="right"><Button href={`/admissions${topic ? `?course=${encodeURIComponent(topic)}` : ""}#enquiry`} tone="dark">Send an enquiry</Button><Button href="/contact" tone="line" icon="pin">Visit the college</Button></div>
    </div></section>
  );
}
