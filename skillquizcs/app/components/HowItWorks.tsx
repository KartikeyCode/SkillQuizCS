import { Badge } from "./ui/badge";
import { BookOpen, Trophy, Coins } from "lucide-react";

const steps = [
  {
    icon: BookOpen,
    title: "Choose a Subject",
    description:
      "Select from Web3, AI, Networking, OS, DSA, COA, and more computer science topics",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  {
    icon: Trophy,
    title: "Complete Quizzes",
    description:
      "Test your knowledge with carefully crafted questions and challenge yourself",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    icon: Coins,
    title: "Earn Vibe Tokens",
    description:
      "Get rewarded with Vibe Tokens for every quiz you complete successfully",
    color: "from-indigo-500 to-purple-500",
    bgColor: "bg-indigo-100",
    iconColor: "text-indigo-600",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-20 bg-gradient-to-br from-gray-50 to-gray-100"
    >
      <div className="container mx-auto px-8 xl:px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Three simple steps to start learning and earning
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={step.title} className="relative">
                  {/* Connection line */}
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-purple-300 to-blue-300 z-0" />
                  )}

                  <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                    {/* Step number */}
                    <div className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white z-10">
                      {index + 1}
                    </div>

                    <div
                      className={`w-16 h-16 rounded-2xl ${step.bgColor} flex items-center justify-center mb-6 mx-auto`}
                    >
                      <IconComponent className={`w-8 h-8 ${step.iconColor}`} />
                    </div>

                    <h3 className="text-2xl text-center mb-3">{step.title}</h3>

                    <p className="text-gray-600 text-center">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
