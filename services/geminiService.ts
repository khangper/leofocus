import { GoogleGenAI, Type } from "@google/genai";
import { Activity, Goal, Category } from "../types";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY as string;

function sleep(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// 🔥 global rate limiter
let lastRequestTime = 0;

async function rateLimit() {

  const now = Date.now();

  const diff = now - lastRequestTime;

  if (diff < 4000) {
    await sleep(4000 - diff);
  }

  lastRequestTime = Date.now();
}

export class GeminiService {

  private ai: GoogleGenAI;

  constructor() {

    if (!API_KEY) {
      throw new Error("Missing VITE_GEMINI_API_KEY in .env");
    }

    this.ai = new GoogleGenAI({
      apiKey: API_KEY
    });
  }

  private filterFutureActivities(activities: Activity[]) {

    const today = new Date().toISOString().split("T")[0];

    return activities
      .filter(a => !a.date || a.date >= today)
      .slice(0, 10);
  }

  // =============================
  // Suggestions
  // =============================

  async getStructuredSuggestions(
    currentActivities: Activity[],
    goals: Goal[]
  ): Promise<Partial<Activity>[]> {

    await rateLimit();

    const activities = this.filterFutureActivities(currentActivities);

    const prompt = `
Bạn là AI quản lý thời gian.

Goals:
${goals.map(g => g.title).join(", ")}

Upcoming activities:
${activities.map(a => `${a.title} ${a.startTime}-${a.endTime}`).join("\n")}

Đề xuất 3 hoạt động mới giúp tăng năng suất.

Return JSON array.
`;

    try {

      const res = await this.ai.models.generateContent({

        model: "gemini-2.0-flash",

        contents: prompt,

        config: {

          responseMimeType: "application/json",

          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                category: { type: Type.STRING },
                startTime: { type: Type.STRING },
                endTime: { type: Type.STRING },
                priority: { type: Type.NUMBER }
              },
              required: ["title", "category", "startTime", "endTime"]
            }
          }
        }

      });

      if (!res.text) return [];

      const parsed = JSON.parse(res.text);

      return parsed.map((item: any) => ({

        title: item.title,

        category:
          Category[item.category as keyof typeof Category] ||
          Category.PERSONAL,

        startTime: item.startTime,

        endTime: item.endTime,

        priority: item.priority ?? 2

      }));

    } catch (err: any) {

      // 🔥 retry khi quota exceeded
      if (err?.status === 429) {

        console.log("Rate limit hit, retrying in 60s");

        await sleep(60000);

        return this.getStructuredSuggestions(currentActivities, goals);

      }

      console.error("Gemini suggestion error:", err);

      return [];
    }
  }

  // =============================
  // Chat
  // =============================

  async chatAndExtract(
    message: string,
    context: {
      activities: Activity[];
      goals: Goal[];
    }
  ) {

    await rateLimit();

    const activities = this.filterFutureActivities(context.activities);

    const prompt = `
User message:
${message}

Goals:
${context.goals.map(g => g.title).join(", ")}

Upcoming schedule:
${activities.map(a => `${a.title} ${a.startTime}-${a.endTime}`).join("\n")}

If user asks for scheduling, suggest activities.

Return JSON:

{
"text": "AI message",
"activities": []
}
`;

    try {

      const res = await this.ai.models.generateContent({

        model: "gemini-2.0-flash",

        contents: prompt

      });

      const raw = res.text || "";

      let json;

      try {
        json = JSON.parse(raw);
      } catch {
        return { text: raw, activities: [] };
      }

      const activitiesParsed =
        json.activities?.map((a: any) => ({

          title: a.title,

          category:
            Category[a.category as keyof typeof Category] ||
            Category.PERSONAL,

          startTime: a.startTime,

          endTime: a.endTime,

          priority: a.priority ?? 2

        })) || [];

      return {

        text: json.text || "Tôi đã phân tích lịch trình của bạn.",

        activities: activitiesParsed

      };

    } catch (err) {

      console.error("Gemini chat error:", err);

      return {
        text: "AI tạm thời không phản hồi. Hãy thử lại.",
        activities: []
      };
    }
  }
}

export const gemini = new GeminiService();