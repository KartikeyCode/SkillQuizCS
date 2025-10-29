import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { SubjectsGrid } from "./components/SubjectsGrid";
import { HowItWorks } from "./components/HowItWorks";
import { Features } from "./components/Features";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <SubjectsGrid />
        <HowItWorks />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
