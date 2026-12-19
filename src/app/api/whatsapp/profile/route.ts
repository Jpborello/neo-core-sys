import { liveProfile } from "@/lib/whatsappControl";

export async function POST(request: Request) {
  try {
    const profile = await liveProfile(
      await request.json(),
      request.headers.get("authorization") || "",
    );
    if (profile)
      return Response.json(profile, {
        headers: { "Cache-Control": "private, no-store" },
      });
  } catch {
    return Response.json({}, { status: 503 });
  }
  return Response.json({}, { status: 403 });
}
