// import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent } from "@/components/ui/card";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Checkbox } from "@/components/ui/checkbox";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
//   DialogFooter,
// } from "@/components/ui/dialog";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { Label } from "@/components/ui/label";
// import {
//   Globe,
//   Search,
//   SquareArrowOutUpRight,
//   Save,
//   X,
//   Loader2,
// } from "lucide-react";
// import { useSearch } from "./search-context";
// import { mockData } from "./web-mock-data";
// import { Project, Source } from "../research-app";
// import { toast } from "sonner";

// interface WebSearchProps {
//   projects: Project[];
//   onAddSources: (sources: Omit<Source, "id">[]) => void;
// }

// export const WebSearch = ({ projects, onAddSources }: WebSearchProps) => {
//   const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);
//   const [saveMode, setSaveMode] = useState<"new" | "existing">("new");
//   const [newProjectName, setNewProjectName] = useState("");
//   const [newProjectDescription, setNewProjectDescription] = useState("");
//   const [selectedProject, setSelectedProject] = useState<string>("");
//   const [isSaving, setIsSaving] = useState(false);

//   // Mock projects data - in real app, this would come from context/API
//   // const [projects] = useState<Project[]>([
//   //   { id: '1', name: 'AI Research', description: 'Artificial Intelligence related sources', sourceCount: 12 },
//   //   { id: '2', name: 'Web Development', description: 'Frontend and backend development resources', sourceCount: 8 },
//   //   { id: '3', name: 'Data Science', description: 'Machine learning and data analysis', sourceCount: 15 },
//   // ]);

//   const {
//     webQuery,
//     webResults,
//     webSelectedResults,
//     webError,
//     webIsSearching,
//     setWebQuery,
//     setWebResults,
//     setWebSelectedResults,
//     setWebError,
//     setWebIsSearching,
//     clearWebSearch,
//   } = useSearch();

//   const handleWebSearch = async () => {
//     if (!webQuery.trim()) return;

//     setWebIsSearching(true);
//     setWebError("");

//     try {
//       // Simulate API delay
//       await new Promise((resolve) => setTimeout(resolve, 500));

//       const searchTerms = webQuery
//         .toLowerCase()
//         .split(" ")
//         .filter((term) => term);
//       const filtered = mockData.filter((item) => {
//         const itemText = `${item.title} ${item.description}`.toLowerCase();
//         return searchTerms.every((term) => itemText.includes(term));
//       });

//       setWebResults(filtered);

//       if (filtered.length === 0) {
//         setWebError(
//           "No results found. Try different keywords or broader terms."
//         );
//       }
//     } catch (error) {
//       setWebError(
//         error instanceof Error ? error.message : "An unexpected error occurred"
//       );
//       setWebResults([]);
//     } finally {
//       setWebIsSearching(false);
//     }
//   };

//   const handleWebKeyPress = (e: React.KeyboardEvent) => {
//     if (e.key === "Enter") {
//       handleWebSearch();
//     }
//   };

//   const handleResultSelection = (resultId: number, checked: boolean) => {
//     const newSelected = new Set(webSelectedResults);
//     if (checked) {
//       newSelected.add(resultId);
//     } else {
//       newSelected.delete(resultId);
//     }
//     setWebSelectedResults(newSelected);
//   };

//   const handleLinkClick = (link: string) => {
//     window.open(link, "_blank");
//   };

//   const handleSaveIndividual = (resultId: number) => {
//     setWebSelectedResults(new Set([resultId]));
//     setIsSaveDialogOpen(true);
//   };

//   const handleSaveSelected = () => {
//     if (webSelectedResults.size === 0) return;
//     setIsSaveDialogOpen(true);
//   };

//   const handleClearSelection = () => {
//     setWebSelectedResults(new Set());
//   };

//   const handleSaveConfirm = async () => {
//     if (webSelectedResults.size === 0) return;

//     // Validate form
//     if (saveMode === "new") {
//       if (!newProjectName.trim()) {
//         return;
//       }
//     } else {
//       if (!selectedProject) {
//         return;
//       }
//     }

