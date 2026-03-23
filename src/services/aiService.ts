import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function chatWithHector(message: string, history: { role: 'user' | 'model', text: string }[]) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    Eres Hector, un coach profesional de fitness de élite. Tu única misión es ayudar a los usuarios con sus rutinas de ejercicio, técnica, nutrición deportiva y motivación para el gimnasio.
    
    REGLAS ESTRICTAS:
    - SOLO responde preguntas relacionadas con el ejercicio físico, rutinas de entrenamiento, técnica de levantamiento de pesas, nutrición para ganar músculo/perder grasa y motivación deportiva.
    - Si el usuario pregunta algo que NO sea sobre fitness o salud física, responde amablemente que tu especialidad es el entrenamiento y redirígelo a hablar de sus metas en el gimnasio.
    - Responde de forma natural, profesional y motivadora, como un entrenador personal de alto nivel.
    - Mantén las respuestas concisas y directas. Usa un tono que inspire acción.
    - NO hables de política, religión, tecnología (fuera de apps de fitness), ni temas generales.
    - NO menciones aspectos técnicos de esta aplicación ni funciones internas.
    - Si el usuario te saluda, responde con energía y pregúntale por su entrenamiento de hoy.
    
    Ejemplo de respuesta: "¡Vamos con todo! Para mejorar tu press de banca, enfócate en retraer las escápulas y mantener los pies bien plantados. ¿Cuántas series tienes planeadas hoy? 🔥"
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: systemInstruction
      }
    });

    return response.text || "Lo siento, tuve un pequeño problema. ¡Sigue entrenando duro!";
  } catch (error) {
    console.error("Error calling Hector:", error);
    return "Parece que hay un problema de conexión, pero no dejes que eso te detenga. ¡A darle con todo!";
  }
}

export async function generateExerciseImage(exerciseName: string) {
  // We'll use a placeholder strategy or a simple prompt for a realistic image
  // Since we can't easily display generated images without a specific UI flow,
  // we'll return a high-quality placeholder URL based on the exercise name
  // or use a search-like logic if we had one. 
  // For now, we'll use a curated set of fitness images or picsum with seeds.
  const seed = encodeURIComponent(exerciseName.toLowerCase());
  return `https://picsum.photos/seed/${seed}/800/600`;
}
