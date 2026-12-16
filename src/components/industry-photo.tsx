import Image, { type ImageProps } from "next/image";

// These legacy 1400 × 500 exports have compressed vertical proportions.
// Compensate only for the named files, leaving new photos at their native ratio.
// The inverse height keeps the visible bounds identical at every breakpoint.
const legacyBanners = new Set([
  "/images/real/industry-food.webp",
  "/images/real/industry-textiles.webp",
  "/images/real/industry-healthcare-photo.webp",
  "/images/real/industry-paper.webp",
]);

type PhotoProps = Pick<ImageProps, "alt" | "sizes" | "className"> & {
  src: string;
};

export function IndustryPhoto({ src, alt, sizes, className = "" }: PhotoProps) {
  const photo = (
    <Image
      src={src}
      alt={alt}
      sizes={sizes}
      fill
      className={`object-cover object-center ${className}`}
    />
  );
  if (src === "/images/real/industry-automotive.webp") {
    return (
      <div className="absolute inset-x-0 top-1/2 h-4/5 -translate-y-1/2 scale-y-125">
        {photo}
      </div>
    );
  }
  if (!legacyBanners.has(src)) return photo;
  return (
    <div className="absolute inset-x-0 top-1/2 h-[62.5%] -translate-y-1/2 scale-y-[1.6]">
      {photo}
    </div>
  );
}
