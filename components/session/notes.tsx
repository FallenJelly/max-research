// components/session/Notes.tsx
import React from "react";
import { Plus, Edit3, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Editor from "@/components/editor/editor";

interface Note {
  id: number;
  title: string;
  content: string;
  project: string;
  created: string;
  tags: string[];
  linkedSources: number[];
}

interface Project {
  id: number;
  title: string;
  description: string;
  status: "active" | "completed";
  created: string;
  tags: string[];
  sources: number;
  notes: number;
}

interface NotesProps {
  notes: Note[];
  showEditor: boolean;
  currentNote: {
    title: string;
    content: string;
    tags: string[];
  };
  currentProject: Project | null;
  onShowEditor: (show: boolean) => void;
  onSaveNote: () => void;
  onNoteChange: (note: { title: string; content: string; tags: string[] }) => void;
}

const Notes: React.FC<NotesProps> = ({
  notes,
  showEditor,
  currentNote,
  currentProject,
  onShowEditor,
  onSaveNote,
  onNoteChange,
}) => {
  return (
    <div className="space-y-6">
      {/* Notes Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Research Notes</h2>
        <Button onClick={() => onShowEditor(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Note
        </Button>
      </div>

      {/* Note Editor Modal */}
      {showEditor && (
        <Card className="border-2 border-blue-200">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Create New Note</CardTitle>
              <div className="flex gap-2">
                <Button onClick={onSaveNote}>Save</Button>
                <Button variant="outline" onClick={() => onShowEditor(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Note title..."
              value={currentNote.title}
              onChange={(e) =>
                onNoteChange({ ...currentNote, title: e.target.value })
              }
            />
            <Editor />
            <Input
              placeholder="Tags (comma separated)..."
              onChange={(e) =>
                onNoteChange({
                  ...currentNote,
                  tags: e.target.value.split(",").map((t) => t.trim()),
                })
              }
            />
          </CardContent>
        </Card>
      )}

      {/* Notes List */}
      <div className="grid gap-4">
        {notes.map((note) => (
          <Card key={note.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{note.title}</CardTitle>
                  <p className="text-sm text-gray-500 mt-1">
                    {note.project} • {note.created}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm">
                    <Edit3 className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-3">
                {note.content.substring(0, 200)}...
              </p>
              <div className="flex gap-1">
                {note.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Notes;