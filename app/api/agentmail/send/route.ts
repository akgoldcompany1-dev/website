import { NextResponse } from "next/server";
import { replyFromAgentInbox, sendAgentMail } from "@/lib/agentmail";

/**
 * Sends a written follow-up, or answers a message already in the inbox.
 *
 * POST /api/agentmail/send
 *   { "to": "...", "subject": "...", "text": "..." }            -> new email
 *   { "reply": { "inboxId": "...", "messageId": "..." }, "text": "..." } -> reply
 *
 * Only a caller holding AGENTMAIL_API_KEY can use it, so the website can never
 * be turned into an open relay.
 */
export const runtime = "nodejs";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type SendBody = {
  to?: string;
  subject?: string;
  text?: string;
  html?: string;
  reply?: { inboxId?: string; messageId?: string };
};

export async function POST(request: Request) {
  const apiKey = process.env.AGENTMAIL_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: "AgentMail is not configured - set AGENTMAIL_API_KEY." },
      { status: 503 },
    );
  }
  if (request.headers.get("authorization") !== `Bearer ${apiKey}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: SendBody;
  try {
    body = (await request.json()) as SendBody;
  } catch {
    return NextResponse.json({ error: "Body must be JSON." }, { status: 400 });
  }

  const text = body.text?.trim() ?? "";
  if (!text) {
    return NextResponse.json({ error: "text is required." }, { status: 400 });
  }

  try {
    if (body.reply?.inboxId && body.reply.messageId) {
      const message = await replyFromAgentInbox(
        body.reply.inboxId,
        body.reply.messageId,
        text,
      );
      return NextResponse.json({ replied: true, messageId: message.messageId });
    }

    const to = body.to?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    if (!EMAIL.test(to)) {
      return NextResponse.json(
        { error: "A valid to address is required." },
        { status: 400 },
      );
    }
    if (!subject) {
      return NextResponse.json(
        { error: "subject is required." },
        { status: 400 },
      );
    }

    const message = await sendAgentMail({
      to,
      subject,
      text,
      html: body.html,
    });

    return NextResponse.json({
      sent: true,
      messageId: message.messageId,
      threadId: message.threadId,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "AgentMail request failed.";
    console.error("[agentmail] send failed:", message);
    return NextResponse.json({ error: message }, { status: 502 });
  }
}