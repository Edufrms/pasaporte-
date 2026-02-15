
export interface SmartTradeAdvice {
  title: string;
  incoterm: string;
  justification: string;
  documents: string[];
  hsCode: string;
  riskLevel: 'Bajo' | 'Medio' | 'Alto';
  proTip: string;
}

// Added AnalysisStatus enum for application state tracking
export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

// Added ComextResponse interface to match the schema used in Gemini service and App component
export interface ComextResponse {
  incotermAdvice: {
    recommended: string;
    explanation: string;
    responsibilities: {
      buyer: string[];
      seller: string[];
    };
  };
  documents: {
    name: string;
    importance: string;
    description: string;
  }[];
  hsCodeSuggestions: {
    code: string;
    description: string;
    confidence: number;
  }[];
  logisticsTips: string[];
}
