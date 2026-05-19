import { brands } from "@/data/brands";
import BrandCard from "./BrandCard";

export default function BrandsSection() {
  return (
    <section id="brands" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Our Brands</h2>
          <p className="text-lg text-muted-foreground">
            Discover our diverse collection of restaurant brands
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {brands.map((brand) => (
            <BrandCard key={brand.label} brand={brand} />
          ))}
        </div>
      </div>
    </section>
  );
}
