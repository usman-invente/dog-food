export interface TrainingCourse {
  id: string;
  title: string;
  duration: string;
  price: string;
  description: string;
  image: string;
  level: "Beginner" | "Intermediate" | "Advanced";
}

export const trainingCourses: TrainingCourse[] = [
  {
    id: "basic-obedience",
    title: "Basic Obedience",
    duration: "4 weeks",
    price: "$79",
    description: "Fundamental commands and leash skills for puppies and adult dogs.",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80",
    level: "Beginner",
  },
  {
    id: "advanced-recalls",
    title: "Advanced Recall & Off-Leash",
    duration: "6 weeks",
    price: "$129",
    description: "Build reliable recall and off-leash control in distracting environments.",
    image: "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=1200&q=80",
    level: "Advanced",
  },
  {
    id: "puppy-socialization",
    title: "Puppy Socialization",
    duration: "3 weeks",
    price: "$59",
    description: "Socialization, bite inhibition, and early training for puppies.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    level: "Beginner",
  },
];
