
import { GoogleGenAI, Type } from "@google/genai";
import { Activity, Goal, Category } from "../types";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
  }

  async getStructuredSuggestions(currentActivities: Activity[], goals: Goal[]): Promise<Partial<Activity>[]> {
    // const prompt = `
    //   Bạn là trợ lý AI LeoFocus. Dựa trên các mục tiêu và lịch trình hiện tại, hãy đề xuất 3-4 hoạt động cụ thể để tối ưu hóa hiệu suất ngày hôm nay.
      
    //   Mục tiêu: ${JSON.stringify(goals.map(g => g.title))}
    //   Lịch trình: ${JSON.stringify(currentActivities.map(a => `${a.title} (${a.startTime}-${a.endTime})`))}
      
    //   Yêu cầu:
    //   - Phân bổ vào các khoảng thời gian trống.
    //   - Gán danh mục phù hợp.
    //   - Đưa ra lý do tại sao hoạt động này quan trọng.
    // `;
    const prompt = `
  Bạn là trợ lý AI LeoFocus. Dựa trên các mục tiêu và lịch trình hiện tại, hãy đề xuất 3-4 hoạt động cụ thể để tối ưu hóa hiệu suất ngày hôm nay.
  
  Mục tiêu: ${JSON.stringify(goals.map(g => g.title))}
  Lịch trình: ${JSON.stringify(currentActivities.map(a => `${a.title} (${a.startTime}-${a.endTime})`))}
  
  Yêu cầu:
  - Phân bổ vào các khoảng thời gian trống.
  - Gán danh mục phù hợp.
  - Đưa ra lý do tại sao hoạt động này quan trọng.
  - Thêm ngày cho các hoạt động.
`;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING, description: "Tên hoạt động đề xuất" },
                category: { type: Type.STRING, enum: Object.values(Category), description: "Danh mục" },
                startTime: { type: Type.STRING, description: "Giờ bắt đầu (HH:mm)" },
                endTime: { type: Type.STRING, description: "Giờ kết thúc (HH:mm)" },
                priority: { type: Type.INTEGER, description: "Mức độ ưu tiên 1-3" },
                notes: { type: Type.STRING, description: "Lý do gợi ý" },
                date: { type: Type.STRING, description: "Ngày của hoạt động (YYYY-MM-DD)" }
              },
              required: ["title", "category", "startTime", "endTime", "priority", "notes"]
            }
          }
        }
      });
      return JSON.parse(response.text || '[]');
    } catch (error) {
      console.error("AI Suggestions Error:", error);
      return [];
    }
  }

  async chatAndExtract(message: string, currentContext: any): Promise<{ text: string, activities: Partial<Activity>[] }> {
    try {
      const prompt = `
        Bối cảnh người dùng: ${JSON.stringify(currentContext)}
        Câu hỏi: "${message}"

        Hãy thực hiện 2 việc:
        1. Trả lời câu hỏi của người dùng một cách tự nhiên và truyền cảm hứng.
        2. Nếu câu hỏi liên quan đến việc lập kế hoạch hoặc thêm hoạt động, hãy trích xuất các hoạt động đó thành danh sách có cấu trúc.

        Trả về JSON theo định dạng:
        {
          "text": "Câu trả lời của bạn",
          "activities": [
            {
              "title": "Tên hoạt động",
              "category": "Công việc/Cá nhân/Sức khỏe/Học tập/Giải trí",
              "startTime": "HH:mm",
              "endTime": "HH:mm",
              "priority": 1-3,
              "notes": "Lý do hoặc ghi chú"
            }
          ]
        }
      `;

      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              text: { type: Type.STRING },
              activities: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    category: { type: Type.STRING, enum: Object.values(Category) },
                    startTime: { type: Type.STRING },
                    endTime: { type: Type.STRING },
                    priority: { type: Type.INTEGER },
                    notes: { type: Type.STRING }
                  },
                  required: ["title", "category", "startTime", "endTime", "priority"]
                }
              }
            },
            required: ["text"]
          },
          systemInstruction: "Bạn là LeoFocus AI, trợ lý quản lý thời gian cá nhân. Luôn trả lời bằng tiếng Việt."
        }
      });

      return JSON.parse(response.text || '{"text": "Lỗi xử lý", "activities": []}');
    } catch (error) {
      console.error("Chat & Extract Error:", error);
      return { text: "Đã xảy ra lỗi khi trò chuyện với AI.", activities: [] };
    }
  }

  async chatWithGemini(message: string, currentContext: any) {
    // Phương thức này giữ lại để tương thích, nhưng chúng ta sẽ dùng chatAndExtract
    const res = await this.chatAndExtract(message, currentContext);
    return res.text;
  }
}

export const gemini = new GeminiService();
