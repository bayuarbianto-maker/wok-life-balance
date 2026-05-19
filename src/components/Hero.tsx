export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-background py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            Multi-brand delivery-only restaurants serving{" "}
            <span className="text-primary">fresh wok dishes</span>
          </h1>
          <p className="mb-8 text-lg text-muted-foreground md:text-xl">
            Explore our diverse collection of wok-inspired restaurant brands, each offering unique flavors delivered right to your door.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
            <button className="rounded-lg bg-primary px-8 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90">
              Explore Brands
            </button>
            <button className="rounded-lg border border-input bg-background px-8 py-3 text-base font-semibold transition-colors hover:bg-accent hover:text-accent-foreground">
              Find Outlets
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute left-0 top-1/4 -translate-y-1/2 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute right-0 bottom-1/4 translate-y-1/2 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
    </section>
  );
}
