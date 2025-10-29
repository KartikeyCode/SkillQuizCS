import { Button } from "./ui/button";
import { Coins } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-6 md:px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-purple-600 to-blue-600 p-2 rounded-lg">
            <Coins className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            SkillQuizCS
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#subjects"
            className="text-gray-700 hover:text-purple-600 transition-colors"
          >
            Subjects
          </a>
          <a
            href="#how-it-works"
            className="text-gray-700 hover:text-purple-600 transition-colors"
          >
            How It Works
          </a>
          <a
            href="#features"
            className="text-gray-700 hover:text-purple-600 transition-colors"
          >
            Features
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button className="text-white bg-gradient-to-r from-purple-600 to-blue-600 hover:scale-105 hover:shadow-lg transition-all duration-300">
            Launch App
          </Button>
        </div>
      </div>
    </header>
  );
}
