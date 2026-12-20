import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { ValuePropSection } from "@/components/landing/ValuePropSection";
import { Footer } from "@/components/layout/Footer";

import { InteractiveShowcase } from "@/components/landing/InteractiveShowcase";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <div className="flex-grow">
        <HeroSection />
        <ValuePropSection />
        <InteractiveShowcase />
        <section className="py-20 text-center border-t border-white/10">
          <div className="container mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">Start Your Journey Today</h3>
            <p className="text-slate-400 mb-8">Join thousands of creators and professionals on ThePacks.</p>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  );
}
