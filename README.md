# Convin Webhook Dashboard

A small Vercel project that accepts Convin JSON payloads, stores every event in Supabase, and displays the latest 500 records in a basic dashboard.

## 1. Create the database

1. Create a free project at https://supabase.com.
2. Open **SQL Editor** and run the contents of `database.sql`.
3. In Supabase **Project Settings → API**, copy:
   - Project URL
   - `service_role` key (keep this secret; never put it in frontend code).

## 2. Deploy to Vercel

1. Upload this project to a GitHub repository.
2. Import that repository in https://vercel.com and deploy.
3. In Vercel → Project → Settings → Environment Variables, add:
   - `SUPABASE_URL` = your Supabase project URL
   - `SUPABASE_SERVICE_ROLE_KEY` = your Supabase `service_role` key
   - `DASHBOARD_KEY` = optional dashboard password of your choice
4. Redeploy after adding environment variables.

## 3. Configure Convin

Set the webhook URL to:

`https://YOUR-PROJECT.vercel.app/api/ingest`

Method: `POST`  
Content-Type: `application/json`

Payload:

```json
{
  "appointment_datetime": "{{appointment_datetime}}",
  "appointment_summary": "{{appointment_summary}}",
  "tool_name": "{{tool_name}}",
  "lead_id": "{{lead_id}}",
  "phone_number": "{{phone_number}}",
  "call_id": "{{call_id}}",
  "tenant_id": "{{tenant_id}}",
  "campaign_id": "{{campaign_id}}"
}
```

The endpoint responds with HTTP 201 and a JSON success response when the record is stored.

## 4. Open the dashboard

Open `https://YOUR-PROJECT.vercel.app/`.

If you configured `DASHBOARD_KEY`, enter it in the dashboard key field. If you leave it unset, the dashboard is public.

## Notes

- The webhook endpoint intentionally has no authentication, as requested.
- `DASHBOARD_KEY` protects the browser dashboard only; it does not secure the webhook.
- The payload includes phone numbers and call/lead identifiers. Keep the dashboard key enabled, do not share the URL widely, and use only data you are authorized to process.
- The dashboard shows the latest 500 records and supports search and CSV export.
- Supabase is the persistent database; Vercel serverless storage is not used.
