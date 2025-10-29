import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import {
  Brain,
  Network,
  Server,
  Database,
  Cpu,
  Code2,
  Lock,
  Globe,
} from "lucide-react";

const subjects = [
  {
    icon: Globe,
    name: "Web3",
    description: "Blockchain, Smart Contracts, DeFi",
    color: "from-purple-500 to-pink-500",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
    quizzes: 45,
  },
  {
    icon: Brain,
    name: "Artificial Intelligence",
    description: "ML, Deep Learning, Neural Networks",
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
    quizzes: 52,
  },
  {
    icon: Network,
    name: "Networking",
    description: "TCP/IP, Protocols, Network Security",
    color: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    iconColor: "text-green-600",
    quizzes: 38,
  },
  {
    icon: Server,
    name: "Operating Systems",
    description: "Process, Memory, File Systems",
    color: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600",
    quizzes: 41,
  },
  {
    icon: Database,
    name: "DSA",
    description: "Algorithms, Data Structures, Complexity",
    color: "from-indigo-500 to-purple-500",
    bgColor: "bg-indigo-50",
    iconColor: "text-indigo-600",
    quizzes: 67,
  },
  {
    icon: Cpu,
    name: "Computer Organization",
    description: "Architecture, Memory, CPU Design",
    color: "from-pink-500 to-rose-500",
    bgColor: "bg-pink-50",
    iconColor: "text-pink-600",
    quizzes: 33,
  },
  {
    icon: Lock,
    name: "Cybersecurity",
    description: "Encryption, Security Protocols",
    color: "from-red-500 to-orange-500",
    bgColor: "bg-red-50",
    iconColor: "text-red-600",
    quizzes: 29,
  },
  {
    icon: Code2,
    name: "Programming",
    description: "Languages, Paradigms, Best Practices",
    color: "from-teal-500 to-green-500",
    bgColor: "bg-teal-50",
    iconColor: "text-teal-600",
    quizzes: 58,
  },
];

export function SubjectsGrid() {
  return (
    <section id="subjects" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Choose Your Path
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Explore diverse computer science topics and start
            earning tokens today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {subjects.map((subject) => {
            const IconComponent = subject.icon;
            return (
              <Card
                key={subject.name}
                className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 hover:border-purple-200 h-full flex flex-col"
              >
                <div
                  className={`w-14 h-14 rounded-xl ${subject.bgColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform flex-shrink-0`}
                >
                  <IconComponent
                    className={`w-7 h-7 ${subject.iconColor}`}
                  />
                </div>

                <h3 className="text-xl mb-2 whitespace-nowrap overflow-hidden text-ellipsis">{subject.name}</h3>

                <p className="text-gray-600 text-sm flex-grow">
                  {subject.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}