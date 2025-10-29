import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Sparkles, TrendingUp, Award } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden min-h-screen">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 -z-10" />

      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob" />
      <div className="absolute top-40 right-10 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000" />

      <div className="container mx-auto px-6 md:px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Master Computer Science,
            <br />
            Earn Vibe Tokens
          </h1>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Challenge yourself with quizzes on Web3, AI, Networking, Operating
            Systems, DSA, and more. Get rewarded with Vibe Tokens for every quiz
            you complete.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-3xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                10K+
              </div>
              <div className="text-gray-600">Active Learners</div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-3xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                500K+
              </div>
              <div className="text-gray-600">Quizzes Completed</div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-100">
                <Sparkles className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="text-3xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                1M+
              </div>
              <div className="text-gray-600">Tokens Earned</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
