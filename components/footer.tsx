import { Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer id="iletisim" className="bg-muted/50 py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">AIB</span>
              </div>
              <div>
                <h3 className="font-montserrat font-bold text-base sm:text-lg">Kariyer Koleji</h3>
                <p className="text-[10px] sm:text-xs text-muted-foreground">AIB Program</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground mb-4">
              Çocuklarınızın geleceğe hazırlanması için tasarlanan kapsamlı Yapay Zeka ve IB müfredatı.
            </p>
          </div>

          <div>
            <h4 className="font-montserrat font-bold text-base sm:text-lg mb-4">İletişim Bilgileri</h4>
            <div className="space-y-3">
              <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm">
                <Mail className="h-4 w-4 text-primary flex-shrink-0 mt-0.5 sm:mt-0" />
                <span>ayansebnem@gmail.com</span>
              </div>
              <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm">
                <Phone className="h-4 w-4 text-primary flex-shrink-0 mt-0.5 sm:mt-0" />
                <span>(0312) 552 12 06</span>
              </div>
              <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm">
                <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5 sm:mt-0" />
                <span className="break-words">Yeni Batı, Erciyes Cd. No:35/A, 06370 Yenimahalle/Ankara</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center">
          <p className="text-xs sm:text-sm text-muted-foreground text-center">© 2025 Ankara Kariyer Koleji. Tüm hakları saklıdır.</p>
        </div>
      </div>
    </footer>
  )
}
