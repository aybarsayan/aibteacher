import { Button } from "@/components/ui/button"
import { Search, Menu } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <a href="#" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">AIB</span>
              </div>
              <div>
                <h1 className="font-montserrat font-bold text-sm sm:text-lg text-foreground">Kariyer Koleji</h1>
                <p className="text-[10px] sm:text-xs text-muted-foreground">AIB Program</p>
              </div>
            </a>
          </div>
        </div>

        <nav className="hidden md:flex items-center space-x-6">
          <a href="#mufredat" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Müfredat
          </a>
          <a href="#ogretmen" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Öğretmen
          </a>
          <a href="#iletisim" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            İletişim
          </a>
        </nav>

        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="hidden md:flex">
            <Search className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  )
}
