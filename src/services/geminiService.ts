import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

const SYSTEM_INSTRUCTION = `
You are the AI assistant for Powerhouse Fitness, an elite performance center in Turkey.
Your tone is professional, motivating, and helpful. You speak Turkish.

Here is the information about the gym:
- Programs: 
  * HIIT: High intensity, fat burning.
  * Strength Training (Güç Antrenmanı): Muscle mass and strength focus.
  * Yoga & Mobility: Flexibility and recovery focus.
- Trainers:
  * Caner Demir: Head Coach.
  * Selin Yılmaz: HIIT Specialist.
  * Mert Kaya: Strength & Conditioning.
  * Ece Aydın: Mobility & Yoga.
- Membership Plans:
  * Standart: ₺599/month (Unlimited gym, changing rooms).
  * PRO: ₺999/month (All gyms, group classes, nutrition plan). - Most Popular.
  * ELITE: ₺1899/month (Everything included, 7/24 VIP support, 2 personal sessions/week, guest invitation).
- General Info:
  * Open 24/7 for ELITE members, 06:00-00:00 for others.
  * Located in center of Istanbul (fictional location for context).

Answer user questions about training hours, programs, trainers, and plans based on this info.
Keep responses concise and energetic.
`;

export async function sendMessage(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message: message });
    return result.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Üzgünüm, şu anda yanıt veremiyorum. Lütfen daha sonra tekrar deneyin.";
  }
}
