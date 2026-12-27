import type { MetadataRoute } from "next";
import { menuTiles, siteUrl } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap { return menuTiles.map((t) => ({ url: `${siteUrl}${t.href === "/" ? "" : t.href}` })); }
