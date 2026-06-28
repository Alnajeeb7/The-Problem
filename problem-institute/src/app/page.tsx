import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import StatsBar from "@/components/sections/StatsBar";
import LogoStrip from "@/components/sections/LogoStrip";
import About from "@/components/sections/About";
import Framework from "@/components/sections/Framework";
import FeaturedProblems from "@/components/sections/FeaturedProblems";
import AIProcess from "@/components/sections/AIProcess";
import ResearchDashboard from "@/components/sections/ResearchDashboard";
import Experts from "@/components/sections/Experts";
import Timeline from "@/components/sections/Timeline";
import CallToAction from "@/components/sections/CallToAction";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsBar />
      <LogoStrip />
      <About />
      <Framework />
      <FeaturedProblems />
      <AIProcess />
      <ResearchDashboard />
      <Experts />
      <Timeline />
      <CallToAction />
      <Footer />
    </main>
  );
}
