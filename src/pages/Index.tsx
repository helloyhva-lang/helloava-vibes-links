import Hero from "@/components/Hero";
import MusicSection from "@/components/MusicSection";
import StreamingLinks from "@/components/StreamingLinks";
import About from "@/components/About";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <About />
      <MusicSection />
      <StreamingLinks />
      <Contact />
    </div>
  );
};

export default Index;
