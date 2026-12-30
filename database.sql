create table if not exists public.convin_events (
  id bigint generated always as identity primary key,
  appointment_datetime text,
  appointment_summary text,
  tool_name text,
  lead_id text,
  phone_number text,
  call_id text,
  tenant_id text,
  campaign_id text,
  received_at timestamptz not null default now()
);

create index if not exists convin_events_received_at_idx
  on public.convin_events (received_at desc);
