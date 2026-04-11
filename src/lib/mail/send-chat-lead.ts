type ChatLeadNotificationInput = {
  leadId: string;
  email: string;
  name?: string;
  company?: string;
  requirement: string;
  inquiryType?: string;
  locale: string;
};

export async function sendChatLeadNotification(
  input: ChatLeadNotificationInput,
) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CHAT_LEAD_NOTIFICATION_FROM;
  const to = process.env.CHAT_LEAD_NOTIFICATION_TO;

  if (!apiKey || !from || !to) {
    return;
  }

  const lines = [
    `Lead ID: ${input.leadId}`,
    `Locale: ${input.locale}`,
    `Email: ${input.email}`,
    `Name: ${input.name ?? ""}`,
    `Company: ${input.company ?? ""}`,
    `Inquiry type: ${input.inquiryType ?? ""}`,
    `Requirement: ${input.requirement}`,
  ];

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `[KWG AI] New lead from ${input.locale}`,
      text: lines.join("\n"),
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Lead notification failed: ${response.status} ${text}`);
  }
}

