import Image from "next/image";

// cutout: transparent image → shown whole with a soft drop shadow
// blend:  white-background photo → white melts into the card colour
// else:   normal photo → cropped to fill its box
export default function SmartImage({ image, sizes, priority = false, className = "" }) {
  const mode = image.cutout
    ? "object-contain drop-shadow-[0_18px_22px_rgba(31,59,18,0.28)]"
    : image.blend
      ? "object-contain mix-blend-multiply"
      : "object-cover";

  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      // original: serve our own file as it is, without a second round of compression
      unoptimized={image.original}
      className={`${mode} ${className}`}
    />
  );
}
