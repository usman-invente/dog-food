export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-10 grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-lg font-semibold">DoggoMarket</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Premium marketplace for dog food, treats, and supplements. Healthy pups, happy humans.
          </p>
        </div>
        <div>
          <h4 className="font-medium">Customer Care</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Shipping & Returns</li>
            <li>Support</li>
            <li>Privacy Policy</li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium">Newsletter</h4>
          <p className="mt-3 text-sm text-muted-foreground">
            Join for exclusive offers and pet care tips.
          </p>
          <form
            className="mt-3 flex max-w-sm items-center gap-2"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              required
              placeholder="you@example.com"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            />
            <button
              type="submit"
              className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      <div className="border-t py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} DoggoMarket. All rights reserved.
      </div>
    </footer>
  );
}
