// app/api/arxiv/route.ts
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const query = searchParams.get('query') ?? ''
  const apiUrl = `https://export.arxiv.org/api/query?search_query=all:${encodeURIComponent(query)}&start=0&max_results=10&sortBy=relevance&sortOrder=descending`

  try {
    const response = await fetch(apiUrl)
    const xmlText = await response.text()
    return new NextResponse(xmlText, {
      headers: {
        'Content-Type': 'application/xml',
      },
    })
  } catch (err) {
    console.error('Proxy API Error:', err)
    return new NextResponse('Failed to fetch from arXiv', { status: 500 })
  }
}
