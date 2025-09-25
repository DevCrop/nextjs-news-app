import { getAvailableNewsYears } from "@/lib/news";

export async function GET() {
  try {
    const years = await getAvailableNewsYears();
    return Response.json(years);
  } catch (error) {
    return Response.json({ error: "Failed to fetch available years" }, { status: 500 });
  }
}
