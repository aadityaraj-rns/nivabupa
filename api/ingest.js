import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const allowedFields = [
  "appointment_datetime",
  "appointment_summary",
  "tool_name",
  "lead_id",
  "phone_number",
  "call_id",
  "tenant_id",
  "campaign_id"
];

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed. Use POST." });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return res.status(400).json({ error: "Send a JSON object." });
    }

    const record = {};
    for (const field of allowedFields) {
      const value = body[field];
      record[field] = value === undefined || value === null ? null : String(value);
    }

    const { data, error } = await supabase
      .from("convin_events")
      .insert(record)
      .select("id, received_at")
      .single();

    if (error) {
      console.error("Supabase insert error:", error);
      return res.status(500).json({ error: "Could not store payload." });
    }

    return res.status(201).json({ success: true, id: data.id, received_at: data.received_at });
  } catch (error) {
    console.error("Webhook error:", error);
    return res.status(400).json({ error: "Invalid JSON payload." });
  }
}
