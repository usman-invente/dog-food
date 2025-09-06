import { useParams, useNavigate, Link } from "react-router-dom";
import { products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useMemo, useState } from "react";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const navigate = useNavigate();

  if (!product) {
    return (
      <div className="container py-16">
        <p className="text-muted-foreground">Product not found.</p>
        <Button asChild className="mt-4"><Link to="/shop">Back to shop</Link></Button>
      </div>
    );
  }

  const add = () => {
    addToCart(product, qty);
    navigate("/cart");
  };

  return (
    <section className="py-10 md:py-14">
      <div className="container grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-xl border bg-accent/40">
          <img src={product.image} alt={product.name} className="w-full object-cover" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="mt-1 text-muted-foreground">{product.brand} • {product.weight}</p>
          <div className="mt-4 text-2xl font-semibold">${product.price.toFixed(2)}</div>
          <p className="mt-4 leading-relaxed text-foreground/90">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <label htmlFor="qty" className="text-sm">Quantity</label>
            <input
              id="qty"
              type="number"
              min={1}
              max={99}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value))))}
              className="h-10 w-20 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button onClick={add} className="ml-1">Add to cart</Button>
          </div>

          <ul className="mt-8 grid gap-2 text-sm text-muted-foreground">
            <li>• Category: {product.category}</li>
            <li>• Rating: {product.rating.toFixed(1)} ({product.reviews} reviews)</li>
            {product.tags?.length ? <li>• Tags: {product.tags.join(", ")}</li> : null}
          </ul>
        </div>
      </div>
    </section>
  );
}
