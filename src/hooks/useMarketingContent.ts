import deContent from "@/data/marketing/de.json";
import enContent from "@/data/marketing/en.json";

// Mapping für verfügbare Sprachen
const contentMap: Record<string, typeof deContent> = {
  de: deContent,
  en: enContent,
};

export const useMarketingContent = (
  project: any, 
  companyName: string, 
  selectedLanguage: string = "de"
) => {
  
  // 1. Richtige Datei laden (Fallback auf DE)
  const rawData = contentMap[selectedLanguage] || contentMap["de"];

  // 2. Platzhalter ersetzen
  const processedData = rawData.map((item) => {
    let text = item.content;
    
    // HIER: Wir prüfen explizit auf 'forestName', das wir in index.tsx injiziert haben
    const nameToUse = project.forestName || project.name;

    text = text.replace(/{{name}}/g, nameToUse);
    text = text.replace(/{{PROJECT_NAME}}/g, nameToUse);
    
    text = text.replace(/{{LOCATION}}/g, project.location || "unbekannt");
    text = text.replace(/{{CO2_AMOUNT}}/g, Math.abs(project.co2Compensation || 0).toString());
    text = text.replace(/{{COMPANY}}/g, companyName || "Wir");

    return {
      ...item,
      content: text
    };
  });

  return processedData;
};