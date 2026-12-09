import { NextResponse } from "next/server";
import { apiVersion, dataset, projectId } from "@/sanity/env";

export const runtime = "nodejs";

/**
 * Visitor notes wall — submission endpoint.
 *
 * Notes are stored in Sanity as `visitorNote` documents with
 * approved=false; the team approves them in Sanity Studio before they
 * appear on the page. Writing needs a Sanity API token with Editor
 * permission in the SANITY_API_TOKEN environment variable. Without it,
 * the endpoint answers { stored: false } and the form falls back to
 * composing an email to the team instead — nothing is silently lost.
 */

const MAX_NAME = 80;
const MAX_EMAIL = 160;
const MAX_MESSAGE = 1000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

// Simple in-memory rate limit (per server instance; good enough as a
// spam brake alongside the honeypot and moderation).
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_MAX;
}

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ stored: false, fallback: "email" });
  }

  const name = clean(body.name, MAX_NAME);
  const email = clean(body.email, MAX_EMAIL);
  const message = clean(body.message, MAX_MESSAGE);
  const kind = body.kind === "question" ? "question" : "support";

  if (!message) {
    return NextResponse.json(
      { error: "Please write a note or question first." },
      { status: 400 },
    );
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 },
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many notes in a short time — please wait a few minutes." },
      { status: 429 },
    );
  }

  const token = process.env.SANITY_API_TOKEN;
  if (!token) {
    // No write path configured yet: tell the client to use email instead.
    return NextResponse.json({ stored: false, fallback: "email" });
  }

  try {
    const response = await fetch(
      `https://${projectId}.api.sanity.io/v${apiVersion}/data/mutate/${dataset}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          mutations: [
            {
              create: {
                _type: "visitorNote",
                name: name || "Anonymous",
                email: email || undefined,
                kind,
                message,
                approved: false,
                page: "meknes-neonatal-training-mission",
              },
            },
          ],
        }),
      },
    );
    if (!response.ok) {
      return NextResponse.json({ stored: false, fallback: "email" });
    }
    return NextResponse.json({ stored: true });
  } catch {
    return NextResponse.json({ stored: false, fallback: "email" });
  }
}
