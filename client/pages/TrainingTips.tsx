import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const tips = [
  { id: "t1", title: "Consistency is key", body: "Use the same cues and routines so your dog learns faster." },
  { id: "t2", title: "Short sessions", body: "Keep training sessions short (5-10 minutes) and frequent." },
  { id: "t3", title: "Positive reinforcement", body: "Reward desired behaviors with treats, toys, or praise." },
  { id: "t4", title: "Ignore unwanted attention", body: "Avoid rewarding jumpy or demanding behavior; turn away instead." },
];

export default function TrainingTipsPage() {
  return (
    <section className="py-10 md:py-14">
      <div className="container">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-bold">Training Tips</h1>
            <p className="text-muted-foreground">Quick, practical advice to help you train your dog at home.</p>
          </div>
          <div>
            <Button asChild variant="outline"><Link to="/training">All courses</Link></Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {tips.map((t) => (
            <div key={t.id} className="rounded-lg border bg-card p-6">
              <h3 className="font-semibold">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
