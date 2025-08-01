// components/session/Dashboard.tsx
import React from "react";
import {
  FolderOpen,
  FileText,
  Edit3,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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

interface Source {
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

interface Note {
  id: number;
  title: string;
  content: string;
  project: string;
  created: string;
  tags: string[];
  linkedSources: number[];
}

interface DashboardProps {
  projects: Project[];
  sources: Source[];
  notes: Note[];
  onProjectSelect: (project: Project) => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  projects,
  sources,
  notes,
  onProjectSelect,
}) => {
  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Projects</p>
                <p className="text-3xl font-bold">
                  {projects.filter((p) => p.status === "active").length}
                </p>
              </div>
              <FolderOpen className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Sources</p>
                <p className="text-3xl font-bold">{sources.length}</p>
              </div>
              <FileText className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Research Notes</p>
                <p className="text-3xl font-bold">{notes.length}</p>
              </div>
              <Edit3 className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Processed Today</p>
                <p className="text-3xl font-bold">7</p>
              </div>
              <Calendar className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Projects */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Projects</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer"
                onClick={() => onProjectSelect(project)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold">{project.title}</h3>
                    <Badge
                      variant={
                        project.status === "active" ? "default" : "secondary"
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span>{project.sources} sources</span>
                    <span>{project.notes} notes</span>
                    <span>Created: {project.created}</span>
                  </div>
                  <div className="flex gap-1 mt-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-gray-400" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;