"use client"
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { 
  Search, FileText, Upload, Download, BookOpen, Link, Save, Plus, 
  Trash2, Eye, Edit3, FolderOpen, Tags, Calendar, Filter, ArrowRight, 
  ChevronDown, ChevronRight, Globe, File, PenTool, Quote, Lightbulb,
  Menu, X, MoreVertical, Heart, Share, Archive, Settings, User,
  Zap, TrendingUp, Clock, Target, Star, Bookmark, Bot, Brain,
  FileCheck, Layers, SplitSquareHorizontal, Maximize2, Minimize2,
  Copy, RefreshCw, ExternalLink, AlertCircle, CheckCircle,
  Image, Paperclip, MessageSquare, Users, Timer, BarChart3,
  Hash, Folder, ArrowLeft, Monitor, Tablet, Smartphone
} from 'lucide-react';

// Types
interface Project {
  id: number;
  title: string;
  description: string;
  status: 'active' | 'completed' | 'paused';
  created: string;
  tags: string[];
  sources: number;
  notes: number;
  progress: number;
  deadline?: string;
  collaborators?: string[];
  content?: string;
}

interface SearchResult {
  id: number;
  title: string;
  type: 'internal' | 'external' | 'ai-generated';
  source: string;
  content: string;
  url: string;
  relevance: number;
  timestamp?: string;
  highlights?: string[];
}

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: number;
  status: 'processing' | 'completed' | 'error';
  uploadedAt: string;
  extractedText?: string;
  metadata?: Record<string, any>;
}

interface Citation {
  id: string;
  title: string;
  author?: string;
  source: string;
  url?: string;
  date?: string;
  content: string;
  tags: string[];
}

