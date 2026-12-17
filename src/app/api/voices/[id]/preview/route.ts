// GET /api/voices/:voice/preview — an MP3 of a catalog voice, synthesised
// by Uplift AI (the same voice the agents speak with on calls).
//   default         Uplift's own sample line for the voice (Voices page)
//   ?script=agent   a restaurant line (the agent builder)
// Only catalog voices and their fixed lines are accepted, so this is not
// an open text-to-speech endpoint, and the
// response is cached at the edge for a year, so each voice costs one
// synthesis per deployment region.
// https://docs.upliftai.org/api-reference/endpoint/text-to-speech

import { NextRequest, NextResponse } from "next/server";
import { voiceByUpliftId } from "@/lib/voice-library";

const UPLIFT_TTS_URL = "https://api.upliftai.org/v1/synthesis/text-to-speech";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const voice = voiceByUpliftId(decodeURIComponent(id));
  if (!voice) {
    return NextResponse.json({ error: "Unknown voice." }, { status: 404 });
  }
  const text =
    request.nextUrl.searchParams.get("script") === "agent" ? voice.agentSample : voice.sample;
  const apiKey = process.env.UPLIFT_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Voice previews are not configured (UPLIFT_API_KEY missing)." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  const res = await fetch(UPLIFT_TTS_URL, {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ voiceId: voice.upliftId, text, outputFormat: "MP3_22050_64" }),
    cache: "no-store",
  }).catch(() => null);

  if (!res?.ok) {
    const status = res?.status;
    const detail = res ? (await res.text().catch(() => "")).slice(0, 200) : "network error";
    const message =
      status === 402
        ? "The Uplift account is out of credit. Add credit in the Uplift portal to enable previews."
        : status === 401 || status === 403
          ? "Uplift rejected the API key. Check UPLIFT_API_KEY in Vercel."
          : `Uplift could not generate the preview (${status ?? "no response"}): ${detail}`;
    // Not cached: it should start working as soon as the account does.
    return NextResponse.json({ error: message }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }

  return new NextResponse(await res.arrayBuffer(), {
    headers: {
      "Content-Type": res.headers.get("content-type") ?? "audio/mpeg",
      "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable",
    },
  });
}
