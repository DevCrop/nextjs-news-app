import { getNewsForYearAndMonth } from "@/lib/news";

export async function GET(request, { params }) {
  try {
    const news = await getNewsForYearAndMonth(params.year, params.month);
    return Response.json(news);
  } catch (error) {
    return Response.json({ error: "Failed to fetch news for year and month" }, { status: 500 });
  }
}
