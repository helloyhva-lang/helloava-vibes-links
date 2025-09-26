import Hero from "@/components/Hero";
import MusicSection from "@/components/MusicSection";
import StreamingLinks from "@/components/StreamingLinks";
import About from "@/components/About";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <About />
      <MusicSection />
      <StreamingLinks />
    </div>
  );
};

export default Index;
