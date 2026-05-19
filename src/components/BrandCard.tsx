import { Brand } from "@/types";
import Image from "next/image";

interface BrandCardProps {
  brand: Brand;
}

export default function BrandCard({ brand }: BrandCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-card shadow-md transition-all hover:shadow-lg">
      {/* Background Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <Image
          src={brand.backgroundUrl}
          alt={brand.label}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* New Badge */}
        {brand.isNew && (
          <div className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            NEW
          </div>
        )}
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        {/* Logo */}
        <div className="mb-2 h-12 w-12 overflow-hidden rounded-lg bg-white/90 backdrop-blur-sm">
          <Image
            src={brand.logoUrl}
            alt={`${brand.label} logo`}
            width={48}
            height={48}
            className="object-contain p-1"
          />
        </div>

        {/* Brand Name */}
        <h3 className="text-lg font-bold text-white drop-shadow-md">
          {brand.label}
        </h3>

        {/* Short Description */}
        <p className="line-clamp-2 text-sm text-white/90 drop-shadow-sm">
          {brand.shortDescription}
        </p>
      </div>
    </div>
  );
}
