"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChevronRight, Clock, BookOpen } from "lucide-react"
import { GradeDetail } from "./grade-detail"
import { curriculumData } from "./curriculum-data"

export function CurriculumOverview() {
  const [selectedGrade, setSelectedGrade] = useState("1")
  const [selectedUnit, setSelectedUnit] = useState<number | null>(null)
  const [showDetailedView, setShowDetailedView] = useState(false)

  const currentGrade = curriculumData[selectedGrade as keyof typeof curriculumData]

  const handleDetailedView = () => {
    setShowDetailedView(true)
  }

  if (showDetailedView) {
    return (
      <section id="mufredat" className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <GradeDetail grade={selectedGrade} onBack={() => setShowDetailedView(false)} />
        </div>
      </section>
    )
  }

  return (
    <section id="mufredat" className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-montserrat font-black text-2xl sm:text-3xl md:text-4xl mb-4">Haftalık Müfredat</h2>
          <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0">
            Sınıf seviyesine göre detaylı ders planları ve haftalık etkinlikler
          </p>
        </div>

        <Tabs value={selectedGrade} onValueChange={setSelectedGrade} className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 mb-8">
            <TabsTrigger value="1" className="text-xs sm:text-sm font-medium">
              1. Sınıf
            </TabsTrigger>
            <TabsTrigger value="2" className="text-xs sm:text-sm font-medium">
              2. Sınıf
            </TabsTrigger>
            <TabsTrigger value="3" className="text-xs sm:text-sm font-medium">
              3. Sınıf
            </TabsTrigger>
            <TabsTrigger value="4" className="text-xs sm:text-sm font-medium">
              4. Sınıf
            </TabsTrigger>
          </TabsList>

          <TabsContent value={selectedGrade} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-montserrat text-xl sm:text-2xl">{currentGrade.title}</CardTitle>
                <CardDescription className="text-sm sm:text-base">{currentGrade.description}</CardDescription>
                <div className="flex items-center gap-4 pt-2">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {currentGrade.totalWeeks} Hafta
                  </Badge>
                  <Badge variant="outline" className="flex items-center gap-1">
                    <BookOpen className="h-3 w-3" />
                    {currentGrade.units.length} Ünite
                  </Badge>
                </div>
              </CardHeader>
            </Card>

            <div className="grid gap-4">
              {currentGrade.units.map((unit, index) => (
                <Card key={index} className="transition-all hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <CardTitle className="font-montserrat text-base sm:text-lg mb-2">
                          Ünite {index + 1}: {unit.title}
                        </CardTitle>
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="outline" className="text-xs">
                            {unit.weeks} Hafta
                          </Badge>
                          <Badge variant="secondary" className="text-xs">
                            {unit.topics.length} Konu
                          </Badge>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedUnit(selectedUnit === index ? null : index)}
                      >
                        <ChevronRight
                          className={`h-4 w-4 transition-transform ${selectedUnit === index ? "rotate-90" : ""}`}
                        />
                      </Button>
                    </div>
                  </CardHeader>

                  {selectedUnit === index && (
                    <CardContent className="pt-0">
                      <div className="grid sm:grid-cols-2 gap-3">
                        {unit.topics.map((topic, topicIndex) => (
                          <div key={topicIndex} className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                            <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                              <span className="text-xs font-medium text-primary">{topicIndex + 1}</span>
                            </div>
                            <span className="text-sm font-medium">{topic}</span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t">
                        <Button className="w-full sm:w-auto" onClick={handleDetailedView}>
                          Detaylı Haftalık Planı Görüntüle
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </div>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
