import { NextResponse } from "next/server";
import { ensureAgentInbox, isAgentMailConfigured } from "@/lib/agentmail";

/**
 * The assistant's inbox.
 *
 * POST creates it on first call and returns the same address afterwards, which
 * makes this the one request needed to check that AgentMail is wired up.
 */
export const runtime = "nodejs";

export async function POST() {
  if (!isAgentMailConfigured()) {
    return NextResponse.json(
      { error: "AgentMail is not configured - set AGENTMAIL_API_KEY." },
      { status: 503 },
    );
  }

  try {
    const inbox = await ensureAgentInbox();

    return NextResponse.json({
      inboxId: inbox.inboxId,
      email: inbox.email,
      displayName: inbox.displayName ?? null,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "AgentMail request failed.";
    console.error("[agentmail] inbox request failed:", message);
    return NextResponse.json({ error: message }, { status: 502 });
  }
}