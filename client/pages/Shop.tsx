import { useMemo, useState } from "react";
import { products, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

export default function Shop() {
  const [active, setActive] = useState<string>("all");

  const filtered = useMemo(() => {
    if (active === "all") return products;
    const cat = categories.find((c) => c.slug === active)?.name;
    if (!cat) return products;
    return products.filter((p) => p.category === cat);
  }, [active]);

  return (
    <section className="py-10 md:py-14">
      <div className="container">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold">Shop Dog Food</h1>
            <p className="text-muted-foreground">Choose the best for your pup.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant={active === "all" ? "default" : "outline"} onClick={() => setActive("all")}>
              All
            </Button>
            {categories.map((c) => (
              <Button
                key={c.slug}
                variant={active === c.slug ? "default" : "outline"}
                onClick={() => setActive(c.slug)}
              >
                {c.name}
              </Button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
