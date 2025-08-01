"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, FileText } from "lucide-react";

import ArxivSearch from "./arxiv-search";
import { WebSearch } from "./web-search";
import { Project, Source } from "@/types/research-types";

interface IntegratedSearchPanelProps {
  projects: Project[];
  addSources: (newSources: Omit<Source, "id">[]) => void;
}

const IntegratedSearchPanel: React.FC<IntegratedSearchPanelProps> = ({ projects, addSources }) => {
  return (
    <div className="space-y-4 h-full flex flex-col">
      <Tabs defaultValue="web-search" className="h-full flex flex-col">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="web-search" className="text-sm">
            <Search className="h-4 w-4 mr-2" />
            Web Search
          </TabsTrigger>
          <TabsTrigger value="arxiv" className="text-sm">
            <FileText className="h-4 w-4 mr-2" />
            ArXiv Papers
          </TabsTrigger>
        </TabsList>

        <TabsContent value="web-search" className="flex-1 mt-4">
          <WebSearch projects={projects} onAddSources={addSources} />
        </TabsContent>

        <TabsContent value="arxiv" className="flex-1 mt-4">
          <ArxivSearch projects={projects} onAddSources={addSources} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default IntegratedSearchPanel;
