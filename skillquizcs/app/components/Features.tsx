import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Zap,
  Users,
  Target,
  TrendingUp,
  Award,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Instant Rewards",
    description:
      "Earn Vibe Tokens immediately after completing each quiz",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
  },
  {
    icon: Users,
    title: "Community Driven",
    description:
      "Join thousands of learners competing and learning together",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
  },
  {
    icon: Target,
    title: "Skill Tracking",
    description:
      "Monitor your progress across different CS subjects",
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    icon: TrendingUp,
    title: "Difficulty Levels",
    description:
      "Progress from beginner to advanced topics at your own pace",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
  },
  {
    icon: Award,
    title: "Achievements",
    description:
      "Unlock badges and achievements as you master topics",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    icon: Shield,
    title: "Verified Content",
    description:
      "All quizzes are carefully reviewed by CS experts",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Platform Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to excel in computer science
            while earning rewards
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 border border-gray-200 hover:border-transparent hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Gradient border on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-400 via-blue-400 to-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-sm" />
                
                <div className="text-center">
                  <div
                    className={`w-16 h-16 rounded-full ${feature.bgColor} flex items-center justify-center mb-5 mx-auto group-hover:scale-110 transition-transform`}
                  >
                    <IconComponent
                      className={`w-8 h-8 ${feature.color}`}
                    />
                  </div>

                  <h3 className="text-xl mb-3">
                    {feature.title}
                  </h3>

                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}