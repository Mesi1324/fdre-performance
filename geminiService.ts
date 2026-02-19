
import { GoogleGenAI, Type } from "@google/genai";
import { KPI, AIInsight, StudentOutcome } from "../types";

// Always use const ai = new GoogleGenAI({apiKey: process.env.API_KEY});
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Analyzes KPI trends using Gemini 3 Pro for complex reasoning.
 */
export async function analyzeKPITrends(kpis: KPI[]): Promise<AIInsight> {
  try {
    const prompt = `
      Analyze these TVET Institutional KPIs for the FDRE TVT Institute (Ethiopia). 
      CONTEXT: The 2025 Senate Legislation is active. 
      GOAL: Triple Accreditation (ETA, ISO 21001, ABET).
      
      KPI Data:
      ${JSON.stringify(kpis, null, 2)}
      
      The response MUST be a valid JSON object with:
      - summary: (string) Strategic overview.
      - riskLevel: (string) "Low", "Medium", "High", or "Critical".
      - concerns: (array of strings) Top 3 concerns including Legislative violations (referencing Art. numbers).
      - actions: (array of strings) 3 prioritized action items for "Closing the Loop" (ABET Criterion 4).
      - accreditationGap: (string) ETA/ISO delta analysis.
      - abetReadiness: (string) ABET Student Outcome gaps.
      - legislativeCheck: (string) Adherence to 2025 Senate Statutes (e.g. training load, council meetings).
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            riskLevel: { type: Type.STRING },
            concerns: { type: Type.ARRAY, items: { type: Type.STRING } },
            actions: { type: Type.ARRAY, items: { type: Type.STRING } },
            accreditationGap: { type: Type.STRING },
            abetReadiness: { type: Type.STRING },
            legislativeCheck: { type: Type.STRING }
          },
          required: ["summary", "riskLevel", "concerns", "actions", "accreditationGap", "abetReadiness", "legislativeCheck"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as AIInsight;
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return {
      summary: "Data audit synchronization required.",
      riskLevel: "Medium",
      concerns: ["Legislative tracking incomplete"],
      actions: ["Map training loads to Art. 72.2"],
      accreditationGap: "Audit Delta: ISO 21001 Clause 4.4",
      abetReadiness: "Criterion 4 loop documentation pending.",
      legislativeCheck: "Verify Senate meeting frequency vs Art. 12.4"
    };
  }
}

/**
 * Analyzes student outcomes and provides recommendations.
 */
export async function analyzeStudentOutcome(outcome: StudentOutcome): Promise<string> {
  try {
    const prompt = `
      Expert Recommendation for ABET Student Outcome: ${outcome.code}.
      Current Attainment: ${outcome.attainment}% (Target: ${outcome.target}%).
      Data History: ${JSON.stringify(outcome.history)}.
      REQUIRED: 3 specific pedagogical changes to 'Close the Loop' for the next semester.
    `;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });
    return response.text || "No recommendation.";
  } catch { return "Manual loop closing required."; }
}

/**
 * Suggests accreditation tags for documents. Fixes error in DocumentRepo.tsx.
 */
export async function suggestAccreditationTags(filename: string): Promise<string[]> {
  try {
    const prompt = `
      Suggest 3-5 accreditation tags for a document named: "${filename}".
      Context: TVET Institutional quality assurance (ETA, ISO 21001, ABET).
      Return only a JSON array of strings.
    `;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    const tags = JSON.parse(response.text || "[]");
    return Array.isArray(tags) ? tags : ["Evidence", "Quality"];
  } catch (error) {
    console.error("Tag suggestion error:", error);
    return ["Evidence", "Institutional"];
  }
}
