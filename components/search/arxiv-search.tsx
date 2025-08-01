import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Search,
  ExternalLink,
  Download,
  Eye,
  Calendar,
  Users,
  FileText,
  Save,
  X,
  Loader2,
} from "lucide-react";
import { useSearch } from "./search-context";
import { searchArxiv } from "./arxiv-service";
import { Project, Source } from "@/types/research-types";
import { SaveSourceDialog } from "./save-source-dialog";
import { toast } from "sonner";

interface ArxivSearchProps {
  projects: Project[];
  onAddSources: (sources: Omit<Source, "id">[]) => void;
}

export const ArxivSearch = ({ projects, onAddSources }: ArxivSearchProps) => {
  const [downloadingPapers, setDownloadingPapers] = useState(new Set());
  const [selectedPaperForDownload, setSelectedPaperForDownload] = useState<{
    pdfUrl: string;
    title: string;
    paperId: string;
    authors: string[];
  } | null>(null);
  const [isDownloadDialogOpen, setIsDownloadDialogOpen] = useState(false);
  const [isSaveDialogOpen, setIsSaveDialogOpen] = useState(false);

  const {
    arxivQuery,
    arxivResults,
    arxivSelectedPapers,
    arxivError,
    arxivLoading,
    setArxivQuery,
    setArxivResults,
    setArxivSelectedPapers,
    setArxivError,
    setArxivLoading,
    clearArxivSearch,
  } = useSearch();

  const handleArxivSearch = async () => {
    if (!arxivQuery.trim()) return;

    setArxivLoading(true);
    setArxivError("");

    try {
      const papers = await searchArxiv(arxivQuery);
      setArxivResults(papers);

      if (papers.length === 0) {
        setArxivError(
          "No papers found. Try different keywords or broader terms."
        );
      }
    } catch (error) {
      setArxivError(
        error instanceof Error ? error.message : "An unexpected error occurred"
      );
      setArxivResults([]);
    } finally {
      setArxivLoading(false);
    }
  };

  const handleArxivKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleArxivSearch();
    }
  };

  const handlePaperSelection = (paperId: string, checked: boolean) => {
    const newSelected = new Set(arxivSelectedPapers);
    if (checked) {
      newSelected.add(paperId);
    } else {
      newSelected.delete(paperId);
    }
    setArxivSelectedPapers(newSelected);
  };

  const handleLinkClick = (link: string) => {
    window.open(link, "_blank");
  };

  const handleViewPDF = (pdfUrl: string) => {
    window.open(pdfUrl, "_blank");
  };

  const handleSaveIndividual = (paperId: string) => {
    setArxivSelectedPapers(new Set([paperId]));
    setIsSaveDialogOpen(true);
  };

  const handleSaveSelected = () => {
    if (arxivSelectedPapers.size === 0) return;
    setIsSaveDialogOpen(true);
  };

  const handleClearSelection = () => {
    setArxivSelectedPapers(new Set());
  };

  const handleSavePaperConfirm = async (params: {
    saveMode: "new" | "existing";
    projectName?: string;
    projectDescription?: string;
    selectedProjectId?: string;
  }) => {
    if (arxivSelectedPapers.size === 0) return;

    // Get selected papers data
    const selectedPapersData = arxivResults.filter((paper) =>
      arxivSelectedPapers.has(paper.id)
    );

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newSources = selectedPapersData.map((paper) => ({
      title: paper.title,
      type: "pdf" as const,
      url: paper.pdf_link || paper.link,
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

    onAddSources(newSources);

    // Clear selection
    setArxivSelectedPapers(new Set());

    console.log("Papers saved:", newSources);
    toast("Papers saved successfully!");
  };

  const handleDownloadDialogOpen = (
    pdfUrl: string,
    title: string,
    paperId: string,
    authors: string[]
  ) => {
    setSelectedPaperForDownload({ pdfUrl, title, paperId, authors });
    setIsDownloadDialogOpen(true);
  };

  const handleConfirmDownload = async () => {
    if (!selectedPaperForDownload) return;

    const { pdfUrl, title, paperId } = selectedPaperForDownload;
    setIsDownloadDialogOpen(false);

    // Start download state
    setDownloadingPapers((prev) => new Set(prev).add(paperId));

    try {
      // Create a clean filename
      const cleanTitle = title
        .replace(/[^a-z0-9\s]/gi, "") // Remove special characters
        .replace(/\s+/g, "_") // Replace spaces with underscores
        .toLowerCase()
        .substring(0, 100); // Limit length

      const filename = `${cleanTitle}.pdf`;

      // Fetch the PDF
      const response = await fetch(pdfUrl, {
        method: "GET",
        headers: {
          Accept: "application/pdf",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to download: ${response.statusText}`);
      }

      // Create blob from response
      const blob = await response.blob();

      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;

      // Trigger download
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      // Fallback to opening in new tab
      window.open(pdfUrl, "_blank");
    } finally {
      // End download state
      setDownloadingPapers((prev) => {
        const newSet = new Set(prev);
        newSet.delete(paperId);
        return newSet;
      });
      setSelectedPaperForDownload(null);
    }
  };

  const handleCancelDownload = () => {
    setIsDownloadDialogOpen(false);
    setSelectedPaperForDownload(null);
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "Unknown Date";
    }
  };

  const formatAuthors = (authors: string[]) => {
    if (authors.length === 0) return "Unknown Authors";
    if (authors.length <= 3) return authors.join(", ");
    return `${authors.slice(0, 3).join(", ")} et al.`;
  };

  // Get selected items for dialog
  const selectedItems = arxivResults
    .filter((result) => arxivSelectedPapers.has(result.id))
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
            placeholder="Search papers (e.g., machine learning, quantum computing)"
            value={arxivQuery}
            onChange={(e) => setArxivQuery(e.target.value)}
            onKeyPress={handleArxivKeyPress}
            className="pl-10"
          />
        </div>

        <Button
          onClick={handleArxivSearch}
          disabled={arxivLoading || !arxivQuery.trim()}
        >
          {arxivLoading ? "Searching..." : "Search"}
        </Button>
        {(arxivQuery || arxivResults.length > 0) && (
          <Button
            variant="outline"
            onClick={clearArxivSearch}
            disabled={arxivLoading}
          >
            Clear
          </Button>
        )}
      </div>

      {/* Selected Papers Banner */}
      {arxivSelectedPapers.size > 0 && (
        <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <span className="text-sm text-blue-800">
            {arxivSelectedPapers.size} paper
            {arxivSelectedPapers.size > 1 ? "s" : ""} selected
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
      {arxivError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 text-sm">
            <strong>Error:</strong> {arxivError}
          </p>
        </div>
      )}

      {/* Save Dialog */}
      <SaveSourceDialog
        isOpen={isSaveDialogOpen}
        onOpenChange={setIsSaveDialogOpen}
        selectedCount={arxivSelectedPapers.size}
        selectedItems={selectedItems}
        projects={projects}
        onSave={handleSavePaperConfirm}
        title="Save Web Sources"
        itemType="source"
      />

      {/* Download Confirmation Dialog */}
      <Dialog
        open={isDownloadDialogOpen}
        onOpenChange={setIsDownloadDialogOpen}
      >
        <DialogContent className="sm:max-w-[525px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Download className="h-5 w-5" />
              Download PDF
            </DialogTitle>
            <DialogDescription>
              Do you want to download this paper?
            </DialogDescription>
          </DialogHeader>

          {selectedPaperForDownload && (
            <div className="space-y-4 py-4">
              <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                <div className="flex items-start gap-2">
                  <FileText className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="space-y-1 min-w-0 flex-1">
                    <h4 className="font-medium text-sm leading-tight">
                      {selectedPaperForDownload.title}
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      {formatAuthors(selectedPaperForDownload.authors)}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                  <div>
                    <span className="font-medium">File Type:</span> PDF
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg">
                <p className="text-xs text-blue-800">
                  <strong>Note:</strong> The download will start immediately
                  after confirmation. The file will be saved to your Downloads
                  folder.
                </p>
              </div>
            </div>
          )}

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={handleCancelDownload}>
              Cancel
            </Button>
            <Button onClick={handleConfirmDownload}>
              <Download className="h-4 w-4 mr-1" />
              Download
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Results Area */}
      <ScrollArea className="flex-1">
        <div className="space-y-4">
          {/* Loading State */}
          {arxivLoading && (
            <div className="flex flex-col justify-center items-center py-8 sm:py-12">
              <div className="animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-muted-foreground text-sm sm:text-base text-center px-4">
                Searching arXiv database...
              </p>
            </div>
          )}

          {/* Empty State */}
          {arxivResults.length === 0 &&
            !arxivLoading &&
            !arxivQuery &&
            !arxivError && (
              <div className="text-center py-8 sm:py-12 space-y-4 px-4">
                <div className="text-4xl sm:text-6xl">📚</div>
                <div>
                  <p className="text-base sm:text-lg font-medium text-muted-foreground">
                    Ready to search academic papers
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-2">
                    Enter keywords to find papers from arXiv repository
                  </p>
                </div>
              </div>
            )}

          {/* Results Header */}
          {arxivResults.length > 0 && (
            <div className="space-y-1 mb-4 px-1">
              <p className="text-xs sm:text-sm text-muted-foreground">
                Found {arxivResults.length} paper
                {arxivResults.length > 1 ? "s" : ""} for &quot;{arxivQuery}
                &quot;
              </p>
            </div>
          )}

          {/* Results List */}
          <ScrollArea className="max-h-[400px] sm:max-h-[550px]">
            <div className="space-y-3 pr-2">
              {arxivResults.map((paper, idx) => (
                <Card
                  key={paper.id || idx}
                  className="hover:shadow-md transition-all duration-200 overflow-hidden"
                >
                  <CardContent className="p-3 sm:p-6">
                    <div className="flex items-start gap-2 sm:gap-4">
                      {/* Checkbox */}
                      <Checkbox
                        checked={arxivSelectedPapers.has(paper.id)}
                        onCheckedChange={(checked) =>
                          handlePaperSelection(paper.id, checked as boolean)
                        }
                        className="mt-1 flex-shrink-0"
                      />

                      {/* Paper Content */}
                      <div className="flex-1 space-y-2 sm:space-y-3 min-w-0 overflow-hidden">
                        {/* Title and Badges */}
                        <div className="flex flex-col gap-2">
                          <h3 className="text-sm sm:text-lg font-semibold text-gray-900 leading-tight break-words">
                            {paper.title}
                          </h3>
                          <div className="flex gap-1 sm:gap-2 flex-wrap">
                            <Badge
                              variant="secondary"
                              className="text-xs whitespace-nowrap"
                            >
                              arXiv
                            </Badge>
                            {paper.id && (
                              <Badge
                                variant="outline"
                                className="text-xs whitespace-nowrap"
                              >
                                {paper.id}
                              </Badge>
                            )}
                          </div>
                        </div>

                        {/* Authors and Date */}
                        <div className="flex flex-col gap-2 text-xs sm:text-sm text-muted-foreground">
                          <div className="flex items-start gap-1 min-w-0">
                            <Users className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0 mt-0.5" />
                            <div className="min-w-0 flex-1">
                              <span className="font-medium">Authors: </span>
                              <span className="break-words">
                                {formatAuthors(paper.authors)}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
                            <span className="font-medium">Published: </span>
                            <span className="whitespace-nowrap">
                              {formatDate(paper.published)}
                            </span>
                          </div>
                        </div>

                        {/* Abstract */}
                        <div className="bg-gray-50 p-3 sm:p-4 rounded-lg overflow-hidden">
                          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed break-words">
                            {paper.summary.length > 300
                              ? `${paper.summary.substring(0, 300)}...`
                              : paper.summary}
                          </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3 pt-2 border-t border-gray-100">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
                            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 flex-wrap">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleLinkClick(paper.link)}
                                className="text-xs sm:text-sm justify-start w-full sm:w-auto"
                              >
                                <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                Open Source
                              </Button>

                              {paper.pdf_link && (
                                <>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      handleViewPDF(paper.pdf_link!)
                                    }
                                    className="text-xs sm:text-sm justify-start w-full sm:w-auto"
                                  >
                                    <Eye className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                    View PDF
                                  </Button>

                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() =>
                                      handleDownloadDialogOpen(
                                        paper.pdf_link!,
                                        paper.title,
                                        paper.id,
                                        paper.authors
                                      )
                                    }
                                    disabled={downloadingPapers.has(paper.id)}
                                    className="text-xs sm:text-sm justify-start w-full sm:w-auto"
                                  >
                                    {downloadingPapers.has(paper.id) ? (
                                      <>
                                        <Loader2 className="h-3 w-3 sm:h-4 sm:w-4 mr-1 animate-spin" />
                                        Downloading...
                                      </>
                                    ) : (
                                      <>
                                        <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                        Download PDF
                                      </>
                                    )}
                                  </Button>
                                </>
                              )}
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleSaveIndividual(paper.id)}
                                className="text-xs sm:text-sm w-full sm:w-auto"
                              >
                                <Save className="h-3 w-3 sm:h-4 sm:w-4 mr-1" />
                                Save Paper
                              </Button>
                            </div>
                          </div>

                          <div className="text-xs text-gray-500 text-right">
                            Paper #{idx + 1}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      </ScrollArea>
    </div>
  );
};

export default ArxivSearch;
