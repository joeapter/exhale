import Image from "next/image";

// Eight-point zellige star, tiled as a subtle pattern for empty photo slots.
const ZELLIGE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'%3E%3Cg fill='none' stroke='%23F3DCC0' stroke-width='0.8' opacity='0.22'%3E%3Crect x='20' y='20' width='24' height='24'/%3E%3Crect x='20' y='20' width='24' height='24' transform='rotate(45 32 32)'/%3E%3Ccircle cx='32' cy='32' r='5'/%3E%3Cpath d='M0 32h8M56 32h8M32 0v8M32 56v8'/%3E%3C/g%3E%3C/svg%3E")`;

const TONES = [
  "linear-gradient(150deg, #B5643F 0%, #8A3F25 55%, #5B2817 100%)", // terracotta
  "linear-gradient(150deg, #C99A5B 0%, #A0703A 55%, #6E4A24 100%)", // saffron sand
  "linear-gradient(150deg, #2F5A63 0%, #1F3E46 55%, #14292F 100%)", // Fez blue
  "linear-gradient(150deg, #7C6A4E 0%, #5A4B35 55%, #3A2F21 100%)", // kasbah earth
];

export default function MoroccoImage({
  src,
  alt,
  tone = 0,
  sizes = "100vw",
  priority,
  className,
}: {
  src?: string;
  alt: string;
  tone?: number;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${className ?? ""}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 ${className ?? ""}`}
      style={{
        backgroundImage: `${ZELLIGE}, ${TONES[tone % TONES.length]}`,
        backgroundSize: "64px 64px, cover",
      }}
    />
  );
}