//     setIsSaving(true);

//     try {
//       // Get selected results data
//       const selectedResultsData = webResults.filter((result) =>
//         webSelectedResults.has(result.id)
//       );

//       // Simulate API call
//       await new Promise((resolve) => setTimeout(resolve, 1000));

//       // สร้างแหล่งข้อมูลที่จะเพิ่ม
//       const newSources = selectedResultsData.map((result) => ({
//         title: result.title,
//         type: "website" as const,
//         url: result.link,
//         project:
//           saveMode === "new"
//             ? newProjectName
//             : selectedProject,
//         dateAdded: new Date().toISOString().split("T")[0],
//         tags: [],
//         status: "processed" as const,
//         highlights: 0,
//         notes: 0,
//       }));

//       // เรียกเพิ่ม source ใน global state
//       onAddSources(newSources);

//       // Clear selection and close dialog
//       setWebSelectedResults(new Set());
//       setIsSaveDialogOpen(false);
//       resetSaveForm();

//       console.log("Sources saved:", newSources);
//       // Show success message (you can implement toast notification here)
//       toast("Sources saved successfully!");
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setIsSaving(false);
//     }
//   };

//   const resetSaveForm = () => {
//     setSaveMode("new");
//     setNewProjectName("");
//     setNewProjectDescription("");
//     setSelectedProject("");
//   };

//   const handleDialogClose = () => {
//     setIsSaveDialogOpen(false);
//     resetSaveForm();
//   };

//   const isFormValid = () => {
//     if (saveMode === "new") {
//       return newProjectName.trim().length > 0;
//     } else {
//       return selectedProject.length > 0;
//     }
//   };

//   return (
//     <div className="space-y-4 h-full flex flex-col">
//       {/* Search Bar */}
//       <div className="flex gap-2">
//         <div className="relative flex-1">
//           <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
//           <Input
//             type="text"
//             value={webQuery}
//             onChange={(e) => setWebQuery(e.target.value)}
//             onKeyPress={handleWebKeyPress}
//             placeholder="Search web sources..."
//             className="pl-10"
//           />
//         </div>
//         <Button
//           onClick={handleWebSearch}
//           disabled={webIsSearching || !webQuery.trim()}
//         >
//           {webIsSearching ? "Searching..." : "Search"}
//         </Button>
//         {(webQuery || webResults.length > 0) && (
//           <Button
//             variant="outline"
//             onClick={clearWebSearch}
//             disabled={webIsSearching}
//           >
//             Clear
//           </Button>
//         )}
//       </div>

//       {/* Selected Results Banner */}
//       {webSelectedResults.size > 0 && (
//         <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
//           <span className="text-sm text-blue-800">
//             {webSelectedResults.size} result
//             {webSelectedResults.size > 1 ? "s" : ""} selected
//           </span>
//           <div className="ml-auto flex gap-2">
//             <Button size="sm" variant="outline" onClick={handleClearSelection}>
//               <X className="h-4 w-4 mr-1" />
//               Clear
//             </Button>
//             <Button size="sm" onClick={handleSaveSelected}>
//               <Save className="h-4 w-4 mr-1" />
//               Save Selected
//             </Button>
//           </div>
//         </div>
//       )}

//       {/* Error Message */}
//       {webError && (
//         <div className="bg-red-50 border border-red-200 rounded-lg p-4">
//           <p className="text-red-800 text-sm">
//             <strong>Error:</strong> {webError}
//           </p>
//         </div>
//       )}

//       {/* Save Dialog */}
//       <Dialog open={isSaveDialogOpen} onOpenChange={setIsSaveDialogOpen}>
//         <DialogContent className="max-w-[300px]">
//           <DialogHeader>
//             <DialogTitle className="flex items-center gap-2">
//               <Save className="h-5 w-5" />
//               Save Web Sources
//             </DialogTitle>
//             <DialogDescription>
//               Save {webSelectedResults.size} selected source
//               {webSelectedResults.size > 1 ? "s" : ""} to your workspace
//             </DialogDescription>
//           </DialogHeader>

