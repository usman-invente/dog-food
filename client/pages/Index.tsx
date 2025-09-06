import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Bone, PawPrint, ShieldCheck, Truck } from "lucide-react";

export default function Index() {
  const featured = products.slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="container grid gap-10 py-16 md:grid-cols-2 md:gap-12 md:py-24">
          <div className="relative z-10 flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <PawPrint className="h-4 w-4" /> Premium Dog Nutrition
            </span>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Healthy Food for Happy Dogs
            </h1>
            <p className="mt-4 max-w-prose text-muted-foreground">
              Shop curated dry and wet food, delicious treats, and vet-approved supplements from top brands. Delivered fast to your door.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link to="/shop">Shop now</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="#categories">Browse categories</Link>
              </Button>
            </div>
            <div className="mt-8 grid max-w-xl grid-cols-2 gap-4 text-sm text-muted-foreground sm:grid-cols-4">
              <div className="flex items-center gap-2"><Truck className="h-4 w-4"/>Fast delivery</div>
              <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4"/>Vet-approved</div>
              <div className="flex items-center gap-2"><Bone className="h-4 w-4"/>High-quality</div>
              <div className="flex items-center gap-2"><PawPrint className="h-4 w-4"/>Loved by dogs</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-10 -z-10 rounded-full bg-primary/10 blur-3xl" />
            <div className="aspect-square overflow-hidden rounded-2xl border bg-accent/40 shadow-xl">
              {/* Use a dedicated dog hero image to ensure it's always a dog */}
              <img
                src={featured[0]?.image ?? "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=1400&q=80"}
                alt={featured[0]?.name ?? "Dog food assortment"}
                className="h-full w-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="border-t bg-muted/20 py-12 md:py-16">
        <div className="container">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold">Shop by Category</h2>
              <p className="text-muted-foreground">Everything your dog needs, in one place.</p>
            </div>
            <Button asChild variant="outline" className="hidden md:inline-flex">
              <Link to="/shop">Explore all</Link>
            </Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/categories/${c.slug}`}
                className="group relative overflow-hidden rounded-xl border bg-card p-6 transition-transform hover:scale-[1.01]"
              >
                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10" />
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold">{c.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Shop now</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold">Featured Picks</h2>
              <p className="text-muted-foreground">Top-rated food and treats for your best friend.</p>
            </div>
            <Button asChild variant="outline" className="hidden md:inline-flex">
              <Link to="/shop">View all products</Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />)
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
