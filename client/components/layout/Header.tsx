import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, Dog } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Header() {
  const { totalItems } = useCart();

  const navLink = ({ isActive }: { isActive: boolean }) =>
    cn(
      "px-3 py-2 text-sm font-medium rounded-md transition-colors",
      isActive
        ? "bg-secondary text-secondary-foreground"
        : "text-foreground/80 hover:text-foreground hover:bg-accent",
    );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Dog className="h-5 w-5" />
          </div>
          <span className="text-lg font-extrabold tracking-tight">DoggoMarket</span>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          <NavLink to="/" className={navLink} end>
            Home
          </NavLink>
          <NavLink to="/shop" className={navLink}>
            Shop
          </NavLink>
          <NavLink to="/training" className={navLink}>
            Training
          </NavLink>
          <NavLink to="/categories/dry-food" className={navLink}>
            Dry Food
          </NavLink>
          <NavLink to="/categories/treats" className={navLink}>
            Treats
          </NavLink>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="md:hidden">
            <Link to="/shop">Shop</Link>
          </Button>
          <Button asChild variant="default" className="relative">
            <Link to="/cart" aria-label="Cart">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Cart</span>
              {totalItems > 0 && (
                <span className="absolute -right-2 -top-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-xs font-semibold text-destructive-foreground">
                  {totalItems}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
