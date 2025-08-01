"use client";
import React, { useState } from "react";
import {
  BookOpen,
  Plus,
  Search,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";

// Import the new components
import Dashboard from "@/components/session/dashboard";
import Workspace from "@/components/session/workspace";
import Sources from "@/components/session/sources";
import Notes from "@/components/session/notes";
import Analysis from "@/components/session/analysis";
import Export from "@/components/session/export";
import { Project, Source } from "@/types/research-types";



interface Note {
  id: number;
  title: string;
  content: string;
  project: string;
  created: string;
  tags: string[];
  linkedSources: number[];
}

const ResearchApp = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      title: "AI Ethics Research",
      description:
        "Comprehensive study on ethical implications of AI in healthcare",
      status: "active",
      created: "2024-06-01",
      tags: ["AI", "Ethics", "Healthcare"],
      sources: 15,
      notes: 8,
    },
    {
      id: 2,
      title: "Climate Change Impact",
      description: "Analysis of climate change effects on urban development",
      status: "completed",
      created: "2024-05-15",
      tags: ["Climate", "Urban", "Environment"],
      sources: 23,
      notes: 12,
    },
  ]);

  const [sources, setSources] = useState<Source[]>([
    {
      id: 1,
      title: "Artificial Intelligence in Healthcare: A Review",
      type: "pdf",
      url: "https://example.com/ai-healthcare.pdf",
      project: "AI Ethics Research",
      dateAdded: "2024-06-10",
      tags: ["AI", "Healthcare", "Review"],
      status: "processed",
      highlights: 3,
      notes: 2,
    },
    {
      id: 2,
      title: "WHO Guidelines on AI Ethics",
      type: "website",
      url: "https://who.int/ai-ethics",
      project: "AI Ethics Research",
      dateAdded: "2024-06-08",
      tags: ["WHO", "Guidelines", "Ethics"],
      status: "processing",
      highlights: 0,
      notes: 1,
    },
  ]);

  const [notes, setNotes] = useState<Note[]>([
    {
      id: 1,
      title: "Key Findings on AI Bias",
      content:
        "Important insights about algorithmic bias in healthcare AI systems...",
      project: "AI Ethics Research",
      created: "2024-06-10",
      tags: ["bias", "key-findings"],
      linkedSources: [1],
    },
  ]);

  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [currentNote, setCurrentNote] = useState<{ title: string; content: string; tags: string[] }>({
    title: "",
    content: "",
    tags: [],
  });

  const [selectedFilter, setSelectedFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  // const fileInputRef = useRef<HTMLInputElement>(null);

  // Handlers
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const newSource: Source = {
        id: sources.length + 1,
        title: file.name,
        type: file.type.includes("pdf") ? "pdf" : "doc",
        url: URL.createObjectURL(file),
        project: currentProject?.title || "Unassigned",
        dateAdded: new Date().toISOString().split("T")[0],
        tags: [],
        status: "processing",
        highlights: 0,
        notes: 0,
      };
      setSources([...sources, newSource]);
    }
  };

  const createNewProject = () => {
    const title = prompt("Enter project title:");
    if (title) {
      const newProject: Project = {
        id: projects.length + 1,
        title,
        description: "New research project",
        status: "active",
        created: new Date().toISOString().split("T")[0],
        tags: [],
        sources: 0,
        notes: 0,
      };
      setProjects([...projects, newProject]);
    }
  };

  const saveNote = () => {
    if (currentNote.title && currentNote.content) {
      const newNote = {
        id: notes.length + 1,
        ...currentNote,
        project: currentProject?.title || "Unassigned",
        created: new Date().toISOString().split("T")[0],
        linkedSources: [],
      };
      setNotes([...notes, newNote]);
      setCurrentNote({ title: "", content: "", tags: [] });
      setShowEditor(false);
    }
  };

  const filteredSources = sources.filter((source) => {
    const matchesSearch = source.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesFilter =
      selectedFilter === "all" || source.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const handleProjectSelect = (project: Project) => {
    setCurrentProject(project);
  };

  const handleFilterChange = (filter: string) => {
    setSelectedFilter(filter);
  };

  const handleNoteChange = (note: { title: string; content: string; tags: string[] }) => {
    setCurrentNote(note);
  }; 

  const tabs = [
    { id: "dashboard", label: "Dashboard" },
    { id: "workspace", label: "Workspace" },
    { id: "sources", label: "Sources" },
    { id: "notes", label: "Notes" },
    { id: "analysis", label: "Analysis" },
    { id: "export", label: "Export" },
  ];

  const TabNavigation = ({ isMobile = false }) => (
    <div className={isMobile ? "space-y-2" : ""}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => {
            setActiveTab(tab.id);
            if (isMobile) setMobileMenuOpen(false);
          }}
          className={`${
            isMobile
              ? "w-full text-left px-4 py-3 rounded-lg transition-colors"
              : "px-4 py-2 rounded-md text-sm font-medium transition-colors"
          } ${
            activeTab === tab.id
              ? isMobile
                ? "bg-blue-100 text-blue-700"
                : "bg-blue-100 text-blue-700"
              : isMobile
              ? "text-gray-700 hover:bg-gray-100"
              : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );

  const addSources = (newSources: Omit<Source, "id">[]) => {
  const nextId = sources.length + 1;
  const mappedSources = newSources.map((s, i) => ({
    ...s,
    id: nextId + i,
  }));
  setSources(prev => [...prev, ...mappedSources]);
};
  const handleDeleteSource = (sourceId: string) => {
    setSources(sources.filter((source) => source.id.toString() !== sourceId));
  };

  const handleEditSource = (sourceId: string) => {
    const sourceToEdit = sources.find((source) => source.id.toString() === sourceId);
    if (sourceToEdit) {
      const updatedProject = prompt("Edit source title:", sourceToEdit.project);
      if (updatedProject) {
        setSources(
          sources.map((source) =>
            source.id.toString() === sourceId
              ? { ...source, project: updatedProject }
              : source
          )
        );
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-2 sm:gap-3">
            <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
            <h1 className="text-lg sm:text-2xl font-bold text-gray-900">
              Research Hub
            </h1>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search across all content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-80 pl-10"
              />
            </div>
            <Button onClick={createNewProject}>
              <Plus className="h-4 w-4 mr-2" />
              New Project
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowMobileSearch(!showMobileSearch)}
            >
              <Search className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={createNewProject}
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetContent side="right" className="w-80">
                <SheetTitle className="flex items-center justify-between mb-6" />
                <TabNavigation isMobile={true} />
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showMobileSearch && (
          <div className="mt-4 md:hidden">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search across all content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        )}
      </div>

      {/* Navigation Tabs - Desktop Only */}
      <div className="hidden md:block bg-white border-b px-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="workspace">Workspace</TabsTrigger>
            <TabsTrigger value="sources">Sources</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="export">Export</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Mobile Tab Indicator */}
      <div className="md:hidden bg-white border-b px-4 py-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">
            {tabs.find(tab => tab.id === activeTab)?.label}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-4 sm:p-6">
        {activeTab === "dashboard" && (
          <Dashboard
            projects={projects}
            sources={sources}
            notes={notes}
            onProjectSelect={handleProjectSelect}
          />
        )}

        {activeTab === "workspace" && (
          <Workspace
            sources={sources}
            // currentProject={currentProject}
            selectedFilter={selectedFilter}
            filteredSources={filteredSources}
            onFilterChange={handleFilterChange}
            onFileUpload={handleFileUpload}
            projects={projects}
            onDeleteSource={handleDeleteSource}
            // onEditSource={handleEditSource}
          />
        )}

        {activeTab === "sources" && (
          <Sources
           projects={projects} 
           addSources={addSources} 
          />
          )}

        {activeTab === "notes" && (
          <Notes
            notes={notes}
            showEditor={showEditor}
            currentNote={currentNote}
            currentProject={currentProject}
            onShowEditor={setShowEditor}
            onSaveNote={saveNote}
            onNoteChange={handleNoteChange}
          />
        )}

        {activeTab === "analysis" && <Analysis />}

        {activeTab === "export" && <Export />}
      </div>
    </div>
  );
};

export default ResearchApp;