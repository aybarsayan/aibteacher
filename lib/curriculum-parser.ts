// Utility functions to parse curriculum markdown files
export interface WeeklyPlan {
  week: number
  title: string
  objectives: string[]
  activities: string[]
  materials: string[]
  duration: string
  evaluation: string[]
  homework?: string
}

export interface Unit {
  title: string
  weeks: number
  weeklyPlans: WeeklyPlan[]
}

export interface GradeData {
  title: string
  description: string
  totalWeeks: number
  approach?: string
  principles?: string[]
  units: Unit[]
  evaluationCriteria?: {
    continuous: Record<string, string>
    projects: string[]
    yearEndGoals: string[]
  }
}

// Parse curriculum data from markdown content
export function parseCurriculumData(content: string, grade: string): GradeData {
  const lines = content.split("\n")

  // Extract basic info
  const titleMatch = lines.find((line) => line.startsWith("# "))
  const title = titleMatch ? titleMatch.replace("# ", "") : `${grade}. Sınıf Yapay Zeka Dersi`

  // Find description from the first paragraph after title
  let description = "Yapay zeka ve teknoloji eğitimi"
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith("**Hedef Yaş Grubu:**")) {
      // Look for description in nearby lines
      for (let j = i - 5; j < i + 5; j++) {
        if (lines[j] && lines[j].length > 50 && !lines[j].startsWith("**") && !lines[j].startsWith("#")) {
          description = lines[j]
          break
        }
      }
      break
    }
  }

  // Extract total weeks
  const weeksMatch = lines.find((line) => line.includes("34 hafta"))
  const totalWeeks = 34

  // Parse units and weekly plans
  const units: Unit[] = []
  let currentUnit: Unit | null = null
  let currentWeek: WeeklyPlan | null = null

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim()

    // Unit detection
    if (line.startsWith("### ÜNİTE") && line.includes(":")) {
      if (currentUnit && currentWeek) {
        currentUnit.weeklyPlans.push(currentWeek)
        currentWeek = null
      }
      if (currentUnit) {
        units.push(currentUnit)
      }

      const unitTitle = line.split(":")[1]?.trim() || "Bilinmeyen Ünite"
      const weeksMatch = line.match(/$$(\d+) Hafta$$/)
      const weeks = weeksMatch ? Number.parseInt(weeksMatch[1]) : 4

      currentUnit = {
        title: unitTitle,
        weeks,
        weeklyPlans: [],
      }
    }

    // Week detection
    if (line.startsWith("#### HAFTA") && line.includes(":")) {
      if (currentWeek && currentUnit) {
        currentUnit.weeklyPlans.push(currentWeek)
      }

      const weekMatch = line.match(/HAFTA (\d+):/)
      const weekNumber = weekMatch ? Number.parseInt(weekMatch[1]) : 1
      const weekTitle = line.split(":")[1]?.trim() || "Bilinmeyen Hafta"

      currentWeek = {
        week: weekNumber,
        title: weekTitle,
        objectives: [],
        activities: [],
        materials: [],
        duration: "40 dakika",
        evaluation: [],
      }
    }

    // Parse week content
    if (currentWeek) {
      if (line.startsWith("**Öğrenme Hedefleri:**")) {
        // Parse objectives
        for (let j = i + 1; j < lines.length; j++) {
          const objLine = lines[j].trim()
          if (objLine.startsWith("- ")) {
            currentWeek.objectives.push(objLine.substring(2))
          } else if (objLine.startsWith("**") || objLine === "") {
            break
          }
        }
      }

      if (line.startsWith("**Aktiviteler")) {
        // Parse activities
        for (let j = i + 1; j < lines.length; j++) {
          const actLine = lines[j].trim()
          if (actLine.match(/^\d+\./)) {
            currentWeek.activities.push(actLine)
          } else if (actLine.startsWith("**") || actLine === "") {
            break
          }
        }
      }

      if (line.startsWith("**Materyaller:**")) {
        // Parse materials
        for (let j = i + 1; j < lines.length; j++) {
          const matLine = lines[j].trim()
          if (matLine.startsWith("- ")) {
            currentWeek.materials.push(matLine.substring(2))
          } else if (matLine.startsWith("**") || matLine === "") {
            break
          }
        }
      }

      if (line.startsWith("**Değerlendirme:**")) {
        // Parse evaluation
        for (let j = i + 1; j < lines.length; j++) {
          const evalLine = lines[j].trim()
          if (evalLine.startsWith("- ")) {
            currentWeek.evaluation.push(evalLine.substring(2))
          } else if (evalLine.startsWith("**") || evalLine === "") {
            break
          }
        }
      }

      if (line.startsWith("**Ev Ödevi:**")) {
        const homeworkLine = lines[i + 1]?.trim()
        if (homeworkLine) {
          currentWeek.homework = homeworkLine
        }
      }
    }
  }

  // Add final week and unit
  if (currentWeek && currentUnit) {
    currentUnit.weeklyPlans.push(currentWeek)
  }
  if (currentUnit) {
    units.push(currentUnit)
  }

  return {
    title,
    description,
    totalWeeks,
    units,
  }
}