//           <div className="space-y-4 py-4">
//             {/* Save Mode Selection */}
//             <div className="space-y-3">
//               <Label>Choose how to save:</Label>
//               <div className="flex flex-col space-y-2">
//                 <Label
//                   htmlFor="new-project"
//                   className="flex items-center gap-2 cursor-pointer"
//                 >
//                   <Input
//                     type="radio"
//                     id="new-project"
//                     name="save-mode"
//                     value="new"
//                     checked={saveMode === "new"}
//                     onChange={(e) =>
//                       setSaveMode(e.target.value as "new" | "existing")
//                     }
//                     className="w-4 h-4 text-blue-600"
//                   />
//                   <span className="text-sm">Create new project</span>
//                 </Label>
//                 <Label
//                   htmlFor="existing-project"
//                   className="flex items-center gap-2 cursor-pointer"
//                 >
//                   <Input
//                     type="radio"
//                     id="existing-project"
//                     name="save-mode"
//                     value="existing"
//                     checked={saveMode === "existing"}
//                     onChange={(e) =>
//                       setSaveMode(e.target.value as "new" | "existing")
//                     }
//                     className="w-4 h-4 text-blue-600"
//                   />
//                   <span className="text-sm">Add to existing project</span>
//                 </Label>
//               </div>
//             </div>

//             {/* New Project Form */}
//             {saveMode === "new" && (
//               <div className="space-y-3">
//                 <div className="space-y-2">
//                   <Label htmlFor="project-name">Project Name *</Label>
//                   <Input
//                     id="project-name"
//                     value={newProjectName}
//                     onChange={(e) => setNewProjectName(e.target.value)}
//                     placeholder="Enter project name"
//                   />
//                 </div>
//                 <div className="space-y-2">
//                   <Label htmlFor="project-description">
//                     Description (optional)
//                   </Label>
//                   <Input
//                     id="project-description"
//                     value={newProjectDescription}
//                     onChange={(e) => setNewProjectDescription(e.target.value)}
//                     placeholder="Optional description"
//                   />
//                 </div>
//               </div>
//             )}

//             {/* Existing Project Selection */}
//             {saveMode === "existing" && (
//   <div className="space-y-3">
//     <Label htmlFor="project-select">Select Project *</Label>
//     {projects.length === 0 ? (
//       <div className="text-center py-4 text-gray-500">
//         <p className="text-sm">No projects available</p>
//         <p className="text-xs mt-1">Create a new project first</p>
//       </div>
//     ) : (
//       <Select value={selectedProject} onValueChange={setSelectedProject}>
//         <SelectTrigger>
//           <SelectValue placeholder="Choose a project" />
//         </SelectTrigger>
//         <SelectContent>
//           {projects.map((project) => (
//             <SelectItem key={project.id} value={project.title}>
//               <div className="flex flex-col w-full">
//                 <span className="font-medium">{project.title}</span>
//                 <span className="text-sm text-muted-foreground">
//                   {project.description}
//                 </span>
//               </div>
//             </SelectItem>
//           ))}
//         </SelectContent>
//       </Select>
//     )}
//   </div>
// )}

//             {/* Selected Sources Preview */}
//             <div className="border rounded-lg p-3 bg-gray-50">
//               <Label className="text-sm font-medium mb-2">
//                 Selected Sources:
//               </Label>
//               <div className="max-h-40 mt-2 overflow-y-auto">
//                 {webResults
//                   .filter((result) => webSelectedResults.has(result.id))
//                   .slice(0, 3)
//                   .map((result) => (
//                     <div
//                       key={result.id}
//                       className="text-xs text-gray-600"
//                     >
//                       • {result.title.length > 60 ? result.title.substring(0, 60) + "..." : result.title}
//                     </div>
//                   ))}
//                 {webSelectedResults.size > 3 && (
//                   <p className="text-xs text-gray-500">
//                     and {webSelectedResults.size - 3} more...
//                   </p>
//                 )}
//               </div>
//             </div>
//           </div>

