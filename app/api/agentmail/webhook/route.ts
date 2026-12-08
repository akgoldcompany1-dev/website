import { NextResponse } from "next/server";
import type { AgentMailEvent } from "@/lib/agentmail";
import { handleAgentMailEvent, verifyAgentMailWebhook } from "@/lib/agentmail";

/**
 * Signed AgentMail webhook: the way customer replies reach the assistant.
 *
 * Register this URL in AgentMail (Webhooks -> Create) for `message.received`,
 * then put the endpoint's `whsec_...` signing secret in AGENTMAIL_WEBHOOK_SECRET.
 * The raw body is verified before it is parsed; unsigned calls get a 400.
 */
export const runtime = "nodejs";

export async function POST(request: Request) {
  const payload = await request.text();
  const headers = Object.fromEntries(request.headers);

  let event: AgentMailEvent;
  try {
    event = verifyAgentMailWebhook(payload, headers);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invalid webhook signature.";
    console.error("[agentmail] webhook rejected:", message);
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  try {
    const outcome = await handleAgentMailEvent(event);
    return NextResponse.json(outcome);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "AgentMail request failed.";
    console.error("[agentmail] webhook handler failed:", message);
    // A 5xx asks AgentMail to retry; the event is not marked as handled.
    return NextResponse.json({ error: message }, { status: 502 });
  }
}