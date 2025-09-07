import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Brain, Users, BookOpen, Target } from "lucide-react"

export function HeroSection() {
  return (
    <section className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-montserrat font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-balance mb-6">
            <span className="text-primary">Yapay Zeka</span> ve <span className="text-secondary">IB Programı</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground text-balance max-w-3xl mx-auto mb-8 px-4 sm:px-0">
            Çocuklarınızın geleceğe hazırlanması için tasarlanan kapsamlı AI müfredatımızı keşfedin. 1-4. sınıf öğrencileri için haftalık ders planları ve etkinlikler.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base sm:text-lg px-6 sm:px-8 w-full sm:w-auto" asChild>
              <a href="#mufredat">
                Müfredatı İncele
              </a>
            </Button>
            <Button variant="outline" size="lg" className="text-base sm:text-lg px-6 sm:px-8 bg-transparent w-full sm:w-auto" asChild>
              <a href="mailto:ayansebnem@gmail.com">
                Öğretmenle İletişim
              </a>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Brain className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-montserrat font-bold text-lg mb-2">AI Temelli Öğrenme</h3>
            <p className="text-sm text-muted-foreground">
              Yapay zeka kavramlarını yaş grubuna uygun aktivitelerle öğrenme
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-montserrat font-bold text-lg mb-2">İş Birlikçi Projeler</h3>
            <p className="text-sm text-muted-foreground">Grup çalışmaları ve takım projeleri ile sosyal öğrenme</p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-montserrat font-bold text-lg mb-2">IB Metodolojisi</h3>
            <p className="text-sm text-muted-foreground">
              Uluslararası Bakalorya programı ilkeleriyle entegre müfredat
            </p>
          </Card>

          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-montserrat font-bold text-lg mb-2">Hedef Odaklı</h3>
            <p className="text-sm text-muted-foreground">Her hafta net öğrenme hedefleri ve ölçülebilir sonuçlar</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
