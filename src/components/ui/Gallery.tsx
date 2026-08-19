import Image from "next/image";

export function Gallery({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((image) => (
        <li key={image.src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-surface-muted">
          <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover" />
        </li>
      ))}
    </ul>
  );
}
