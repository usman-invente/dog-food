import { useParams, Link } from "react-router-dom";
import { trainingCourses } from "@/data/training";
import { Button } from "@/components/ui/button";

export default function TrainingCoursePage() {
  const { id } = useParams<{ id: string }>();
  const course = trainingCourses.find((c) => c.id === id);

  if (!course) {
    return (
      <div className="container py-16">
        <h1 className="text-2xl font-semibold">Course not found</h1>
        <p className="mt-2 text-muted-foreground">We couldn't find that training course.</p>
        <div className="mt-4">
          <Button asChild>
            <Link to="/training">Back to courses</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <section className="py-10 md:py-14">
      <div className="container grid gap-8 md:grid-cols-2">
        <div className="overflow-hidden rounded-lg border bg-accent/40">
          <img src={course.image} alt={course.title} className="w-full object-cover" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{course.title}</h1>
          <p className="mt-2 text-muted-foreground">{course.level} • {course.duration}</p>
          <div className="mt-4 text-2xl font-semibold">{course.price}</div>
          <p className="mt-4 text-foreground/90">{course.description}</p>

          <div className="mt-6 flex gap-3">
            <Button asChild><Link to="/training">Back to courses</Link></Button>
            <Button onClick={() => alert('Booking simulated - integrate real booking later')}>Book now</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
