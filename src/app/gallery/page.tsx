import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { photoGroups, photos } from "@/data/photos";

export const metadata: Metadata = { title: "Photo Gallery", description: "Photographs of the laboratories, classes, library and campus of SIMS College of Pharmacy, Guntur." };

export default function GalleryPage() {
  return <section className="plain"><div className="wrap"><h1>Photo gallery</h1><p className="plain-lead">Real days in our labs, classrooms, library and campus. Choose a photo to see it larger.</p><Gallery photos={photos.filter((p) => p.cat && p.cat !== "people")} groups={photoGroups} /></div></section>;
}
