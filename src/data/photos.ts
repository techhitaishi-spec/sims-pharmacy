import catalog from "./photo-catalog.json";
import manifest from "./photo-manifest.json";

export type PhotoInfo = { slug: string; cat?: string; alt: string; w: number; h: number; widths: number[]; blur: string };
const sizes = manifest as Record<string, { w: number; h: number; widths: number[]; blur: string }>;

export const photos: PhotoInfo[] = catalog.map(({ slug, cat, alt }: { slug: string; cat?: string; alt: string }) => ({ slug, cat, alt, ...sizes[slug] }));
const bySlug = new Map(photos.map((photo) => [photo.slug, photo]));

export function getPhoto(slug: string): PhotoInfo {
  const photo = bySlug.get(slug);
  if (!photo) throw new Error(`Unknown photo: ${slug}`);
  return photo;
}

export const photoGroups = [
  { id: "labs", label: "Laboratories" },
  { id: "chemistry", label: "Chemistry" },
  { id: "students", label: "Students" },
  { id: "classes", label: "Classes" },
  { id: "library", label: "Library" },
  { id: "campus", label: "Campus" },
];