// Enhanced BlockNote-style Rich Text Editor
const BlockNoteEditor = ({ content, onChange, onDrop, placeholder, isFullscreen, onToggleFullscreen }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [selectedText, setSelectedText] = useState('');
  const [showAiSuggestions, setShowAiSuggestions] = useState(false);
  const [blocks, setBlocks] = useState([{ id: '1', type: 'paragraph', content: content || '' }]);

  useEffect(() => {
    const words = content?.trim().split(/\s+/).filter(word => word.length > 0) || [];
    setWordCount(words.length);
  }, [content]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    const text = e.dataTransfer.getData('text/plain');
    
    if (files.length > 0) {
      onDrop?.(files);
    } else if (text) {
      const newContent = content + '\n\n' + text;
      onChange(newContent);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === '/' && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      setShowAiSuggestions(true);
    }
  };

  const insertBlock = (type) => {
    const newBlock = {
      id: Date.now().toString(),
      type,
      content: ''
    };
    setBlocks([...blocks, newBlock]);
    setShowAiSuggestions(false);
  };

  const blockTypes = [
    { type: 'heading', icon: Hash, label: 'Heading' },
    { type: 'paragraph', icon: FileText, label: 'Paragraph' },
    { type: 'quote', icon: Quote, label: 'Quote' },
    { type: 'code', icon: Bot, label: 'Code Block' },
    { type: 'citation', icon: Link, label: 'Citation' },
    { type: 'image', icon: Image, label: 'Image' }
  ];

  return (
    <div className={`relative border rounded-lg transition-all duration-200 ${
      isDragOver ? 'border-blue-400 bg-blue-50' : 'border-gray-200'
    }`}>
      
      {/* Enhanced Toolbar */}
      <div className="flex items-center justify-between p-3 border-b bg-gray-50 rounded-t-lg">
        <div className="flex items-center gap-4">
          {/* Text Formatting */}
          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-gray-200 rounded text-sm font-bold" title="Bold">B</button>
            <button className="p-2 hover:bg-gray-200 rounded text-sm italic" title="Italic">I</button>
            <button className="p-2 hover:bg-gray-200 rounded text-sm underline" title="Underline">U</button>
          </div>
          
          <div className="w-px h-6 bg-gray-300"></div>
          
          {/* Block Types */}
          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-gray-200 rounded" title="Heading">
              <Hash className="h-4 w-4" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded" title="Quote">
              <Quote className="h-4 w-4" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded" title="Code">
              <Bot className="h-4 w-4" />
            </button>
          </div>
          
          <div className="w-px h-6 bg-gray-300"></div>
          
          {/* AI & Research Tools */}
          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-gray-200 rounded" title="AI Assistant">
              <Brain className="h-4 w-4" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded" title="Insert Citation">
              <Link className="h-4 w-4" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded" title="Upload File">
              <Upload className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">
            {wordCount} words • {content?.length || 0} chars
          </span>
          <button
            onClick={onToggleFullscreen}
            className="p-2 hover:bg-gray-200 rounded"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </div>
      
      {/* Editor Area */}
      <div className="relative">
        <div
          className={`w-full p-4 focus:outline-none ${
            isFullscreen ? 'h-screen overflow-y-auto' : 'min-h-96'
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onKeyDown={handleKeyDown}
        >
          <textarea
            value={content}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder || "Type '/' for commands..."}
            className="w-full min-h-full border-0 resize-none focus:outline-none font-mono text-sm leading-relaxed bg-transparent"
          />
        </div>
        
        {/* Block Commands Menu */}
        {showAiSuggestions && (
          <div className="absolute top-4 left-4 bg-white border border-gray-200 rounded-lg shadow-lg p-2 z-20 min-w-48">
            <div className="text-xs text-gray-600 mb-2 px-2">Insert block</div>
            <div className="space-y-1">
              {blockTypes.map(({ type, icon: Icon, label }) => (
                <button
                  key={type}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-100 rounded"
                  onClick={() => insertBlock(type)}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
        
        {/* Drag Overlay */}
        {isDragOver && (
          <div className="absolute inset-0 bg-blue-100/50 border-2 border-dashed border-blue-400 rounded flex items-center justify-center z-10">
            <div className="text-center">
              <Upload className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-blue-700 font-medium">Drop files, citations, or text here</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Enhanced Search Component
const ResearchSearch = ({ onSearch, results, onResultSelect, isLoading }) => {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    dateRange: 'all',
    source: 'all'
  });
  const [showFilters, setShowFilters] = useState(false);

  const handleSearch = useCallback((searchQuery) => {
    if (searchQuery.trim()) {
      onSearch(searchQuery, filters);
    }
  }, [filters, onSearch]);

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch(query);
    }
  };

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Search papers, articles, notes..."
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded"
        >
          <Filter className="h-4 w-4 text-gray-400" />
        </button>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({...filters, type: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded"
              >
                <option value="all">All Types</option>
                <option value="internal">My Notes</option>
                <option value="external">Web Sources</option>
                <option value="ai-generated">AI Generated</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
              <select
                value={filters.dateRange}
                onChange={(e) => setFilters({...filters, dateRange: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded"
              >
                <option value="all">All Time</option>
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
              <select
                value={filters.source}
                onChange={(e) => setFilters({...filters, source: e.target.value})}
                className="w-full p-2 border border-gray-300 rounded"
              >
                <option value="all">All Sources</option>
                <option value="arxiv">arXiv</option>
                <option value="pubmed">PubMed</option>
                <option value="scholar">Google Scholar</option>
                <option value="uploaded">Uploaded Files</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Quick Search Suggestions */}
      <div className="flex flex-wrap gap-2">
        {['machine learning', 'climate change', 'quantum computing', 'blockchain', 'AI ethics'].map(suggestion => (
          <button
            key={suggestion}
            onClick={() => {
              setQuery(suggestion);
              handleSearch(suggestion);
            }}
            className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-sm text-gray-700"
          >
            {suggestion}
          </button>
        ))}
      </div>

      {/* Search Results */}
      {isLoading && (
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="ml-2 text-gray-600">Searching...</span>
        </div>
      )}

      {results && results.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-700">
              {results.length} results found
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">Sort by:</span>
              <select className="text-xs border border-gray-300 rounded px-2 py-1">
                <option>Relevance</option>
                <option>Date</option>
                <option>Source</option>
              </select>
            </div>
          </div>
          
          <div className="max-h-96 overflow-y-auto border rounded-lg">
            {results.map(result => (
              <SearchResultItem
                key={result.id}
                result={result}
                onSelect={onResultSelect}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Search Result Item Component
const SearchResultItem = ({ result, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragStart = (e) => {
    setIsDragging(true);
    const citationText = `**${result.title}**\n${result.content.substring(0, 200)}...\n\n*Source: ${result.source}*${result.url ? ` - [Link](${result.url})` : ''}`;
    e.dataTransfer.setData('text/plain', citationText);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'internal': return <FileText className="h-4 w-4 text-green-600" />;
      case 'external': return <Globe className="h-4 w-4 text-blue-600" />;
      case 'ai-generated': return <Bot className="h-4 w-4 text-purple-600" />;
      default: return <File className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`p-4 border-b hover:bg-gray-50 cursor-grab active:cursor-grabbing transition-all duration-200 ${
        isDragging ? 'opacity-50 scale-95' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {getTypeIcon(result.type)}
            <h4 className="font-medium text-sm line-clamp-1 flex-1">{result.title}</h4>
            <div className="flex items-center gap-1">
              <span className="text-xs text-gray-500">{result.relevance}%</span>
              <div className={`w-2 h-2 rounded-full ${
                result.relevance >= 90 ? 'bg-green-500' : 
                result.relevance >= 70 ? 'bg-yellow-500' : 'bg-red-500'
              }`} />
            </div>
          </div>
          
          <p className="text-xs text-gray-600 mb-2 flex items-center gap-1">
            <span>{result.source}</span>
            {result.timestamp && (
              <>
                <span>•</span>
                <Clock className="h-3 w-3" />
                <span>{result.timestamp}</span>
              </>
            )}
          </p>
          
          <p className="text-sm text-gray-700 line-clamp-3 mb-2">{result.content}</p>
          
          {result.highlights && result.highlights.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {result.highlights.slice(0, 3).map((highlight, idx) => (
                <span key={idx} className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                  {highlight}
                </span>
              ))}
            </div>
          )}
        </div>
        
        <div className={`flex gap-1 ml-2 transition-opacity ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <button 
            onClick={() => onSelect(result, 'cite')}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
            title="Cite this source"
          >
            <Quote className="h-3 w-3" />
          </button>
          <button 
            onClick={() => onSelect(result, 'preview')}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
            title="Preview"
          >
            <Eye className="h-3 w-3" />
          </button>
          <button 
            onClick={() => onSelect(result, 'open')}
            className="p-1.5 hover:bg-gray-200 rounded transition-colors"
            title="Open source"
          >
            <ExternalLink className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

// File Upload Component
const FileUploadZone = ({ onFilesUpload, uploadedFiles, className = "" }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      setIsProcessing(true);
      onFilesUpload(files);
      setTimeout(() => setIsProcessing(false), 2000);
    }
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setIsProcessing(true);
      onFilesUpload(files);
      setTimeout(() => setIsProcessing(false), 2000);
    }
  };

  const getFileIcon = (type) => {
    if (type.includes('pdf')) return <FileText className="h-5 w-5 text-red-500" />;
    if (type.includes('word')) return <FileText className="h-5 w-5 text-blue-500" />;
    if (type.includes('image')) return <Image className="h-5 w-5 text-green-500" />;
    return <File className="h-5 w-5 text-gray-500" />;
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Upload Zone */}
      <div
        className={`relative border-2 border-dashed border-gray-300 rounded-lg p-8 text-center transition-all duration-200 ${
          isDragOver ? 'border-blue-400 bg-blue-50' : 'hover:border-gray-400'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          type="file"
          multiple
          accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
          onChange={handleFileInput}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={isProcessing}
        />
        
        {isProcessing ? (
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Processing files...</h3>
            <p className="text-gray-600">Extracting text and generating insights</p>
          </div>
        ) : (
          <>
            <Upload className={`h-12 w-12 mx-auto mb-4 ${isDragOver ? 'text-blue-500' : 'text-gray-400'}`} />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {isDragOver ? 'Drop files here' : 'Upload research files'}
            </h3>
            <p className="text-gray-600 mb-4">
              Drag and drop or click to browse
            </p>
            <div className="flex justify-center gap-2">
              {['PDF', 'DOC', 'TXT', 'IMG'].map(type => (
                <span key={type} className="px-3 py-1 bg-gray-100 rounded-full text-sm text-gray-600">
                  {type}
                </span>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Uploaded Files List */}
      {uploadedFiles && uploadedFiles.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-medium text-sm text-gray-700">Recent uploads</h4>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {uploadedFiles.map(file => (
              <div key={file.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                {getFileIcon(file.type)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                  <p className="text-xs text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB • {file.uploadedAt}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {file.status === 'processing' && (
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                  )}
                  {file.status === 'completed' && (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  )}
                  {file.status === 'error' && (
                    <AlertCircle className="h-4 w-4 text-red-500" />
                  )}
                  <button className="p-1 hover:bg-gray-200 rounded">
                    <MoreVertical className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Main Research Webapp Component
const ResearchWebapp = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "AI Ethics Research",
      description: "Comprehensive study on ethical implications of AI",
      status: 'active',
      created: '2024-01-15',
      tags: ['AI', 'Ethics', 'Research'],
      sources: 12,
      notes: 8,
      progress: 65,
      deadline: '2024-03-15',
      content: "# AI Ethics Research\n\nThis project explores the ethical implications of artificial intelligence..."
    },
    {
      id: 2,
      title: "Climate Change Solutions",
      description: "Research on innovative climate solutions",
      status: 'active',
      created: '2024-01-20',
      tags: ['Climate', 'Environment', 'Solutions'],
      sources: 8,
      notes: 15,
      progress: 40,
      content: "# Climate Change Solutions\n\nInvestigating cutting-edge approaches to climate challenges..."
    }
  ]);

  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('editor');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [deviceView, setDeviceView] = useState('desktop');

  // Mock search results
  const mockSearchResults = [
    {
      id: 1,
      title: "Ethical Considerations in AI Development",
      type: 'external',
      source: 'arXiv',
      content: "This paper discusses the fundamental ethical principles that should guide AI development, including fairness, transparency, and accountability...",
      url: 'https://arxiv.org/abs/2023.12345',
      relevance: 95,
      timestamp: '2024-01-15',
      highlights: ['ethical principles', 'AI development', 'fairness']
    },
    {
      id: 2,
      title: "My Notes on AI Bias",
      type: 'internal',
      source: 'Personal Notes',
      content: "Key insights from recent research on algorithmic bias and its societal impacts. Important to consider demographic representation...",
      url: '',
      relevance: 88,
      timestamp: '2024-01-10',
      highlights: ['algorithmic bias', 'societal impacts', 'representation']
    }
  ];

  const handleSearch = useCallback((query, filters) => {
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setSearchResults(mockSearchResults);
      setIsSearching(false);
    }, 1000);
  }, []);

  const handleSearchResultSelect = useCallback((result, action) => {
    switch (action) {
      case 'cite':
        // Add citation to current project
        if (activeProject) {
          const citation = `\n\n**${result.title}**\n${result.content.substring(0, 200)}...\n\n*Source: ${result.source}*${result.url ? ` - [Link](${result.url})` : ''}`;
          const updatedProject = {
            ...activeProject,
            content: (activeProject.content || '') + citation
          };
          setActiveProject(updatedProject);
          setProjects(projects.map(p => p.id === activeProject.id ? updatedProject : p));
        }
        break;
      case 'preview':
        // Open preview modal
        console.log('Preview:', result);
        break;
      case 'open':
        if (result.url) {
          window.open(result.url, '_blank');
        }
        break;
    }
  }, [activeProject, projects]);

  const handleFilesUpload = useCallback((files) => {
    const newFiles = files.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type,
      size: file.size,
      status: 'processing',
      uploadedAt: new Date().toLocaleDateString(),
      extractedText: `Extracted text from ${file.name}...`
    }));
    
    setUploadedFiles([...uploadedFiles, ...newFiles]);
    
    // Simulate processing
    setTimeout(() => {
      setUploadedFiles(prev => prev.map(file => 
        newFiles.find(nf => nf.id === file.id) 
          ? { ...file, status: 'completed' }
          : file
      ));
    }, 2000);
  }, [uploadedFiles]);

  const handleProjectSelect = (project) => {
    setActiveProject(project);
    setActiveTab('editor');
  };

  const handleContentChange = (content) => {
    if (activeProject) {
      const updatedProject = { ...activeProject, content };
      setActiveProject(updatedProject);
      setProjects(projects.map(p => p.id === activeProject.id ? updatedProject : p));
    }
  };

  const createNewProject = () => {
    const newProject = {
      id: Date.now(),
      title: "New Research Project",
      description: "Enter project description...",
      status: 'active',
      created: new Date().toISOString().split('T')[0],
      tags: [],
      sources: 0,
      notes: 0,
      progress: 0,
      content: "# New Research Project\n\nStart writing your research notes here..."
    };
    setProjects([newProject, ...projects]);
    setActiveProject(newProject);
    setActiveTab('editor');
  };

  const getDeviceClass = () => {
    switch (deviceView) {
      case 'tablet':
        return 'max-w-4xl mx-auto';
      case 'mobile':
        return 'max-w-sm mx-auto';
      default:
        return 'max-w-7xl mx-auto';
    }
  };

  return (
    <div className={`min-h-screen bg-gray-50 ${getDeviceClass()}`}>
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2">
              <BookOpen className="h-6 w-6 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900">Research Hub</h1>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Device View Toggle */}
            <div className="hidden md:flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              {[
                { view: 'desktop', icon: Monitor },
                { view: 'tablet', icon: Tablet },
                { view: 'mobile', icon: Smartphone }
              ].map(({ view, icon: Icon }) => (
                <button
                  key={view}
                  onClick={() => setDeviceView(view)}
                  className={`p-2 rounded ${
                    deviceView === view ? 'bg-white shadow-sm' : 'hover:bg-gray-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
            
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <Settings className="h-5 w-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex h-screen">
        {/* Sidebar */}
        <aside className={`${
          sidebarOpen ? 'w-80' : 'w-0'
        } transition-all duration-300 overflow-hidden bg-white border-r border-gray-200`}>
          <div className="p-4 space-y-4">
            {/* Create New Project Button */}
            <button
              onClick={createNewProject}
              className="w-full flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="h-4 w-4" />
              New Project
            </button>

            {/* Projects List */}
            <div>
              <h3 className="text-sm font-medium text-gray-700 mb-2">Recent Projects</h3>
              <div className="space-y-2">
                {projects.map(project => (
                  <div
                    key={project.id}
                    onClick={() => handleProjectSelect(project)}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      activeProject?.id === project.id 
                        ? 'bg-blue-50 border border-blue-200' 
                        : 'hover:bg-gray-50 border border-transparent'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm text-gray-900 line-clamp-1">
                        {project.title}
                      </h4>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        project.status === 'active' ? 'bg-green-100 text-green-800' :
                        project.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                    
                    <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                      {project.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1">
                          <FileText className="h-3 w-3" />
                          {project.notes}
                        </span>
                        <span className="flex items-center gap-1">
                          <Link className="h-3 w-3" />
                          {project.sources}
                        </span>
                      </div>
                      <span>{project.progress}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-1 mt-2">
                      <div 
                        className="bg-blue-600 h-1 rounded-full transition-all"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                    
                    {project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {project.tags.slice(0, 3).map(tag => (
                          <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Stats</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Active Projects</span>
                  <span className="text-sm font-medium">
                    {projects.filter(p => p.status === 'active').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Sources</span>
                  <span className="text-sm font-medium">
                    {projects.reduce((acc, p) => acc + p.sources, 0)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Uploaded Files</span>
                  <span className="text-sm font-medium">{uploadedFiles.length}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          {activeProject ? (
            <>
              {/* Project Header */}
              <div className="bg-white border-b border-gray-200 px-6 py-4">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{activeProject.title}</h2>
                    <p className="text-gray-600">{activeProject.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg">
                      <Save className="h-4 w-4 inline mr-2" />
                      Save
                    </button>
                    <button className="px-4 py-2 text-sm bg-blue-600 text-white hover:bg-blue-700 rounded-lg">
                      <Share className="h-4 w-4 inline mr-2" />
                      Share
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
                  {[
                    { id: 'editor', label: 'Editor', icon: Edit3 },
                    { id: 'search', label: 'Research', icon: Search },
                    { id: 'files', label: 'Files', icon: Upload },
                    { id: 'citations', label: 'Citations', icon: Quote }
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-white text-blue-600 shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      <tab.icon className="h-4 w-4" />
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-hidden">
                {activeTab === 'editor' && (
                  <div className="h-full p-6">
                    <BlockNoteEditor
                      content={activeProject.content || ''}
                      onChange={handleContentChange}
                      onDrop={handleFilesUpload}
                      placeholder="Start writing your research notes..."
                      isFullscreen={isFullscreen}
                      onToggleFullscreen={() => setIsFullscreen(!isFullscreen)}
                    />
                  </div>
                )}

                {activeTab === 'search' && (
                  <div className="h-full p-6 overflow-y-auto">
                    <ResearchSearch
                      onSearch={handleSearch}
                      results={searchResults}
                      onResultSelect={handleSearchResultSelect}
                      isLoading={isSearching}
                    />
                  </div>
                )}

                {activeTab === 'files' && (
                  <div className="h-full p-6 overflow-y-auto">
                    <FileUploadZone
                      onFilesUpload={handleFilesUpload}
                      uploadedFiles={uploadedFiles}
                    />
                  </div>
                )}

                {activeTab === 'citations' && (
                  <div className="h-full p-6 overflow-y-auto">
                    <div className="text-center py-12">
                      <Quote className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Citations Manager</h3>
                      <p className="text-gray-600">
                        Manage and organize your research citations
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </>
          ) : (
            /* Welcome Screen */
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center max-w-md">
                <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Research Hub</h2>
                <p className="text-gray-600 mb-6">
                  Create a new project or select an existing one to start your research journey
                </p>
                <button
                  onClick={createNewProject}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create Your First Project
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ResearchWebapp;