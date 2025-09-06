import { useParams, Link } from "react-router-dom";
import { categories, products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = categories.find((c) => c.slug === slug);

  if (!category) {
    return (
      <div className="container py-16">
        <h1 className="text-2xl font-semibold">Category not found</h1>
        <p className="mt-2 text-muted-foreground">We couldn't find that category.</p>
        <div className="mt-4">
          <Button asChild>
            <Link to="/shop">Back to shop</Link>
          </Button>
        </div>
      </div>
    );
  }

  const filtered = products.filter((p) => p.category === category.name);

  return (
    <section className="py-10 md:py-14">
      <div className="container">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-bold">{category.name}</h1>
            <p className="text-muted-foreground">{filtered.length} items</p>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg border bg-card p-8 text-center">
            <p className="text-muted-foreground">No products found in this category.</p>
            <div className="mt-4">
              <Button asChild>
                <Link to="/shop">Browse products</Link>
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
