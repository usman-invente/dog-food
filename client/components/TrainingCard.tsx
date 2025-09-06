import type { TrainingCourse } from "@/data/training";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function TrainingCard({ course }: { course: TrainingCourse }) {
  return (
    <Card className="overflow-hidden">
      <Link to={`/training/${course.id}`}>
        <div className="aspect-video w-full overflow-hidden bg-accent/40">
          <img src={course.image} alt={course.title} className="h-full w-full object-cover" />
        </div>
      </Link>
      <CardContent>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold"><Link to={`/training/${course.id}`}>{course.title}</Link></h3>
            <p className="text-sm text-muted-foreground">{course.level} • {course.duration}</p>
          </div>
          <div className="text-right">
            <div className="font-semibold">{course.price}</div>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{course.description}</p>
        <div className="mt-4">
          <Button asChild><Link to={`/training/${course.id}`}>View course</Link></Button>
        </div>
      </CardContent>
    </Card>
  );
}
