import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function SuccessPage() {
  return (
    <section className="py-16">
      <div className="container flex flex-col items-center text-center">
        <CheckCircle2 className="h-16 w-16 text-green-600" />
        <h1 className="mt-4 text-3xl font-bold">Order placed successfully</h1>
        <p className="mt-2 max-w-md text-muted-foreground">
          Thank you for your purchase. A confirmation email has been sent to you.
        </p>
        <div className="mt-6 flex gap-3">
          <Button asChild><Link to="/shop">Continue shopping</Link></Button>
          <Button asChild variant="outline"><Link to="/">Go home</Link></Button>
        </div>
      </div>
    </section>
  );
}
