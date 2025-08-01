// app/workspace/source/[id]/page.tsx
"use client";

import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Source } from "@/types/research-types"; // import ให้ตรง path
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, FileText, File, Globe } from "lucide-react";

const sources: Source[] = [
  {
    id: 1,
    title: "Introduction to AI",
    type: "pdf",
    url: "https://example.com/ai.pdf",
    project: "AI Research",
    dateAdded: "2025-07-10",
    tags: ["AI", "ML"],
    status: "processed",
    highlights: 3,
    notes: 2,
  },
];

const SourceDetailPage = () => {
  const { title } = useParams();
  const router = useRouter();
  const [source, setSource] = useState<Source | null>(null);

  useEffect(() => {
    if (title) {
      // ดึงข้อมูลจาก mock หรือ global state หรือ fetch
      const found = sources.find((src) => src.id.toString() === title);
      setSource(found ?? null);
    }
  }, [title]);

  const getIcon = (type: string) => {
    switch (type) {
      case "pdf":
        return <FileText className="h-5 w-5 text-red-500" />;
      case "website":
        return <Globe className="h-5 w-5 text-blue-500" />;
      case "doc":
        return <File className="h-5 w-5 text-blue-600" />;
      default:
        return <File className="h-5 w-5 text-gray-400" />;
    }
  };

  if (!source) {
    return (
      <div className="p-6 text-center text-gray-500">
        Source not found.
        <div className="mt-4">
          <Button onClick={() => router.push("/workspace")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Workspace
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <h1 className="text-2xl font-bold">Source Detail</h1>
      </div>

      <div className="border rounded-xl p-4 sm:p-6 space-y-4 bg-white shadow-sm">
        <div className="flex items-center gap-3">
          {getIcon(source.type)}
          <div>
            <h2 className="text-lg font-semibold">{source.project}</h2>
            <p className="text-sm text-gray-500">{source.title}</p>
          </div>
        </div>

        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>Date Added:</strong> {source.dateAdded}</p>
          <p><strong>Status:</strong>{" "}
            <Badge
              variant={source.status === "processed" ? "default" : "secondary"}
              className="text-xs"
            >
              {source.status}
            </Badge>
          </p>
          <p><strong>Type:</strong> {source.type}</p>
          <p><strong>Highlights:</strong> {source.highlights}</p>
          <p><strong>Notes:</strong> {source.notes}</p>
          <p><strong>URL:</strong>{" "}
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              {source.url}
            </a>
          </p>
        </div>

        {/* Tags */}
        {source.tags.length > 0 && (
          <div className="flex gap-2 flex-wrap pt-2">
            {source.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SourceDetailPage;
