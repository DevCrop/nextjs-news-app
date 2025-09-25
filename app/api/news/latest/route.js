import { getLatestNews } from "@/lib/news";

export async function GET() {
  try {
    const latestNews = await getLatestNews();
    return Response.json(latestNews);
  } catch (error) {
    return Response.json({ error: "Failed to fetch latest news" }, { status: 500 });
  }
}
