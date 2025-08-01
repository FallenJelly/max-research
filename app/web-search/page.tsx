"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState } from "react";

interface SearchResult {
  title: string;
  description: string;
  link: string;
}

const mockData: SearchResult[] = [
  {
    title: "Getting Started with React",
    description:
      "Learn the fundamentals of React, a JavaScript library for building user interfaces. Perfect for beginners.",
    link: "https://react.dev/learn",
  },
  {
    title: "Next.js Documentation",
    description:
      "The official Next.js documentation - learn about Next.js features and API.",
    link: "https://nextjs.org/docs",
  },
  {
    title: "TypeScript Tutorial",
    description:
      "Comprehensive TypeScript programming tutorial for beginners and advanced developers.",
    link: "https://www.typescriptlang.org/docs/",
  },
  {
    title: "MDN Web Docs",
    description:
      "Resources for developers, by developers. Explore web technologies with comprehensive documentation.",
    link: "https://developer.mozilla.org",
  },
  {
    title: "CSS Tricks",
    description:
      "Tips, tricks, and techniques on using CSS in modern web development.",
    link: "https://css-tricks.com",
  },
  {
    title: "GitHub - Where the world builds software",
    description:
      "GitHub is where over 100 million developers shape the future of software.",
    link: "https://github.com",
  },
  {
    title: "Stack Overflow",
    description:
      "Where developers learn, share, & build careers. The largest developer community.",
    link: "https://stackoverflow.com",
  },
  {
    title: "Web Development Tools",
    description:
      "Essential tools and resources for modern web development workflows.",
    link: "https://webdev-tools.com",
  },
  {
    title: "JavaScript Weekly",
    description:
      "A free, weekly email newsletter about JavaScript, with news and articles.",
    link: "https://javascriptweekly.com",
  },
  {
    title: "Dev.to Community",
    description:
      "A constructive and inclusive social network for software developers.",
    link: "https://dev.to",
  },
];

const WebSearchPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>(mockData);
  const [selectedUrl, setSelectedUrl] = useState<string | null>(null);
  const [iframeError, setIframeError] = useState(false);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim() === "") {
      setResults(mockData);
      return;
    }

    // แยกคำค้นหาด้วยช่องว่าง
    const searchTerms = query
      .toLowerCase()
      .split(" ")
      .filter((term) => term);

    const filtered = mockData.filter((item) => {
      const itemText = `${item.title} ${item.description}`.toLowerCase();
      // ตรวจสอบว่าทุกคำค้นหาอยู่ในข้อความหรือไม่
      return searchTerms.every((term) => itemText.includes(term));
    });

    setResults(filtered);
  };

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: string
  ) => {
    e.preventDefault();
    setSelectedUrl(link);
    setIframeError(false); // รีเซ็ตสถานะ error เมื่อเปิด URL ใหม่
  };

  const handleCloseModal = () => {
    setSelectedUrl(null);
    setIframeError(false);
  };

  const handleIframeError = () => {
    setIframeError(true);
  };

  const openInNewTab = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    handleCloseModal();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <Input
          type="text"
          value={searchQuery}
          onChange={handleSearch}
          placeholder="Search..."
        />
      </div>

      <div className="space-y-6">
        {results.map((result, index) => (
          <div key={index} className="border-b border-gray-200 pb-4">
            <Link
              href={result.link}
              onClick={(e) => handleLinkClick(e, result.link)}
              className="text-sm text-gray-600 hover:underline mb-1 block"
            >
              {result.link}
            </Link>
            <h2 className="text-xl text-blue-600 hover:underline mb-1">
              <Link
                href={result.link}
                onClick={(e) => handleLinkClick(e, result.link)}
              >
                {result.title}
              </Link>
            </h2>
            <p className="text-sm text-gray-700">{result.description}</p>
          </div>
        ))}
      </div>

      {selectedUrl && (
        <div className="fixed top-15 inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white w-full h-full max-w-6xl max-h-[90vh] rounded-lg flex flex-col">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-semibold">{selectedUrl}</h3>
              <div className="flex gap-2">
                <Button
                  onClick={() => openInNewTab(selectedUrl)}
                  className="px-4 py-2 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  Open in New Tab
                </Button>
                <Button onClick={handleCloseModal} variant="destructive">
                  Close
                </Button>
              </div>
            </div>
            <div className="flex-1 relative">
              {iframeError ? (
                <div className="absolute inset-0 flex items-center justify-center flex-col gap-4">
                  <p className="text-gray-600">
                    This content cannot be displayed in an iframe.
                  </p>
                  <Button
                    onClick={() => openInNewTab(selectedUrl)}
                    className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                  >
                    Open in New Tab
                  </Button>
                </div>
              ) : (
                <iframe
                  src={selectedUrl}
                  className="absolute inset-0 w-full h-full"
                  style={{ border: "none" }}
                  sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
                  loading="lazy"
                  onError={handleIframeError}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WebSearchPage;
