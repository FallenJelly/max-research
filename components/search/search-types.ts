// types.ts
export interface SearchResult {
  id: number;
  title: string;
  description: string;
  link: string;
  source: string;
  content: string;
  url: string;
  relevance: number;
  selected?: boolean;
}

export interface ArxivPaper {
  id: string;
  title: string;
  summary: string;
  authors: string[];
  published: string;
  link: string;
  pdf_link?: string;
  selected?: boolean;
}

export interface SearchState {
  // Web search state
  webQuery: string;
  webResults: SearchResult[];
  webSelectedResults: Set<number>;
  webError: string;
  webIsSearching: boolean;

  // Arxiv search state
  arxivQuery: string;
  arxivResults: ArxivPaper[];
  arxivSelectedPapers: Set<string>;
  arxivError: string;
  arxivLoading: boolean;

  // Actions
  setWebQuery: (query: string) => void;
  setWebResults: (results: SearchResult[]) => void;
  setWebSelectedResults: (selected: Set<number>) => void;
  setWebError: (error: string) => void;
  setWebIsSearching: (loading: boolean) => void;
  
  setArxivQuery: (query: string) => void;
  setArxivResults: (results: ArxivPaper[]) => void;
  setArxivSelectedPapers: (selected: Set<string>) => void;
  setArxivError: (error: string) => void;
  setArxivLoading: (loading: boolean) => void;
  
  clearWebSearch: () => void;
  clearArxivSearch: () => void;
}