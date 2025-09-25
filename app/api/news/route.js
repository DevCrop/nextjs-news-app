import { getAllNews } from "@/lib/news";

export async function GET() {
  try {
    const news = await getAllNews();
    return Response.json(news);
  } catch (error) {
    return Response.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}
