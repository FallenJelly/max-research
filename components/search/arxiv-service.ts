// arxivService.ts
import { ArxivPaper } from './search-types';

export const searchArxiv = async (searchQuery: string): Promise<ArxivPaper[]> => {
  const baseUrl = "https://export.arxiv.org/api/query";
  const params = new URLSearchParams({
    search_query: `all:${searchQuery}`,
    start: "0",
    max_results: "10",
    sortBy: "relevance",
    sortOrder: "descending",
  });

  try {
    const response = await fetch(`${baseUrl}?${params}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const xmlText = await response.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlText, "text/xml");

    const parserError = xmlDoc.querySelector("parsererror");
    if (parserError) {
      throw new Error("Failed to parse XML response");
    }

    const entries = xmlDoc.getElementsByTagName("entry");
    const papers: ArxivPaper[] = [];

    for (let i = 0; i < entries.length; i++) {
      const entry = entries[i];

      const id = entry.getElementsByTagName("id")[0]?.textContent || "";
      const title =
        entry
          .getElementsByTagName("title")[0]
          ?.textContent?.trim()
          .replace(/\s+/g, " ") || "";
      const summary =
        entry
          .getElementsByTagName("summary")[0]
          ?.textContent?.trim()
          .replace(/\s+/g, " ") || "";
      const published =
        entry.getElementsByTagName("published")[0]?.textContent || "";

      const authorElements = entry.getElementsByTagName("author");
      const authors: string[] = [];

      for (let j = 0; j < authorElements.length; j++) {
        const name =
          authorElements[j].getElementsByTagName("name")[0]?.textContent;
        if (name) {
          authors.push(name.trim());
        }
      }

      const linkElements = entry.getElementsByTagName("link");
      let link = "";
      let pdf_link = "";

      for (let k = 0; k < linkElements.length; k++) {
        const linkEl = linkElements[k];
        const href = linkEl.getAttribute("href") || "";
        const type = linkEl.getAttribute("type") || "";
        const rel = linkEl.getAttribute("rel") || "";

        if (type === "text/html" || rel === "alternate") {
          link = href;
        } else if (type === "application/pdf") {
          pdf_link = href;
        }
      }

      const paperData = {
        id: id.replace("http://arxiv.org/abs/", ""),
        title,
        summary,
        authors,
        published,
        link: link || id,
        pdf_link,
        selected: false,
      };

      if (title && summary) {
        papers.push(paperData);
      }
    }

    return papers;
  } catch (fetchError) {
    console.error(fetchError);
    throw new Error(
      "Failed to fetch papers from ArXiv. Please check your internet connection."
    );
  }
};