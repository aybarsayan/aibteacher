const fs = require('fs');
const path = require('path');

// Markdown dosyalarını okuma ve parse etme fonksiyonu
function parseCurriculumMarkdown(content, grade) {
  const lines = content.split('\n');
  
  // Temel bilgileri çıkarma
  const titleMatch = lines.find(line => line.startsWith('# '));
  const title = titleMatch ? titleMatch.replace('# ', '') : `${grade}. Sınıf Yapay Zeka Dersi`;
  
  // Açıklama bulma
  let description = 'Yapay zeka ve teknoloji eğitimi';
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('Hedef Yaş Grubu:') || lines[i].includes('yaş')) {
      // Yakındaki açıklayıcı satırları ara
      for (let j = Math.max(0, i - 10); j < Math.min(lines.length, i + 10); j++) {
        const line = lines[j].trim();
        if (line.length > 30 && !line.startsWith('**') && !line.startsWith('#') && !line.includes(':')) {
          description = line;
          break;
        }
      }
      break;
    }
  }
  
  const totalWeeks = 34;
  const units = [];
  let currentUnit = null;
  let currentWeek = null;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    // Ünite tespiti
    if (line.startsWith('### ÜNİTE') || (line.startsWith('### ') && line.includes('('))) {
      // Önceki hafta ve üniteyi kaydet
      if (currentWeek && currentUnit) {
        currentUnit.weeklyPlans.push(currentWeek);
        currentWeek = null;
      }
      if (currentUnit) {
        units.push(currentUnit);
      }
      
      // Yeni ünite başlat
      const unitMatch = line.match(/### (?:ÜNİTE \d+: )?(.*?)(?:\s*\((\d+)\s*Hafta\))?$/);
      if (unitMatch) {
        const unitTitle = unitMatch[1].trim();
        const weeks = unitMatch[2] ? parseInt(unitMatch[2]) : 4;
        
        currentUnit = {
          title: unitTitle,
          weeks,
          topics: [],
          weeklyPlans: []
        };
      }
    }
    
    // Hafta tespiti
    if (line.startsWith('#### HAFTA') && line.includes(':')) {
      // Önceki haftayı kaydet
      if (currentWeek && currentUnit) {
        currentUnit.weeklyPlans.push(currentWeek);
      }
      
      const weekMatch = line.match(/#### HAFTA (\d+): (.+)/);
      if (weekMatch) {
        const weekNumber = parseInt(weekMatch[1]);
        const weekTitle = weekMatch[2].trim();
        
        currentWeek = {
          week: weekNumber,
          title: weekTitle,
          objectives: [],
          activities: [],
          materials: [],
          duration: '40 dakika',
          evaluation: [],
          homework: ''
        };
      }
    }
    
    // Hafta içeriğini parse etme
    if (currentWeek) {
      if (line.startsWith('**Öğrenme Hedefleri:**')) {
        // Hedefleri oku
        for (let j = i + 1; j < lines.length; j++) {
          const objLine = lines[j].trim();
          if (objLine.startsWith('- ')) {
            // Clean markdown formatting
            const cleanedObjective = objLine.substring(2)
              .replace(/\*\*(.*?)\*\*/g, '$1')
              .replace(/\*(.*?)\*/g, '$1')
              .replace(/`(.*?)`/g, '$1');
            currentWeek.objectives.push(cleanedObjective);
          } else if (objLine.startsWith('**') || objLine === '') {
            break;
          }
        }
      }
      
      if (line.startsWith('**Aktiviteler')) {
        // Aktiviteleri oku
        for (let j = i + 1; j < lines.length; j++) {
          const actLine = lines[j].trim();
          if (actLine.match(/^\d+\./) || actLine.startsWith('   - ')) {
            // Clean markdown formatting
            const cleanedActivity = actLine
              .replace(/\*\*(.*?)\*\*/g, '$1') // Remove **bold**
              .replace(/\*(.*?)\*/g, '$1') // Remove *italic*
              .replace(/`(.*?)`/g, '$1'); // Remove `code`
            currentWeek.activities.push(cleanedActivity);
          } else if (actLine.startsWith('**') || (actLine === '' && lines[j + 1]?.trim().startsWith('**'))) {
            break;
          }
        }
      }
      
      if (line.startsWith('**Materyaller:**')) {
        // Materyalleri oku
        for (let j = i + 1; j < lines.length; j++) {
          const matLine = lines[j].trim();
          if (matLine.startsWith('- ')) {
            // Clean markdown formatting
            const cleanedMaterial = matLine.substring(2)
              .replace(/\*\*(.*?)\*\*/g, '$1')
              .replace(/\*(.*?)\*/g, '$1')
              .replace(/`(.*?)`/g, '$1');
            currentWeek.materials.push(cleanedMaterial);
          } else if (matLine.startsWith('**') || matLine === '') {
            break;
          }
        }
      }
      
      if (line.startsWith('**Değerlendirme:**')) {
        // Değerlendirmeleri oku
        for (let j = i + 1; j < lines.length; j++) {
          const evalLine = lines[j].trim();
          if (evalLine.startsWith('- ')) {
            // Clean markdown formatting
            const cleanedEvaluation = evalLine.substring(2)
              .replace(/\*\*(.*?)\*\*/g, '$1')
              .replace(/\*(.*?)\*/g, '$1')
              .replace(/`(.*?)`/g, '$1');
            currentWeek.evaluation.push(cleanedEvaluation);
          } else if (evalLine.startsWith('**') || evalLine === '') {
            break;
          }
        }
      }
      
      if (line.startsWith('**Ev Ödevi:**')) {
        const homeworkLine = lines[i + 1]?.trim();
        if (homeworkLine && !homeworkLine.startsWith('**')) {
          // Clean markdown formatting
          const cleanedHomework = homeworkLine
            .replace(/\*\*(.*?)\*\*/g, '$1')
            .replace(/\*(.*?)\*/g, '$1')
            .replace(/`(.*?)`/g, '$1');
          currentWeek.homework = cleanedHomework;
        }
      }
    }
  }
  
  // Son hafta ve üniteyi kaydet
  if (currentWeek && currentUnit) {
    currentUnit.weeklyPlans.push(currentWeek);
  }
  if (currentUnit) {
    units.push(currentUnit);
  }
  
  // Ünitelerin topics listelerini doldur
  units.forEach(unit => {
    if (unit.weeklyPlans && unit.weeklyPlans.length > 0) {
      unit.topics = unit.weeklyPlans.map(week => week.title);
    }
  });
  
  return {
    title,
    description,
    totalWeeks,
    units
  };
}

// Ana işlev
function updateCurriculumData() {
  const dataDir = path.join(__dirname, '..', 'data');
  const outputPath = path.join(__dirname, '..', 'components', 'curriculum-data.ts');
  
  const curriculumData = {};
  
  // Her sınıf için markdown dosyasını oku ve parse et
  for (let grade = 1; grade <= 4; grade++) {
    const filePath = path.join(dataDir, `${grade}-sinif-mufredat.md`);
    
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, 'utf-8');
      curriculumData[grade.toString()] = parseCurriculumMarkdown(content, grade);
      console.log(`${grade}. sınıf müfredatı işlendi: ${curriculumData[grade].units.length} ünite, ${curriculumData[grade].units.reduce((total, unit) => total + (unit.weeklyPlans?.length || 0), 0)} hafta`);
    }
  }
  
  // TypeScript dosyasını oluştur
  const tsContent = `// Tüm müfredat verileri markdown dosyalarından otomatik olarak generate edilmiştir
export const curriculumData = ${JSON.stringify(curriculumData, null, 2)};
`;
  
  fs.writeFileSync(outputPath, tsContent, 'utf-8');
  console.log('curriculum-data.ts dosyası başarıyla güncellendi!');
}

// Scripti çalıştır
updateCurriculumData();
