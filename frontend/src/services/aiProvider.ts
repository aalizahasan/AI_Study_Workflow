import { apiService } from './apiService';
import { aiEngine } from './aiEngine';

export interface AIStatusResponse {
  status: 'Connected' | 'Demo Mode' | 'Connection Failed';
  provider?: string;
  error?: string;
}

class AIProviderClient {
  async getStatus(): Promise<AIStatusResponse> {
    const res = await apiService.testAIConnection();
    return {
      status: (res.status as any) || 'Demo Mode',
      provider: res.provider || 'Demo AI Engine'
    };
  }

  async askTutor(question: string, mode: string = 'Explain', documentId?: string) {
    const apiRes = await apiService.sendTutorMessage(question, mode, documentId);
    if (apiRes && apiRes.answer) {
      return {
        answer: apiRes.answer,
        pageReference: apiRes.citations && apiRes.citations.length > 0 ? apiRes.citations[0] : undefined
      };
    }
    return await aiEngine.askQuestion(question, mode as any);
  }
}

export const aiProviderClient = new AIProviderClient();
