import { getNewsForYear } from "@/lib/news";

export async function GET(request, { params }) {
  try {
    const news = await getNewsForYear(params.year);
    return Response.json(news);
  } catch (error) {
    return Response.json({ error: "Failed to fetch news for year" }, { status: 500 });
  }
}
