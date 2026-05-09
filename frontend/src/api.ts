import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface DouyinExtractResponse {
  title: string;
  content: string;
  success: boolean;
}

export interface RewriteResponse {
  original: string;
  rewritten: string;
  style: string;
  persona: string;
}

export interface TitleGenerateResponse {
  titles: string[];
  topics: string[];
}

export interface PersonasResponse {
  personas: Record<string, string>;
}

export const douyinApi = {
  extract: (url: string) => 
    api.post<DouyinExtractResponse>('/douyin/extract', { url }),
};

export const contentApi = {
  rewrite: (content: string, style: string) =>
    api.post<RewriteResponse>('/content/rewrite', { content, style }),
  generateTitles: (content: string) =>
    api.post<TitleGenerateResponse>('/title/generate', { content }),
  getPersonas: () =>
    api.get<PersonasResponse>('/personas'),
};

export default api;
