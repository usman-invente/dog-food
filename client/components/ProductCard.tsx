import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import type { Product } from "@shared/api";
import { Link } from "react-router-dom";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <Card className="overflow-hidden transition-transform hover:scale-[1.01]">
      <Link to={`/product/${product.id}`} aria-label={product.name}>
        <div className="aspect-square w-full overflow-hidden bg-accent/50">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </Link>
      <CardContent className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold leading-tight">
              <Link to={`/product/${product.id}`}>{product.name}</Link>
            </h3>
            <p className="text-xs text-muted-foreground">{product.brand}</p>
          </div>
          <div className="text-right">
            <div className="font-semibold">${product.price.toFixed(2)}</div>
            <div className="text-xs text-muted-foreground">{product.weight}</div>
          </div>
        </div>
        <Button className="w-full" onClick={() => addToCart(product, 1)}>
          Add to cart
        </Button>
      </CardContent>
    </Card>
  );
}
