// components/session/Sources.tsx
import React from "react";
import IntegratedSearchPanel from "@/components/search/integrated-search-panel";
import { SearchProvider } from "@/components/search/search-context";
import { Project, Source } from "@/types/research-types";

interface SourcesProps {
  projects: Project[];
  addSources: (newSources: Omit<Source, "id">[]) => void;
}

const Sources: React.FC<SourcesProps> = ({ projects, addSources}) => {
  return (
    <div className="h-[calc(100vh-200px)]">
      <div className="h-full">
        {/* Search & Research */}
        <div className="h-full flex flex-col">
          <SearchProvider>
            <IntegratedSearchPanel projects={projects} addSources={addSources} />
          </SearchProvider>
        </div>
      </div>
    </div>
  );
};

export default Sources;