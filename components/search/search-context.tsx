// SearchContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { SearchState, SearchResult, ArxivPaper } from './search-types';

const SearchContext = createContext<SearchState | undefined>(undefined);

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  // Web search state
  const [webQuery, setWebQuery] = useState("");
  const [webResults, setWebResults] = useState<SearchResult[]>([]);
  const [webSelectedResults, setWebSelectedResults] = useState<Set<number>>(new Set());
  const [webError, setWebError] = useState<string>("");
  const [webIsSearching, setWebIsSearching] = useState(false);

  // Arxiv search state
  const [arxivQuery, setArxivQuery] = useState("");
  const [arxivResults, setArxivResults] = useState<ArxivPaper[]>([]);
  const [arxivSelectedPapers, setArxivSelectedPapers] = useState<Set<string>>(new Set());
  const [arxivError, setArxivError] = useState<string>("");
  const [arxivLoading, setArxivLoading] = useState(false);

  const clearWebSearch = () => {
    setWebQuery("");
    setWebResults([]);
    setWebSelectedResults(new Set());
    setWebError("");
  };

  const clearArxivSearch = () => {
    setArxivQuery("");
    setArxivResults([]);
    setArxivSelectedPapers(new Set());
    setArxivError("");
  };

  const value: SearchState = {
    webQuery,
    webResults,
    webSelectedResults,
    webError,
    webIsSearching,
    arxivQuery,
    arxivResults,
    arxivSelectedPapers,
    arxivError,
    arxivLoading,
    setWebQuery,
    setWebResults,
    setWebSelectedResults,
    setWebError,
    setWebIsSearching,
    setArxivQuery,
    setArxivResults,
    setArxivSelectedPapers,
    setArxivError,
    setArxivLoading,
    clearWebSearch,
    clearArxivSearch,
  };

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (context === undefined) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};