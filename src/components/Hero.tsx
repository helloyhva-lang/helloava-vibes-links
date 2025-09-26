import heroBg from "@/assets/hero-bg.jpg";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{
      backgroundImage: `url(${heroBg})`
    }} />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background/80" />
      
      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-hero bg-clip-text animate-in slide-in-from-bottom-8 duration-1000 text-fuchsia-400">
          HelloAva
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 animate-in slide-in-from-bottom-8 duration-1000 delay-200 text-fuchsia-100">Penyanyi · Lagu · Lagu-lagu ini dibuat untuk ku dengarkan sendiri sebagai pengingat harian, kalau kamu merasa nyambung, silakan masukkan  ke playlist kamu
Lagu-lagu ini dibuat untuk ku dengarkan sendiri sebagai pengingat harian, kalau kamu merasa nyambung, silakan masukkan  ke playlist kamu</p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in slide-in-from-bottom-8 duration-1000 delay-500">
          <button className="px-8 py-4 bg-gradient-hero text-primary-foreground rounded-lg font-semibold hover:shadow-glow transition-all duration-300 hover:scale-105">
            Dengarkan Musik
          </button>
          
          <button className="px-8 py-4 border border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105">
            Tentang Ava
          </button>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-primary rounded-full animate-pulse" />
      <div className="absolute bottom-32 right-12 w-6 h-6 bg-accent rounded-full animate-pulse delay-1000" />
      <div className="absolute top-1/3 right-8 w-3 h-3 bg-primary rounded-full animate-pulse delay-500" />
    </section>;
};
export default Hero;