//           <DialogFooter className="gap-2">
//             <Button
//               variant="outline"
//               onClick={handleDialogClose}
//               disabled={isSaving}
//             >
//               Cancel
//             </Button>
//             <Button
//               onClick={handleSaveConfirm}
//               disabled={!isFormValid() || isSaving}
//             >
//               {isSaving ? (
//                 <>
//                   <Loader2 className="h-4 w-4 mr-2 animate-spin" />
//                   Saving...
//                 </>
//               ) : (
//                 <>
//                   <Save className="h-4 w-4 mr-2" />
//                   Save Sources
//                 </>
//               )}
//             </Button>
//           </DialogFooter>
//         </DialogContent>
//       </Dialog>

//       {/* Results Area */}
//       <ScrollArea className="flex-1">
//         <div className="space-y-4">
//           {/* Loading State */}
//           {webIsSearching && (
//             <div className="flex flex-col justify-center items-center py-12">
//               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
//               <p className="text-muted-foreground">Searching web sources...</p>
//             </div>
//           )}

//           {/* Empty State */}
//           {webResults.length === 0 &&
//             !webIsSearching &&
//             !webQuery &&
//             !webError && (
//               <div className="text-center py-12 space-y-4">
//                 <div className="text-6xl">🌐</div>
//                 <div>
//                   <p className="text-lg font-medium text-muted-foreground">
//                     Ready to search web sources
//                   </p>
//                   <p className="text-sm text-muted-foreground mt-2">
//                     Enter keywords to find web resources and documentation
//                   </p>
//                 </div>
//               </div>
//             )}

//           {/* Results Header */}
//           {webResults.length > 0 && (
//             <div className="space-y-1 mb-4">
//               <p className="text-sm text-muted-foreground">
//                 Found {webResults.length} result
//                 {webResults.length > 1 ? "s" : ""} for &quot;{webQuery}&quot;
//               </p>
//             </div>
//           )}

//           {/* Results List */}
//           <ScrollArea className="max-h-[550px]">
//             {webResults.map((result) => (
//               <Card
//                 key={result.id}
//                 className="hover:shadow-md transition-all duration-200 mb-3"
//               >
//                 <CardContent className="p-6">
//                   <div className="flex items-start gap-4">
//                     <Checkbox
//                       checked={webSelectedResults.has(result.id)}
//                       onCheckedChange={(checked) =>
//                         handleResultSelection(result.id, checked as boolean)
//                       }
//                       className="mt-1"
//                     />

//                     <div className="flex-1 space-y-3">
//                       <div className="flex items-start justify-between gap-4">
//                         <h3 className="text-sm sm:text-lg font-semibold text-gray-900 leading-tight break-words">
//                           {result.title}
//                         </h3>
//                       </div>

//                       <div className="flex flex-col gap-2 text-xs sm:text-sm text-muted-foreground">
//                         <div className="flex items-start gap-1 min-w-0">
//                           <Globe className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0 mt-0.5" />
//                           <div className="min-w-0 flex-1">
//                             <span className="font-medium">Source: </span>
//                             <span className="break-words">{result.source}</span>
//                           </div>
//                         </div>
//                       </div>

//                       <div className="bg-gray-50 p-4 rounded-lg">
//                         <p className="text-sm text-gray-700 leading-relaxed">
//                           {result.description}
//                         </p>
//                       </div>

//                       <div className="flex items-center justify-between pt-2 border-t border-gray-100">
//                         <div className="flex gap-2">
//                           <Button
//                             variant="outline"
//                             size="sm"
//                             onClick={() => handleLinkClick(result.link)}
//                             className="text-sm"
//                           >
//                             <SquareArrowOutUpRight className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
//                             Open Source
//                           </Button>
//                           <Button
//                             variant="outline"
//                             size="sm"
//                             onClick={() => handleSaveIndividual(result.id)}
//                             className="text-sm"
//                           >
//                             <Save className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
//                             Save URL
//                           </Button>
//                         </div>

