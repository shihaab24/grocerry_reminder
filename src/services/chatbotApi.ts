import { ChatbotRequest, ChatbotResponse } from '@/types/chatbot';

const CHATBOT_API_URL = 'https://vanijapp.adya.ai/api/v1/vanij/gateway/playground/app_studio/9085';

export class ChatbotService {
  private sessionId: string;

  constructor() {
    this.sessionId = this.generateSessionId();
  }

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  async sendMessage(message: string, extraDetails: Record<string, any> = {}): Promise<ChatbotResponse> {
    const requestData: ChatbotRequest = {
      data: {
        session_id: this.sessionId,
        message: `Comment: ${message}`,
        extra_details: extraDetails
      }
    };

    try {
      const response = await fetch(CHATBOT_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ChatbotResponse = await response.json();
      return data;
    } catch (error) {
      throw new Error(`Failed to send message: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  getSessionId(): string {
    return this.sessionId;
  }

  resetSession(): void {
    this.sessionId = this.generateSessionId();
  }
}

export const chatbotService = new ChatbotService();