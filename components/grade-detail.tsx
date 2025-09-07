"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ChevronDown, ChevronLeft, Clock, BookOpen, Target, Users, CheckCircle, Home } from "lucide-react"
import { curriculumData } from "./curriculum-data"

interface GradeDetailProps {
  grade: string
  onBack: () => void
}

export function GradeDetail({ grade, onBack }: GradeDetailProps) {
  const [selectedUnit, setSelectedUnit] = useState<number>(0)
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(new Set())

  const gradeData = curriculumData[grade as keyof typeof curriculumData]

  if (!gradeData) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground">Müfredat verisi bulunamadı.</p>
      </div>
    )
  }

  const toggleWeek = (weekIndex: number) => {
    const newExpanded = new Set(expandedWeeks)
    if (newExpanded.has(weekIndex)) {
      newExpanded.delete(weekIndex)
    } else {
      newExpanded.add(weekIndex)
    }
    setExpandedWeeks(newExpanded)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <Button variant="outline" onClick={onBack} className="flex items-center gap-2 bg-transparent">
          <ChevronLeft className="h-4 w-4" />
          Geri Dön
        </Button>
        <div>
          <h1 className="font-montserrat font-black text-xl sm:text-2xl md:text-3xl">{gradeData.title}</h1>
          <p className="text-sm sm:text-base text-muted-foreground">{gradeData.description}</p>
        </div>
      </div>

      {/* Grade Overview */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2 sm:gap-4">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {gradeData.totalWeeks} Hafta
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <BookOpen className="h-3 w-3" />
              {gradeData.units.length} Ünite
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Unit Tabs */}
      <Tabs value={selectedUnit.toString()} onValueChange={(value) => setSelectedUnit(Number.parseInt(value))}>
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 h-auto p-1">
          {gradeData.units.map((unit, index) => (
            <TabsTrigger key={index} value={index.toString()} className="text-xs md:text-sm px-2 py-1.5">
              Ünite {index + 1}
            </TabsTrigger>
          ))}
        </TabsList>

        {gradeData.units.map((unit, unitIndex) => (
          <TabsContent key={unitIndex} value={unitIndex.toString()} className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="font-montserrat text-lg sm:text-xl">{unit.title}</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Bu ünite {unit.weeks} hafta sürmektedir ve {unit.weeklyPlans?.length || 0} haftalık ders planı içerir.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Weekly Plans */}
            {unit.weeklyPlans && (
              <div className="space-y-4">
                {unit.weeklyPlans.map((week, weekIndex) => (
                  <Card key={weekIndex}>
                    <Collapsible open={expandedWeeks.has(weekIndex)} onOpenChange={() => toggleWeek(weekIndex)}>
                      <CollapsibleTrigger asChild>
                        <CardHeader className="cursor-pointer hover:bg-muted/50 transition-colors">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div className="flex items-center gap-2 sm:gap-3">
                              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                                <span className="text-xs sm:text-sm font-bold text-primary">{week.week}</span>
                              </div>
                              <div>
                                <CardTitle className="text-base sm:text-lg font-montserrat">
                                  Hafta {week.week}: {week.title}
                                </CardTitle>
                                <CardDescription className="flex items-center gap-2 mt-1">
                                  <Clock className="h-3 w-3" />
                                  {week.duration}
                                </CardDescription>
                              </div>
                            </div>
                            <ChevronDown
                              className={`h-4 w-4 transition-transform ${
                                expandedWeeks.has(weekIndex) ? "rotate-180" : ""
                              }`}
                            />
                          </div>
                        </CardHeader>
                      </CollapsibleTrigger>

                      <CollapsibleContent>
                        <CardContent className="pt-0 space-y-6">
                          {/* Learning Objectives */}
                          {week.objectives && week.objectives.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-sm sm:text-base flex items-center gap-2 mb-3">
                                <Target className="h-4 w-4 text-primary" />
                                Öğrenme Hedefleri
                              </h4>
                              <ul className="space-y-2">
                                {week.objectives.map((objective, index) => (
                                  <li key={index} className="flex items-start gap-2 text-xs sm:text-sm">
                                    <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                    {objective}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Activities */}
                          {week.activities && week.activities.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-sm sm:text-base flex items-center gap-2 mb-3">
                                <Users className="h-4 w-4 text-primary" />
                                Aktiviteler
                              </h4>
                              <div className="space-y-2">
                                {week.activities.map((activity, index) => (
                                  <div key={index} className="p-3 bg-muted/30 rounded-lg">
                                    <p className="text-xs sm:text-sm font-medium">{activity}</p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Materials */}
                          {week.materials && week.materials.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-sm sm:text-base flex items-center gap-2 mb-3">
                                <BookOpen className="h-4 w-4 text-primary" />
                                Materyaller
                              </h4>
                              <div className="grid sm:grid-cols-2 gap-2">
                                {week.materials.map((material, index) => (
                                  <div key={index} className="flex items-center gap-2 p-2 bg-blue-50 rounded text-sm">
                                    <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0" />
                                    {material}
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Evaluation */}
                          {week.evaluation && week.evaluation.length > 0 && (
                            <div>
                              <h4 className="font-semibold text-sm sm:text-base flex items-center gap-2 mb-3">
                                <CheckCircle className="h-4 w-4 text-primary" />
                                Değerlendirme
                              </h4>
                              <ul className="space-y-1">
                                {week.evaluation.map((item, index) => (
                                  <li key={index} className="text-sm text-muted-foreground">
                                    • {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Homework */}
                          {week.homework && (
                            <div>
                              <h4 className="font-semibold text-sm sm:text-base flex items-center gap-2 mb-3">
                                <Home className="h-4 w-4 text-primary" />
                                Ev Ödevi
                              </h4>
                              <p className="text-sm text-muted-foreground bg-orange-50 p-3 rounded-lg">
                                {week.homework}
                              </p>
                            </div>
                          )}
                        </CardContent>
                      </CollapsibleContent>
                    </Collapsible>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