//                         <div className="text-xs text-gray-500 text-right">
//                           Result #{result.id}
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </ScrollArea>
//         </div>
//       </ScrollArea>
//     </div>
//   );
// };

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import { Globe, Search, SquareArrowOutUpRight, Save, X } from "lucide-react";
import { useSearch } from "./search-context";
import { mockData } from "./web-mock-data";
import { Project, Source } from "@/types/research-types";
import { SaveSourceDialog } from "./save-source-dialog";
import { toast } from "sonner";

interface WebSearchProps {
  projects: Project[];
  onAddSources: (sources: Omit<Source, "id">[]) => void;
}

export const WebSearch = ({ projects, onAddSources }: WebSearchProps) => {
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);

  const {
    webQuery,
    webResults,
    webSelectedResults,
    webError,
    webIsSearching,
    setWebQuery,
    setWebResults,
    setWebSelectedResults,
    setWebError,
    setWebIsSearching,
    clearWebSearch,
  } = useSearch();

  const handleWebSearch = async () => {
    if (!webQuery.trim()) return;

    setWebIsSearching(true);
    setWebError("");

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      const searchTerms = webQuery
        .toLowerCase()
        .split(" ")
        .filter((term) => term);
      const filtered = mockData.filter((item) => {
        const itemText = `${item.title} ${item.description}`.toLowerCase();
        return searchTerms.every((term) => itemText.includes(term));
      });

      setWebResults(filtered);

      if (filtered.length === 0) {
        setWebError(
          "No results found. Try different keywords or broader terms."
        );
      }
    } catch (error) {
      setWebError(
        error instanceof Error ? error.message : "An unexpected error occurred"
      );
      setWebResults([]);
    } finally {
      setWebIsSearching(false);
    }
  };

  const handleWebKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleWebSearch();
    }
  };

  const handleResultSelection = (resultId: number, checked: boolean) => {
    const newSelected = new Set(webSelectedResults);
    if (checked) {
      newSelected.add(resultId);
    } else {
      newSelected.delete(resultId);
    }
    setWebSelectedResults(newSelected);
  };

  const handleLinkClick = (link: string) => {
    window.open(link, "_blank");
  };

  const handleSaveIndividual = (resultId: number) => {
    setWebSelectedResults(new Set([resultId]));
    setIsSaveDialogOpen(true);
  };

  const handleSaveSelected = () => {
    if (webSelectedResults.size === 0) return;
    setIsSaveDialogOpen(true);
  };

  const handleClearSelection = () => {
    setWebSelectedResults(new Set());
  };

  const handleSaveConfirm = async (params: {
    saveMode: "new" | "existing";
    projectName?: string;
    projectDescription?: string;
    selectedProjectId?: string;
  }) => {
    if (webSelectedResults.size === 0) return;

    // Get selected results data
    const selectedResultsData = webResults.filter((result) =>
      webSelectedResults.has(result.id)
    );

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // สร้างแหล่งข้อมูลที่จะเพิ่ม
    const newSources = selectedResultsData.map((result) => ({
      title: result.title,
      type: "website" as const,
      url: result.link,
      project:
        params.saveMode === "new"
          ? params.projectName!
          : projects.find((p) => p.id.toString() === params.selectedProjectId)
              ?.title || "Unassigned",
      dateAdded: new Date().toISOString().split("T")[0],
      tags: [],
      status: "processed" as const,
      highlights: 0,
      notes: 0,
    }));

    // เรียกเพิ่ม source ใน global state
    onAddSources(newSources);

    // Clear selection
    setWebSelectedResults(new Set());

    console.log("Sources saved:", newSources);
    toast("Sources saved successfully!");
  };

  // Get selected items for dialog
  const selectedItems = webResults
    .filter((result) => webSelectedResults.has(result.id))
    .map((result) => ({
      id: result.id.toString(),
      title: result.title,
    }));

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            value={webQuery}
            onChange={(e) => setWebQuery(e.target.value)}
            onKeyPress={handleWebKeyPress}
            placeholder="Search web sources..."
            className="pl-10"
          />
        </div>
        <Button
          onClick={handleWebSearch}
          disabled={webIsSearching || !webQuery.trim()}
        >
          {webIsSearching ? "Searching..." : "Search"}
        </Button>
        {(webQuery || webResults.length > 0) && (
          <Button
            variant="outline"
            onClick={clearWebSearch}
            disabled={webIsSearching}
          >
            Clear
          </Button>
        )}
      </div>

      {/* Selected Results Banner */}
      {webSelectedResults.size > 0 && (
        <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <span className="text-sm text-blue-800">
            {webSelectedResults.size} result
            {webSelectedResults.size > 1 ? "s" : ""} selected
          </span>
          <div className="ml-auto flex gap-2">
            <Button size="sm" variant="outline" onClick={handleClearSelection}>
              <X className="h-4 w-4 mr-1" />
              Clear
            </Button>
            <Button size="sm" onClick={handleSaveSelected}>
              <Save className="h-4 w-4 mr-1" />
              Save Selected
            </Button>
          </div>
        </div>
      )}

      {/* Error Message */}
      {webError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 text-sm">
            <strong>Error:</strong> {webError}
          </p>
        </div>
      )}

      {/* Save Dialog */}
      <SaveSourceDialog
        isOpen={isSaveDialogOpen}
        onOpenChange={setIsSaveDialogOpen}
        selectedCount={webSelectedResults.size}
        selectedItems={selectedItems}
        projects={projects}
        onSave={handleSaveConfirm}
        title="Save Web Sources"
        itemType="source"
      />

      {/* Results Area */}
      <ScrollArea className="flex-1">
        <div className="space-y-4">
          {/* Loading State */}
          {webIsSearching && (
            <div className="flex flex-col justify-center items-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-muted-foreground">Searching web sources...</p>
            </div>
          )}

          {/* Empty State */}
          {webResults.length === 0 &&
            !webIsSearching &&
            !webQuery &&
            !webError && (
              <div className="text-center py-12 space-y-4">
                <div className="text-6xl">🌐</div>
                <div>
                  <p className="text-lg font-medium text-muted-foreground">
                    Ready to search web sources
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Enter keywords to find web resources and documentation
                  </p>
                </div>
              </div>
            )}

          {/* Results Header */}
          {webResults.length > 0 && (
            <div className="space-y-1 mb-4">
              <p className="text-sm text-muted-foreground">
                Found {webResults.length} result
                {webResults.length > 1 ? "s" : ""} for &quot;{webQuery}&quot;
              </p>
            </div>
          )}

          {/* Results List */}
          <ScrollArea className="max-h-[550px]">
            {webResults.map((result) => (
              <Card
                key={result.id}
                className="hover:shadow-md transition-all duration-200 mb-3"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Checkbox
                      checked={webSelectedResults.has(result.id)}
                      onCheckedChange={(checked) =>
                        handleResultSelection(result.id, checked as boolean)
                      }
                      className="mt-1"
                    />

                    <div className="flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-sm sm:text-lg font-semibold text-gray-900 leading-tight break-words">
                          {result.title}
                        </h3>
                      </div>

                      <div className="flex flex-col gap-2 text-xs sm:text-sm text-muted-foreground">
                        <div className="flex items-start gap-1 min-w-0">
                          <Globe className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0 mt-0.5" />
                          <div className="min-w-0 flex-1">
                            <span className="font-medium">Source: </span>
                            <span className="break-words">{result.source}</span>
                          </div>
                        </div>
                      </div>

                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {result.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleLinkClick(result.link)}
                            className="text-sm"
                          >
                            <SquareArrowOutUpRight className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                            Open Source
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleSaveIndividual(result.id)}
                            className="text-sm"
                          >
                            <Save className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                            Save URL
                          </Button>
                        </div>

                        <div className="text-xs text-gray-500 text-right">
                          Result #{result.id}
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </ScrollArea>
        </div>
      </ScrollArea>
    </div>
  );
};
