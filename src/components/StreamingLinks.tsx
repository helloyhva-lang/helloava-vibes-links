import { Card } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

const StreamingLinks = () => {
  const platforms = [
    { name: "Spotify", url: "#", color: "bg-green-500" },
    { name: "Apple Music", url: "#", color: "bg-red-500" },
    { name: "YouTube Music", url: "#", color: "bg-red-600" },
    { name: "SoundCloud", url: "#", color: "bg-orange-500" },
    { name: "Deezer", url: "#", color: "bg-purple-500" },
    { name: "Amazon Music", url: "#", color: "bg-blue-500" },
    { name: "Tidal", url: "#", color: "bg-black" },
    { name: "Bandcamp", url: "#", color: "bg-cyan-500" },
    { name: "iTunes", url: "#", color: "bg-gray-600" },
    { name: "Google Play", url: "#", color: "bg-blue-600" },
    { name: "Pandora", url: "#", color: "bg-indigo-500" },
    { name: "iHeartRadio", url: "#", color: "bg-pink-500" },
    { name: "Napster", url: "#", color: "bg-orange-600" },
    { name: "Qobuz", url: "#", color: "bg-blue-700" },
    { name: "Audiomack", url: "#", color: "bg-yellow-500" },
    { name: "Joox", url: "#", color: "bg-green-600" },
    { name: "Langit Musik", url: "#", color: "bg-purple-600" },
    { name: "Resso", url: "#", color: "bg-red-400" },
    { name: "KKBox", url: "#", color: "bg-blue-400" },
    { name: "Anghami", url: "#", color: "bg-pink-600" },
    { name: "Boomplay", url: "#", color: "bg-green-400" },
    { name: "Gaana", url: "#", color: "bg-orange-400" },
    { name: "JioSaavn", url: "#", color: "bg-green-700" },
    { name: "Wynk Music", url: "#", color: "bg-blue-300" },
    { name: "Yandex Music", url: "#", color: "bg-yellow-400" },
    { name: "VK Music", url: "#", color: "bg-blue-800" },
    { name: "NetEase Music", url: "#", color: "bg-red-700" },
    { name: "QQ Music", url: "#", color: "bg-green-300" },
    { name: "Melon", url: "#", color: "bg-lime-500" },
    { name: "FLO", url: "#", color: "bg-purple-400" },
    { name: "AWA", url: "#", color: "bg-pink-400" },
    { name: "Line Music", url: "#", color: "bg-green-500" },
    { name: "Mora", url: "#", color: "bg-blue-500" }
  ];

  return (
    <section className="py-20 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Streaming Platforms
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Dengarkan musik HelloAva di 33 platform streaming favorit kamu
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {platforms.map((platform, index) => (
            <Card 
              key={index} 
              className="p-4 bg-gradient-card border-0 shadow-card hover:shadow-glow transition-all duration-300 hover:scale-110 cursor-pointer group"
            >
              <a 
                href={platform.url} 
                className="flex flex-col items-center gap-3 text-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className={`w-12 h-12 ${platform.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
                <span className="font-medium text-sm group-hover:text-primary transition-colors">
                  {platform.name}
                </span>
              </a>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm">
            Platform tidak ada? Hubungi Ava untuk menambahkan platform streaming lainnya.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StreamingLinks;