export interface ChatbotRequest {
  data: {
    session_id: string;
    message: string;
    extra_details: Record<string, any>;
  };
}

export interface ChatbotResponse {
  meta: {
    status: boolean;
    message: string;
  };
  data: {
    error: Record<string, any>;
    logs: Record<string, any>;
    messages: string[];
  };
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}