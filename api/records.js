import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

export default async function handler(req, res) {
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed." });

  // Optional lightweight dashboard protection. Set DASHBOARD_KEY in Vercel
  // and enter the same value in the dashboard. Leave unset for an open dashboard.
  const dashboardKey = process.env.DASHBOARD_KEY;
  if (dashboardKey && req.headers["x-dashboard-key"] !== dashboardKey) {
    return res.status(401).json({ error: "Incorrect dashboard key." });
  }

  const limit = Math.min(Math.max(Number(req.query.limit) || 100, 1), 500);
  const { data, error } = await supabase
    .from("convin_events")
    .select("*")
    .order("received_at", { ascending: false })
    .limit(limit);

  if (error) {
    console.error("Supabase read error:", error);
    return res.status(500).json({ error: "Could not load records." });
  }

  return res.status(200).json(data);
}
