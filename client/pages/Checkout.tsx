import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate processing
    await new Promise((r) => setTimeout(r, 600));
    clearCart();
    navigate("/success");
  };

  if (items.length === 0) {
    return (
      <div className="container py-16">
        <p className="text-muted-foreground">Your cart is empty.</p>
        <Button asChild className="mt-4"><Link to="/shop">Browse products</Link></Button>
      </div>
    );
  }

  return (
    <section className="py-10 md:py-14">
      <div className="container grid gap-8 lg:grid-cols-3">
        <form className="space-y-6 lg:col-span-2" onSubmit={placeOrder}>
          <div className="rounded-lg border bg-card p-6">
            <h2 className="text-xl font-semibold">Shipping Information</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm">First name</label>
                <input required className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div>
                <label className="text-sm">Last name</label>
                <input required className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm">Address</label>
                <input required className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div>
                <label className="text-sm">City</label>
                <input required className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div>
                <label className="text-sm">Postal code</label>
                <input required className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div>
                <label className="text-sm">Country</label>
                <input required className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div>
                <label className="text-sm">Phone</label>
                <input type="tel" className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
            </div>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <h2 className="text-xl font-semibold">Payment</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="text-sm">Card number</label>
                <input inputMode="numeric" pattern="[0-9 ]*" minLength={12} maxLength={19} required className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div>
                <label className="text-sm">Expiry</label>
                <input placeholder="MM/YY" required className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
              <div>
                <label className="text-sm">CVC</label>
                <input required className="mt-1 h-10 w-full rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <Button asChild variant="outline"><Link to="/cart">Back to cart</Link></Button>
            <Button type="submit" disabled={loading}>{loading ? "Processing..." : "Place order"}</Button>
          </div>
        </form>

        <aside className="space-y-4 rounded-lg border bg-card p-6 h-fit">
          <h2 className="text-xl font-semibold">Order Summary</h2>
          <ul className="divide-y">
            {items.map((i) => (
              <li key={i.id} className="flex items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3">
                  <img src={i.product.image} alt={i.product.name} className="h-14 w-14 rounded object-cover" />
                  <div>
                    <div className="text-sm font-medium">{i.product.name}</div>
                    <div className="text-xs text-muted-foreground">x{i.quantity}</div>
                  </div>
                </div>
                <div className="text-sm font-medium">${(i.product.price * i.quantity).toFixed(2)}</div>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Shipping</span>
            <span>Free over $49</span>
          </div>
          <div className="flex items-center justify-between border-t pt-3 font-semibold">
            <span>Total</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
