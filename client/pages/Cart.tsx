import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const checkout = () => navigate("/checkout");

  return (
    <section className="py-10 md:py-14">
      <div className="container">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        {items.length === 0 ? (
          <div className="mt-6 rounded-lg border bg-card p-8 text-center">
            <p className="text-muted-foreground">Your cart is empty.</p>
            <Button asChild className="mt-4"><Link to="/shop">Browse products</Link></Button>
          </div>
        ) : (
          <div className="mt-6 grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              {items.map((i) => (
                <div key={i.id} className="flex gap-4 rounded-lg border bg-card p-4">
                  <img src={i.product.image} alt={i.product.name} className="h-24 w-24 rounded-md object-cover" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold">{i.product.name}</h3>
                        <p className="text-sm text-muted-foreground">{i.product.brand} • {i.product.weight}</p>
                      </div>
                      <div className="font-semibold">${(i.product.price * i.quantity).toFixed(2)}</div>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <label htmlFor={`qty-${i.id}`} className="text-sm">Qty</label>
                      <input
                        id={`qty-${i.id}`}
                        type="number"
                        min={1}
                        max={99}
                        value={i.quantity}
                        onChange={(e) => updateQuantity(i.id, Math.max(1, Math.min(99, Number(e.target.value))))}
                        className="h-10 w-20 rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                      <Button variant="ghost" onClick={() => removeFromCart(i.id)}>Remove</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-3 rounded-lg border bg-card p-6 h-fit">
              <h2 className="text-xl font-semibold">Order Summary</h2>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="pt-3 text-sm text-muted-foreground">
                Taxes and shipping calculated at checkout.
              </div>
              <Button className="w-full" onClick={checkout}>Checkout</Button>
              <Button variant="outline" className="w-full" onClick={clearCart}>Clear cart</Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
