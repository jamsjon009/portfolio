import { Terminal, Layers, Cpu, Database, Code, Zap, Brain, Shield, Rocket} from "lucide-react";
export const skills = [
  { name: "Python", icon: Terminal, level: "95%" },
  { name: "Django", icon: Layers, level: "90%" },
  { name: "FastAPI", icon: Cpu, level: "85%" },
  { name: "PostgreSQL", icon: Database, level: "88%" },
  { name: "React/JS", icon: Code, level: "82%" },
  { name: "Next.js", icon: Zap, level: "85%" },
];

export const specialties = [
  { label: "Python Expert", icon: Terminal, color: "from-blue-500/20" },
  { label: "Next.js Architect", icon: Zap, color: "from-white/10" },
  { label: "UI/UX Enthusiast", icon: Layers, color: "from-purple-500/20" },
  { label: "AI Integration", icon: Brain, color: "from-pink-500/20" },
  { label: "Cyber Security", icon: Shield, color: "from-red-500/20" },
  { label: "Full Stack Dev", icon: Code, color: "from-green-500/20" },
  { label: "Cloud Native", icon: Rocket, color: "from-orange-500/20" }
];

export const reviews = [
  {
    name: "Alex Rivers",
    role: "CTO, TechFlow",
    text: "The cleanest Python code I've ever seen integrated into a web project.",
    rating: 4.5
  },
  {
    name: "Sarah Chen",
    role: "Lead Dev, Innovate",
    text: "Transformed our legacy backend into a modern, lightning-fast API.",
    rating: 4.8
  },
  {
    name: "Marcus Thorne",
    role: "Product Manager",
    text: "An absolute pro who understands both logic and aesthetics.",
    rating: 3.9
  },
  {
    name: "Elena Vogt",
    role: "Founder, Peak",
    text: "Delivered a complex AI dashboard ahead of schedule. Incredible work.",
    rating: 5
  }
];

export const getStarCounts = (rating, totalStars = 5) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = totalStars - fullStars - (halfStar ? 1 : 0);
  return { fullStars, halfStar, emptyStars };
};