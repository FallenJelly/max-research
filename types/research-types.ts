// Interfaces
export interface Project {
  id: number;
  title: string;
  description: string;
  status: "active" | "completed";
  created: string;
  tags: string[];
  sources: number;
  notes: number;
}

export interface Source {
  id: number;
  title: string;
  type: "pdf" | "doc" | "website";
  url: string;
  project: string;
  dateAdded: string;
  tags: string[];
  status: "processing" | "processed";
  highlights: number;
  notes: number;
}