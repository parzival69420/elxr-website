// No visitor data leaves private storage. A failed alert must never trigger a duplicate submission.
export async function notifyOwner(received: string) {
  const key = process.env.RESEND_API_KEY;
  if (!key || process.env.VERCEL_ENV !== "production") return;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `inquiry-${received}`,
      },
      body: JSON.stringify({
        from: "ELXR Website <website@elxrnetwork.com>",
        to: ["pranav@elxrnetwork.com"],
        subject: "New ELXR website inquiry",
        text: `A new inquiry was saved at ${received}. Open elxr-inquiries in Vercel Storage to review it.\nhttps://vercel.com/elxr-creative/elxr-website/stores`,
      }),
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) console.warn("Inquiry alert failed", response.status);
  } catch {
    console.warn("Inquiry alert unavailable");
  }
}
