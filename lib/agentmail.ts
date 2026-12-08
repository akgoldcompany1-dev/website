/**
 * AgentMail — the enquiry assistant's own mailbox.
 *
 * The business takes enquiries by phone and WhatsApp and has no mailbox of its
 * own, so the assistant answers in writing from an AgentMail inbox. This module
 * owns the client, the inbox, sending, and the signed inbound webhook that turns
 * a customer's reply into an answered thread.
 *
 * Server only. AGENTMAIL_API_KEY and AGENTMAIL_WEBHOOK_SECRET are secrets, so no
 * client component may import this file.
 */

import { AgentMailClient } from "agentmail";
import { Webhook } from "svix";
import { SITE_URL, site } from "@/lib/site";

/** Local part of the assistant's address; change it and a new inbox is made. */
export const AGENTMAIL_INBOX_USERNAME =
  process.env.AGENTMAIL_INBOX_USERNAME?.trim() || "ak-gold-enquiries";

/** Reused on every create call so a retried setup cannot make a second inbox. */
const INBOX_CLIENT_ID = "ak-gold-enquiries-v1";

const INBOX_DISPLAY_NAME = `${site.name} - Enquiries`;

export function isAgentMailConfigured(): boolean {
  return Boolean(process.env.AGENTMAIL_API_KEY?.trim());
}

let client: AgentMailClient | null = null;

/** Built on first use, so a missing key fails the request instead of the build. */
export function getAgentMailClient(): AgentMailClient {
  const apiKey = process.env.AGENTMAIL_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      "AGENTMAIL_API_KEY is not set. Add it to .env.local (see .env.example).",
    );
  }
  client ??= new AgentMailClient({ apiKey });
  return client;
}

/** The assistant's inbox: created once, then found again by its username. */
export async function ensureAgentInbox() {
  const agentmail = getAgentMailClient();
  const { inboxes } = await agentmail.inboxes.list({ limit: 100 });
  const existing = inboxes.find(
    (inbox) =>
      (inbox.email || inbox.inboxId).split("@")[0] === AGENTMAIL_INBOX_USERNAME,
  );
  if (existing) return existing;

  return agentmail.inboxes.create({
    username: AGENTMAIL_INBOX_USERNAME,
    displayName: INBOX_DISPLAY_NAME,
    clientId: INBOX_CLIENT_ID,
  });
}

export type OutboundMessage = {
  to: string;
  subject: string;
  text: string;
  html?: string;
};

/** Sends a new email from the assistant's inbox. */
export async function sendAgentMail(input: OutboundMessage) {
  const inbox = await ensureAgentInbox();
  return getAgentMailClient().inboxes.messages.send(inbox.inboxId, {
    to: input.to,
    subject: input.subject,
    text: input.text,
    html: input.html ?? textToHtml(input.text),
  });
}

/** Answers in the same thread, so the customer sees one conversation. */
export async function replyFromAgentInbox(
  inboxId: string,
  messageId: string,
  text: string,
) {
  return getAgentMailClient().inboxes.messages.reply(inboxId, messageId, {
    text,
    html: textToHtml(text),
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Plain-text bodies are always sent with an HTML twin for deliverability. */
function textToHtml(text: string): string {
  return text
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replace(/\n/g, "<br />")}</p>`)
    .join("\n");
}

/** Only the parts of a `message.received` payload this site acts on. */
export type AgentMailEvent = {
  event_type: string;
  event_id: string;
  message?: {
    inbox_id: string;
    message_id: string;
    subject?: string;
    from_?: string[] | string;
    labels?: string[];
    in_reply_to?: string;
    extracted_text?: string;
    text?: string;
  };
};

/**
 * Verifies the Svix signature AgentMail puts on every delivery and then parses
 * the same raw body, so a forged request can never reach the handler.
 */
export function verifyAgentMailWebhook(
  payload: string,
  headers: Record<string, string>,
): AgentMailEvent {
  const secret = process.env.AGENTMAIL_WEBHOOK_SECRET?.trim();
  if (!secret) {
    throw new Error(
      "AGENTMAIL_WEBHOOK_SECRET is not set. Add it to .env.local (see .env.example).",
    );
  }

  new Webhook(secret).verify(payload, headers);
  return JSON.parse(payload) as AgentMailEvent;
}

/**
 * What the assistant writes back. Facts only: no rates, no invented branch
 * timings, no promise the team cannot keep. The branch confirms the price at the
 * counter, which is how the rest of the site talks about valuation.
 */
const ACKNOWLEDGEMENT = [
  "Thank you for your email - this is the enquiry desk at AK Gold Company.",
  "",
  "Your message has reached us. A member of the team will reply to confirm today's rate and the branch closest to you.",
  "",
  "To get an accurate valuation, reply with:",
  "- the approximate weight of the gold,",
  "- whether it is jewellery, coins or bars,",
  "- and the area of Hyderabad you are in.",
  "",
  `Call or WhatsApp: ${site.phoneDisplay}`,
  `Email: ${site.email}`,
  `Website: ${SITE_URL}`,
  "",
  "తెలుగు: మీ ఈమెయిల్ మాకు చేరింది. మా బృందం మీకు కాల్ చేసి ఈరోజు ధరను తెలియజేస్తుంది.",
  "",
  "AK Gold Company is an independent gold buyer in Hyderabad.",
].join("\n");

export type AgentMailOutcome =
  | { status: "replied"; to: string; messageId: string }
  | { status: "duplicate" }
  | { status: "ignored"; reason: string };

/** Delivery is at least once; event_id stays the same across retries. */
const handledEvents = new Set<string>();
const HANDLED_LIMIT = 200;

const AUTO_RESPONSE = /(auto[- ]?reply|automatic reply|out of office|do not reply|undeliverable|delivery status)/i;

function firstAddress(from: string[] | string | undefined): string | null {
  const raw = Array.isArray(from) ? from[0] : from;
  if (!raw) return null;
  const bracketed = raw.match(/<([^>]+)>/);
  return (bracketed ? bracketed[1] : raw).trim().toLowerCase() || null;
}

/**
 * Acts on a verified event: answers a genuine inbound message in its thread.
 * The assistant's own address and auto-responders are skipped so the webhook
 * cannot start a mail loop between two robots.
 */
export async function handleAgentMailEvent(
  event: AgentMailEvent,
): Promise<AgentMailOutcome> {
  if (event.event_type !== "message.received" || !event.message) {
    return { status: "ignored", reason: `${event.event_type} needs no action` };
  }

  if (handledEvents.has(event.event_id)) return { status: "duplicate" };

  const message = event.message;
  const inbox = (message.inbox_id ?? "").trim();
  const sender = firstAddress(message.from_);

  if (!sender || !inbox) {
    return { status: "ignored", reason: "payload has no sender or inbox" };
  }
  if (sender.split("@")[0] === AGENTMAIL_INBOX_USERNAME) {
    return { status: "ignored", reason: "message came from the assistant itself" };
  }
  if (message.subject && AUTO_RESPONSE.test(message.subject)) {
    return { status: "ignored", reason: "auto-responder" };
  }

  await replyFromAgentInbox(inbox, message.message_id, ACKNOWLEDGEMENT);

  handledEvents.add(event.event_id);
  if (handledEvents.size > HANDLED_LIMIT) {
    const oldest = handledEvents.values().next().value;
    if (oldest) handledEvents.delete(oldest);
  }

  return { status: "replied", to: sender, messageId: message.message_id };
}