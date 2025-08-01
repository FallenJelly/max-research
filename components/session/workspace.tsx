// // components/session/Workspace.tsx
// import React, { useRef } from "react";
// import {
//   Upload,
//   Link,
//   FileText,
//   Globe,
//   File,
//   Eye,
//   Edit3,
//   Trash2,
//   MoreVertical,
// } from "lucide-react";
// import { Card, CardContent } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { Project, Source } from "../research-app";
// import { ScrollArea } from "../ui/scroll-area";
// import { Input } from "../ui/input";

// interface WorkspaceProps {
//   sources: Source[];
//   projects: Project[];
//   selectedFilter: string;
//   filteredSources: Source[];
//   onFilterChange: (filter: string) => void;
//   onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
// }

// const Workspace: React.FC<WorkspaceProps> = ({
//   sources,
//   projects,
//   selectedFilter,
//   filteredSources,
//   onFilterChange,
//   onFileUpload,
// }) => {
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   return (
//     <div className="space-y-4 sm:space-y-6 p-4 sm:p-6">
//       {/* Source Management Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
//         <h2 className="text-xl sm:text-2xl font-bold">Source Management</h2>

//         {/* Desktop Actions */}
//         <div className="hidden sm:flex gap-2">
//           <Select value={selectedFilter} onValueChange={onFilterChange}>
//             <SelectTrigger className="w-32">
//               <SelectValue />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Types</SelectItem>
//               <SelectItem value="pdf">PDF</SelectItem>
//               <SelectItem value="website">Website</SelectItem>
//               <SelectItem value="doc">Document</SelectItem>
//             </SelectContent>
//           </Select>
//           <Button onClick={() => fileInputRef.current?.click()}>
//             <Upload className="h-4 w-4 mr-2" />
//             Upload File
//           </Button>
//           <Button variant="outline">
//             <Link className="h-4 w-4 mr-2" />
//             Add URL
//           </Button>
//         </div>

//         {/* Mobile Actions */}
//         <div className="flex sm:hidden gap-2">
//           <Select value={selectedFilter} onValueChange={onFilterChange}>
//             <SelectTrigger className="flex-1 min-w-0">
//               <SelectValue />
//             </SelectTrigger>
//             <SelectContent>
//               <SelectItem value="all">All Types</SelectItem>
//               <SelectItem value="pdf">PDF</SelectItem>
//               <SelectItem value="website">Website</SelectItem>
//               <SelectItem value="doc">Document</SelectItem>
//             </SelectContent>
//           </Select>
//           <Button
//             size="sm"
//             onClick={() => fileInputRef.current?.click()}
//             className="shrink-0"
//           >
//             <Upload className="h-4 w-4" />
//           </Button>
//           <Button variant="outline" size="sm" className="shrink-0">
//             <Link className="h-4 w-4" />
//           </Button>
//         </div>
//       </div>

//       <Input
//         ref={fileInputRef}
//         type="file"
//         className="hidden"
//         accept=".pdf,.doc,.docx"
//         onChange={onFileUpload}
//       />

//       {/* Sources Grid */}
//       <ScrollArea className="h-[650px]">
//         <div className="grid gap-2 sm:gap-3">
//           {filteredSources.map((source) => (
//             <Card
//               key={source.id}
//               className="hover:shadow-md transition-shadow overflow-hidden"
//             >
//               <CardContent className="p-4 sm:p-6">
//                 <div className="flex flex-col gap-4">
//                   {/* Top Row - Title, Icon, Badge, Actions */}
//                   <div className="flex items-start justify-between gap-3">
//                     <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
//                       {source.type === "pdf" && (
//                         <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 shrink-0" />
//                       )}
//                       {source.type === "website" && (
//                         <Globe className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 shrink-0" />
//                       )}
//                       {source.type === "doc" && (
//                         <File className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 shrink-0" />
//                       )}
//                       <div className="min-w-0 flex-1">
//                         <h3 className="font-semibold text-sm sm:text-base truncate mb-1">
//                           {source.project}
//                         </h3>
//                         <p className="text-xs sm:text-sm text-gray-600 truncate">
//                           {source.title}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-center gap-2 shrink-0">
//                       <Badge
//                         variant={
//                           source.status === "processed"
//                             ? "default"
//                             : "secondary"
//                         }
//                         className="text-xs"
//                       >
//                         {source.status}
//                       </Badge>

//                       {/* Actions */}
//                       <div className="hidden sm:flex gap-1">
//                         <Button variant="ghost" size="sm">
//                           <Eye className="h-4 w-4" />
//                         </Button>
//                         <Button variant="ghost" size="sm">
//                           <Edit3 className="h-4 w-4" />
//                         </Button>
//                         <Button variant="ghost" size="sm">
//                           <Trash2 className="h-4 w-4" />
//                         </Button>
//                       </div>

//                       {/* Mobile Actions Dropdown */}
//                       <div className="sm:hidden">
//                         <DropdownMenu>
//                           <DropdownMenuTrigger asChild>
//                             <Button variant="ghost" size="sm">
//                               <MoreVertical className="h-4 w-4" />
//                             </Button>
//                           </DropdownMenuTrigger>
//                           <DropdownMenuContent align="end">
//                             <DropdownMenuItem>
//                               <Eye className="h-4 w-4 mr-2" />
//                               View
//                             </DropdownMenuItem>
//                             <DropdownMenuItem>
//                               <Edit3 className="h-4 w-4 mr-2" />
//                               Edit
//                             </DropdownMenuItem>
//                             <DropdownMenuItem className="text-red-600">
//                               <Trash2 className="h-4 w-4 mr-2" />
//                               Delete
//                             </DropdownMenuItem>
//                           </DropdownMenuContent>
//                         </DropdownMenu>
//                       </div>
//                     </div>
//                   </div>

//                   {/* Bottom Row - Stats and Tags */}
//                   <div className="space-y-2">
//                     {/* Stats */}
//                     <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
//                       <span className="shrink-0">
//                         Added: {source.dateAdded}
//                       </span>
//                       <span className="shrink-0">
//                         {source.highlights} highlights
//                       </span>
//                       <span className="shrink-0">{source.notes} notes</span>
//                     </div>

//                     {/* Tags - Scrollable horizontally */}
//                     {source.tags.length > 0 && (
//                       <div className="flex gap-1 overflow-x-auto pb-1 -mb-1 scrollbar-hide">
//                         <div className="flex gap-1">
//                           {source.tags.map((tag) => (
//                             <Badge
//                               key={tag}
//                               variant="outline"
//                               className="text-xs shrink-0 whitespace-nowrap"
//                             >
//                               {tag}
//                             </Badge>
//                           ))}
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               </CardContent>
//             </Card>
//           ))}
//         </div>
//       </ScrollArea>

//       {/* Empty State */}
//       {filteredSources.length === 0 && (
//         <div className="text-center py-8 sm:py-12 px-4">
//           <div className="text-gray-400 mb-4">
//             <FileText className="h-12 w-12 sm:h-16 sm:w-16 mx-auto" />
//           </div>
//           <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-2">
//             No sources found
//           </h3>
//           <p className="text-sm sm:text-base text-gray-500 mb-4 max-w-md mx-auto">
//             Get started by uploading a file or adding a URL
//           </p>
//           <div className="flex flex-col sm:flex-row gap-2 justify-center max-w-xs sm:max-w-none mx-auto">
//             <Button
//               onClick={() => fileInputRef.current?.click()}
//               className="w-full sm:w-auto"
//             >
//               <Upload className="h-4 w-4 mr-2" />
//               Upload File
//             </Button>
//             <Button variant="outline" className="w-full sm:w-auto">
//               <Link className="h-4 w-4 mr-2" />
//               Add URL
//             </Button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default Workspace;

// components/session/Workspace.tsx
"use client";
import React, { useRef, useState } from "react";
import {
  Upload,
  Link,
  FileText,
  Globe,
  File,
  Eye,
  Edit3,
  Trash2,
  MoreVertical,
  Search,
  Filter,
  FolderOpen,
  Plus,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Project, Source } from "@/types/research-types";
import { ScrollArea } from "../ui/scroll-area";
import { Input } from "../ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { useRouter } from "next/navigation";

interface WorkspaceProps {
  sources: Source[];
  projects: Project[];
  selectedFilter: string;
  filteredSources: Source[];
  onFilterChange: (filter: string) => void;
  onFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onDeleteSource: (sourceId: string) => void;
  // onEditSource: (sourceId: string) => void;
}

const Workspace: React.FC<WorkspaceProps> = ({
  sources,
  projects,
  selectedFilter,
  filteredSources,
  onFilterChange,
  onFileUpload,
  onDeleteSource,
  // onEditSource,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [sourceToDelete, setSourceToDelete] = useState<Source | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteClick = (source: Source) => {
    setSourceToDelete(source);
    setIsDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!sourceToDelete) return;

    setIsDeleting(true);

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Convert id to string if it's a number
      const sourceId =
        typeof sourceToDelete.id === "number"
          ? sourceToDelete.id.toString()
          : sourceToDelete.id;

      onDeleteSource(sourceId);
      setIsDeleteDialogOpen(false);
      setSourceToDelete(null);
    } catch (error) {
      console.error("Failed to delete source:", error);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setIsDeleteDialogOpen(false);
    setSourceToDelete(null);
  };

  const router = useRouter();

  const handleEditClick = (source: Source) => {
    const sourceId = source.id.toString(); // หรือ slug ถ้ามี
    router.push(`/workspace/source/${sourceId}`);
    console.log(sourceId)
  };

  const getSourceIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return (
          <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 shrink-0" />
        );
      case "website":
        return (
          <Globe className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 shrink-0" />
        );
      case "doc":
        return (
          <File className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 shrink-0" />
        );
      default:
        return (
          <File className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 shrink-0" />
        );
    }
  };
  // Different empty states based on conditions
  const renderEmptyState = () => {
    // No sources at all (first time user)
    if (sources.length === 0) {
      return (
        <div className="text-center py-12 sm:py-16 px-4">
          <div className="text-gray-300 mb-6">
            <FolderOpen className="h-16 w-16 sm:h-20 sm:w-20 mx-auto" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">
            Welcome to Your Research Workspace
          </h3>
          <p className="text-sm sm:text-base text-gray-500 mb-6 max-w-md mx-auto">
            Start building your research collection by uploading documents or
            adding web sources
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-xs sm:max-w-none mx-auto">
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="w-full sm:w-auto"
              size="lg"
            >
              <Upload className="h-4 w-4 mr-2" />
              Upload Your First File
            </Button>
            <Button variant="outline" className="w-full sm:w-auto" size="lg">
              <Link className="h-4 w-4 mr-2" />
              Add Web Source
            </Button>
          </div>
          <div className="mt-8 text-xs text-gray-400">
            Supported formats: PDF, DOC, DOCX, and web URLs
          </div>
        </div>
      );
    }

    // Filtered results (sources exist but filter shows nothing)
    if (sources.length > 0 && filteredSources.length === 0) {
      return (
        <div className="text-center py-12 sm:py-16 px-4">
          <div className="text-gray-300 mb-6">
            <Search className="h-12 w-12 sm:h-16 sm:w-16 mx-auto" />
          </div>
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">
            No sources match your filter
          </h3>
          <p className="text-sm sm:text-base text-gray-500 mb-6 max-w-md mx-auto">
            Try adjusting your filter or add new sources of type &quot;
            {selectedFilter}&quot;
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-xs sm:max-w-none mx-auto">
            <Button
              onClick={() => onFilterChange("all")}
              variant="outline"
              className="w-full sm:w-auto"
            >
              <Filter className="h-4 w-4 mr-2" />
              Clear Filter
            </Button>
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="w-full sm:w-auto"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Source
            </Button>
          </div>
          <div className="mt-6 text-xs text-gray-400">
            You have {sources.length} sources in total
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="space-y-4 sm:space-y-6 p-4 sm:p-6">
      {/* Source Management Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">Source Management</h2>
          {sources.length > 0 && (
            <p className="text-sm text-gray-500 mt-1">
              {filteredSources.length} of {sources.length} sources
              {selectedFilter !== "all" && (
                <span className="ml-1">• Filtered by {selectedFilter}</span>
              )}
            </p>
          )}
        </div>

        {/* Desktop Actions */}
        <div className="hidden sm:flex gap-2">
          <Select value={selectedFilter} onValueChange={onFilterChange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="pdf">PDF</SelectItem>
              <SelectItem value="website">Website</SelectItem>
              <SelectItem value="doc">Document</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={() => fileInputRef.current?.click()}>
            <Upload className="h-4 w-4 mr-2" />
            Upload File
          </Button>
          <Button variant="outline">
            <Link className="h-4 w-4 mr-2" />
            Add URL
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex sm:hidden gap-2">
          <Select value={selectedFilter} onValueChange={onFilterChange}>
            <SelectTrigger className="flex-1 min-w-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="pdf">PDF</SelectItem>
              <SelectItem value="website">Website</SelectItem>
              <SelectItem value="doc">Document</SelectItem>
            </SelectContent>
          </Select>
          <Button
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="shrink-0"
          >
            <Upload className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="shrink-0">
            <Link className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx"
        onChange={onFileUpload}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Trash2 className="h-5 w-5 text-red-500" />
              Delete Source
            </DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this source? This action cannot be
              undone.
            </DialogDescription>
          </DialogHeader>

          {sourceToDelete && (
            <div className="space-y-4 py-4">
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div className="flex items-start gap-2">
                  {getSourceIcon(sourceToDelete.type)}
                  <div className="space-y-1 min-w-0 flex-1">
                    <h4 className="font-medium text-sm leading-tight">
                      {sourceToDelete.project}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Project: {sourceToDelete.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Added: {sourceToDelete.dateAdded}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                  <div>
                    <span className="font-medium">Type: </span>
                    {sourceToDelete.type.toUpperCase()}
                  </div>
                  <div>
                    <span className="font-medium">Status: </span>
                    {sourceToDelete.status.toUpperCase()}
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-3 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="h-4 w-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-red-800">
                    <strong>Warning:</strong> This will permanently delete the
                    source and all associated data including highlights (
                    {sourceToDelete.highlights}) and notes (
                    {sourceToDelete.notes}). This action cannot be undone.
                  </p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={handleDeleteCancel}
              disabled={isDeleting}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Deleting...
                </>
              ) : (
                <>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete Source
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      {/* Sources Grid or Empty State */}
      {filteredSources.length > 0 ? (
        <ScrollArea className="h-[650px]">
          <div className="grid gap-2 sm:gap-3">
            {filteredSources.map((source) => (
              <Card
                key={source.id}
                className="hover:shadow-md transition-shadow overflow-hidden"
              >
                <CardContent className="p-4 sm:p-6">
                  <div className="flex flex-col gap-4">
                    {/* Top Row - Title, Icon, Badge, Actions */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                        {source.type === "pdf" && (
                          <FileText className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 shrink-0" />
                        )}
                        {source.type === "website" && (
                          <Globe className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 shrink-0" />
                        )}
                        {source.type === "doc" && (
                          <File className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 shrink-0" />
                        )}
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-sm sm:text-base truncate mb-1">
                            {source.project}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 truncate">
                            {source.title}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <Badge
                          variant={
                            source.status === "processed"
                              ? "default"
                              : "secondary"
                          }
                          className="text-xs"
                        >
                          {source.status}
                        </Badge>

                        {/* Actions */}
                        <div className="hidden sm:flex gap-1">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditClick(source)}
                          >
                            <Edit3 className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteClick(source)}
                          >
                            <Trash2 className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>

                        {/* Mobile Actions Dropdown */}
                        <div className="sm:hidden">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreVertical className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>
                                <Eye className="h-4 w-4 mr-2" />
                                View
                              </DropdownMenuItem>
                              <DropdownMenuItem>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleEditClick(source)}
                                >
                                  <Edit3 className="h-4 w-4 mr-2" />
                                  Edit
                                </Button>
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleDeleteClick(source)}
                                >
                                  <Trash2 className="h-4 w-4 mr-2" />
                                  Delete
                                </Button>
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Row - Stats and Tags */}
                    <div className="space-y-2">
                      {/* Stats */}
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-gray-500">
                        <span className="shrink-0">
                          Added: {source.dateAdded}
                        </span>
                        <span className="shrink-0">
                          {source.highlights} highlights
                        </span>
                        <span className="shrink-0">{source.notes} notes</span>
                      </div>

                      {/* Tags - Scrollable horizontally */}
                      {source.tags.length > 0 && (
                        <div className="flex gap-1 overflow-x-auto pb-1 -mb-1 scrollbar-hide">
                          <div className="flex gap-1">
                            {source.tags.map((tag) => (
                              <Badge
                                key={tag}
                                variant="outline"
                                className="text-xs shrink-0 whitespace-nowrap"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      ) : (
        renderEmptyState()
      )}
    </div>
  );
};

export default Workspace;
