import { Card } from "@/components/ui/card";
import { Heart, Music, Sparkles } from "lucide-react";
const About = () => {
  return <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
            Tentang HelloAva
          </h2>
        </div>

        <Card className="p-8 md:p-12 bg-gradient-card border-0 shadow-card">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                <Music className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-bold text-lg mb-2">Lagu</h3>
              <p className="text-muted-foreground text-sm">Album + Single</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="font-bold text-lg mb-2">Pengingat Harian</h3>
              <p className="text-muted-foreground text-sm">Musik untuk setiap momen</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="font-bold text-lg mb-2">Relatable</h3>
              <p className="text-muted-foreground text-sm">Kalau relate, dengerin aja</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none text-center">
            <p className="text-lg leading-relaxed text-foreground mb-4">HelloAva memiliki lagu sebagai pengingat harian, terdapat album dan single yang siap menemani hari-harimu. Lagu-lagu ini dibuat untuk ku dengarkan sehari-hari, dari firman Tuhan, pengingat harian, cerita dan penyemangat. Lagu-lagu HelloAva dibuat dengan bantuan AI.</p>
            
            <p className="text-sm text-muted-foreground mb-6">HelloAva has songs as daily reminders, with albums and singles ready to accompany your days. These songs are made for me to listen to daily, from God's word, daily reminders, stories and encouragement. HelloAva's songs are created with the help of AI.</p>
            
            <p className="text-muted-foreground">
              Setiap lagu diciptakan dengan harapan bisa menjadi pengingat untuk momen-momen spesial dalam hidup. 
              Jika ada yang relate dengan cerita dalam musiknya, 
              <span className="text-primary font-semibold"> dengerin aja</span>.
            </p>
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 rounded-full">
              <Heart className="w-5 h-5 text-primary" />
              <span className="text-primary font-medium">Musik untuk jiwa yang relate</span>
            </div>
          </div>
        </Card>
      </div>
    </section>;
};
export default About;