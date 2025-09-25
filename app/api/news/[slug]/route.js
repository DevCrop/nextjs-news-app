import { getNewsItem } from "@/lib/news";

export async function GET(request, { params }) {
  try {
    const newsItem = await getNewsItem(params.slug);

    if (!newsItem) {
      return Response.json({ error: "News item not found" }, { status: 404 });
    }

    return Response.json(newsItem);
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch news item" },
      { status: 500 }
    );
  }
}
