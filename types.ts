
export type View = 'home' | 'about' | 'services' | 'values';

export interface Service {
  id: string;
  title: string;
  description: string;
  steps: string[];
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}
