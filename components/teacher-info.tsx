import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mail, Calendar, Award, BookOpen, Users } from "lucide-react"
import Image from "next/image"

export function TeacherInfo() {
  return (
    <section id="ogretmen" className="py-16 px-4">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl md:text-4xl mb-4">Öğretmen Bilgileri</h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
            AIB programının deneyimli eğitmeni ile tanışın
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3 bg-gradient-to-br from-primary/10 to-secondary/10 p-4 sm:p-6 flex flex-col items-center justify-center">
                <div className="text-center">
                  <div className="w-40 h-52 sm:w-48 sm:h-64 rounded-2xl overflow-hidden mx-auto mb-4 sm:mb-6 border-4 border-primary/20 shadow-lg">
                    <Image
                      src="/profil.jpg"
                      alt="Şebnem Ayan - AIB Program Öğretmeni"
                      width={192}
                      height={256}
                      className="w-full h-full object-cover object-center"
                      priority
                      unoptimized
                    />
                  </div>
                  <h3 className="font-montserrat font-bold text-lg sm:text-xl mb-2">Şebnem Ayan</h3>
                  <p className="text-muted-foreground text-base sm:text-lg">AIB Program Öğretmeni</p>
                </div>
              </div>

              <div className="md:w-2/3 p-4 sm:p-6 md:p-8">
                <CardHeader className="px-0 pt-0">
                  <CardTitle className="font-montserrat text-xl sm:text-2xl mb-4">Deneyim ve Uzmanlık</CardTitle>
                  <CardDescription className="text-sm sm:text-base leading-relaxed">
                    Yapay Zeka ve Uluslararası Bakalorya programlarında uzmanlaşmış, önceden İngilizce öğretmenliği
                    yapmış, çocukların teknoloji ile olan ilişkilerini güçlendiren yenilikçi öğretim metodları
                    geliştiren deneyimli bir eğitimci.
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-0 space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <Award className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-sm">IB Sertifikası</p>
                        <p className="text-xs text-muted-foreground">Uluslararası Bakalorya</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <BookOpen className="h-5 w-5 text-secondary" />
                      <div>
                        <p className="font-medium text-sm">AI Eğitimi</p>
                        <p className="text-xs text-muted-foreground">Yapay Zeka Pedagojisi</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <Users className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-sm">8+ Yıl Deneyim</p>
                        <p className="text-xs text-muted-foreground">İlkokul Eğitimi</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <BookOpen className="h-5 w-5 text-secondary" />
                      <div>
                        <p className="font-medium text-sm">İngilizce Öğretmenliği</p>
                        <p className="text-xs text-muted-foreground">Dil Eğitimi Deneyimi</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                      <Calendar className="h-5 w-5 text-secondary" />
                      <div>
                        <p className="font-medium text-sm">Sürekli Gelişim</p>
                        <p className="text-xs text-muted-foreground">Teknoloji Eğitimleri</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-montserrat font-bold text-base sm:text-lg">Uzmanlık Alanları</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">Yapay Zeka Eğitimi</Badge>
                      <Badge variant="outline">IB Metodolojisi</Badge>
                      <Badge variant="secondary">İngilizce Öğretmenliği</Badge>
                      <Badge variant="outline">Oyun Tabanlı Öğrenme</Badge>
                      <Badge variant="secondary">Proje Tabanlı Öğretim</Badge>
                      <Badge variant="outline">Dijital Okuryazarlık</Badge>
                      <Badge variant="secondary">Yaratıcı Düşünce</Badge>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <Button className="flex items-center gap-2" asChild>
                      <a href="mailto:ayansebnem@gmail.com">
                        <Mail className="h-4 w-4" />
                        E-posta Gönder
                      </a>
                    </Button>
                    <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                      <Calendar className="h-4 w-4" />
                      Randevu Al
                    </Button>
                  </div>
                </CardContent>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
