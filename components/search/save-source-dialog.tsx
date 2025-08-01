import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Save, Loader2 } from "lucide-react";
import { Project, Source } from "@/types/research-types";

interface SaveSourceDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  selectedCount: number;
  selectedItems: Array<{ title: string; id: string }>;
  projects: Project[];
  onSave: (params: {
    saveMode: "new" | "existing";
    projectName?: string;
    projectDescription?: string;
    selectedProjectId?: string;
  }) => Promise<void>;
  title?: string;
  description?: string;
  itemType?: "source" | "paper";
}

export const SaveSourceDialog: React.FC<SaveSourceDialogProps> = ({
  isOpen,
  onOpenChange,
  selectedCount,
  selectedItems,
  projects,
  onSave,
  title,
  description,
  itemType,
}) => {
  const [saveMode, setSaveMode] = useState<"new" | "existing">("new");
  const [newProjectName, setNewProjectName] = useState("");
  const [newProjectDescription, setNewProjectDescription] = useState("");
  const [selectedProject, setSelectedProject] = useState<string>("");
  const [isSaving, setIsSaving] = useState(false);

  const resetForm = () => {
    setSaveMode("new");
    setNewProjectName("");
    setNewProjectDescription("");
    setSelectedProject("");
  };

  const handleDialogClose = () => {
    if (!isSaving) {
      onOpenChange(false);
      resetForm();
    }
  };

  const handleSaveConfirm = async () => {
    if (!isFormValid()) return;

    setIsSaving(true);
    try {
      await onSave({
        saveMode,
        projectName: saveMode === "new" ? newProjectName : undefined,
        projectDescription: saveMode === "new" ? newProjectDescription : undefined,
        selectedProjectId: saveMode === "existing" ? selectedProject : undefined,
      });
      
      // Reset form and close dialog
      resetForm();
      onOpenChange(false);
    } catch (error) {
      console.error("Save failed:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const isFormValid = () => {
    if (saveMode === "new") {
      return newProjectName.trim().length > 0;
    } else {
      return selectedProject.length > 0;
    }
  };

  const defaultDescription = `Save ${selectedCount} selected ${itemType}${selectedCount > 1 ? "s" : ""} to your workspace`;

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogClose}>
      <DialogContent className="max-w-[300px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Save className="h-5 w-5" />
            {title}
          </DialogTitle>
          <DialogDescription>
            {description || defaultDescription}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Save Mode Selection */}
          <div className="space-y-3">
            <Label>Choose how to save:</Label>
            <div className="flex flex-col space-y-2">
              <Label
                htmlFor="new-project"
                className="flex items-center gap-2 cursor-pointer"
              >
                <Input
                  type="radio"
                  id="new-project"
                  name="save-mode"
                  value="new"
                  checked={saveMode === "new"}
                  onChange={(e) =>
                    setSaveMode(e.target.value as "new" | "existing")
                  }
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm">Create new project</span>
              </Label>
              <Label
                htmlFor="existing-project"
                className="flex items-center gap-2 cursor-pointer"
              >
                <Input
                  type="radio"
                  id="existing-project"
                  name="save-mode"
                  value="existing"
                  checked={saveMode === "existing"}
                  onChange={(e) =>
                    setSaveMode(e.target.value as "new" | "existing")
                  }
                  className="w-4 h-4 text-blue-600"
                />
                <span className="text-sm">Add to existing project</span>
              </Label>
            </div>
          </div>

          {/* New Project Form */}
          {saveMode === "new" && (
            <div className="space-y-3">
              <div className="space-y-2">
                <Label htmlFor="project-name">Project Name *</Label>
                <Input
                  id="project-name"
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="Enter project name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="project-description">
                  Description (optional)
                </Label>
                <Input
                  id="project-description"
                  value={newProjectDescription}
                  onChange={(e) => setNewProjectDescription(e.target.value)}
                  placeholder="Optional description"
                />
              </div>
            </div>
          )}

          {/* Existing Project Selection */}
          {saveMode === "existing" && (
            <div className="space-y-3">
              <Label htmlFor="project-select">Select Project *</Label>
              {projects.length === 0 ? (
                <div className="text-center py-4 text-gray-500">
                  <p className="text-sm">No projects available</p>
                  <p className="text-xs mt-1">Create a new project first</p>
                </div>
              ) : (
                <Select value={selectedProject} onValueChange={setSelectedProject}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a project" />
                  </SelectTrigger>
                  <SelectContent>
                    {projects.map((project) => (
                      <SelectItem key={project.id} value={project.id.toString()}>
                        <div className="flex flex-col w-full">
                          <span className="font-medium">{project.title}</span>
                          <span className="text-sm text-muted-foreground">
                            {project.description}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>
          )}

          {/* Selected Items Preview */}
          <div className="border rounded-lg p-3 bg-gray-50">
            <Label className="text-sm font-medium mb-2">
              Selected {itemType === "paper" ? "Papers" : "Sources"}:
            </Label>
            <div className="max-h-40 mt-2 overflow-y-auto">
              {selectedItems.slice(0, 3).map((item) => (
                <div key={item.id} className="text-xs text-gray-600">
                  • {item.title.length > 60 ? item.title.substring(0, 60) + "..." : item.title}
                </div>
              ))}
              {selectedItems.length > 3 && (
                <p className="text-xs text-gray-500">
                  and {selectedItems.length - 3} more...
                </p>
              )}
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={handleDialogClose}
            disabled={isSaving}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveConfirm}
            disabled={!isFormValid() || isSaving}
          >
            {isSaving ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save {itemType === "paper" ? "Papers" : "Sources"}
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};