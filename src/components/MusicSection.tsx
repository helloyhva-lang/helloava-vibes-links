import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music, Play, Headphones } from "lucide-react";
const MusicSection = () => {
  const albums = [
    {
      title: "Journey of the Lamb",
      year: "2025",
      songs: ["Paradoks Semesta", "Apa Kabar Semesta", "Jelajahi Semesta", "Kasihi Musuhmu", "Mengampuni"]
    },
    {
      title: "Hyva",
      year: "2025", 
      songs: ["Homeward", "My Medicine", "Sovereign", "Up", "Scars to Light", "Origin"]
    }
  ];
  const singles = ["Wahai Yang Berbeban Berat", "Hati Yang Gembira", "Jika Suatu Saat Itu Kan Tiba", "Mash Ku Peluk Dunia", "Pewaris TahtaNya"];
  return <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Musik Ava
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">lagu yang akan menjadi pengingat harianmu. Kalau ada yang relate, dengerin aja.</p>
        </div>

        <div className="space-y-12">
          {/* Albums */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 mb-8">
              <Music className="w-6 h-6 text-primary" />
              <h3 className="text-2xl font-bold">Album</h3>
            </div>
            
            {albums.map((album, albumIndex) => (
              <Card key={albumIndex} className="p-6 bg-gradient-card border-0 shadow-card hover:shadow-glow transition-all duration-500 hover:scale-105">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-hero rounded-lg flex items-center justify-center">
                    <Music className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{album.title}</h4>
                    <p className="text-muted-foreground">{album.year} • {album.songs.length} Lagu</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {album.songs.map((song, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors group cursor-pointer">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 text-sm text-muted-foreground">{index + 1}</span>
                        <span className="font-medium">{song}</span>
                      </div>
                      <Play className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          {/* Singles */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <Badge variant="secondary" className="text-sm">Singles</Badge>
              <h3 className="text-2xl font-bold">Lagu Tunggal</h3>
            </div>
            
            <div className="space-y-4">
              {singles.map((single, index) => (
                <Card key={index} className="p-4 bg-gradient-card border-0 shadow-card hover:shadow-glow transition-all duration-300 hover:scale-105 cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-accent rounded-lg flex items-center justify-center">
                        <Music className="w-6 h-6 text-accent-foreground" />
                      </div>
                      <div>
                        <h5 className="font-semibold">{single}</h5>
                        <p className="text-sm text-muted-foreground">Single • 2025</p>
                      </div>
                    </div>
                    <Play className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Call to Action */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-hero/10 rounded-full border border-primary/20">
              <Headphones className="w-5 h-5 text-primary" />
              <span className="text-foreground font-medium">dan lagu lainnya cari di music streaming favorite mu</span>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default MusicSection;