import { trainingCourses } from "@/data/training";
import TrainingCard from "@/components/TrainingCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function TrainingPage() {
  return (
    <section className="py-10 md:py-14">
      <div className="container">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dog Training Courses</h1>
            <p className="text-muted-foreground">Expert-led classes for better behavior and stronger bonds.</p>
          </div>
          <div>
            <Button asChild variant="outline"><Link to="/training/tips">Training tips</Link></Button>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trainingCourses.map((c) => (
            <TrainingCard key={c.id} course={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
