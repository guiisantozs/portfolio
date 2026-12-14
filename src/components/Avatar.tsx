import { avatars, type AvatarVariant } from "../data/portfolio";
import { portrait } from "../data/editorial";

type AvatarProps = {
  variant: AvatarVariant;
  className?: string;
  priority?: boolean;
  sizes: string;
};

export default function Avatar({
  variant,
  className,
  priority = false,
  sizes,
}: AvatarProps) {
  const avatar = avatars[variant];
  const photo = variant !== "laptop" ? portrait.source : "";

  return (
    <picture className={className}>
      {!photo && <source
        type="image/webp"
        srcSet={`${avatar.small} 560w, ${avatar.optimized} 1122w`}
        sizes={sizes}
      />}
      <img
        src={photo || avatar.original}
        alt={photo ? portrait.alt : avatar.alt}
        width={1122}
        height={1402}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
