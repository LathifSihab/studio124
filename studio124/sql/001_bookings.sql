-- Studio 124 booking requests. Run with `npm run db:migrate` (reads DATABASE_URL).
-- Safe to run more than once.

create table if not exists bookings (
  id                uuid primary key default gen_random_uuid(),
  -- Booking reference (S124-0042) and structured communication are derived from seq in the app.
  seq               bigint generated always as identity unique,
  kind              text not null default 'request' check (kind in ('request', 'block')),
  status            text not null check (status in ('pending', 'awaiting_payment', 'confirmed', 'rejected', 'cancelled', 'expired')),
  service           text,
  hours             integer not null check (hours between 1 and 24),
  technician        boolean not null default false,
  starts_at         timestamptz not null,
  ends_at           timestamptz not null,
  period            tstzrange generated always as (tstzrange(starts_at, ends_at, '[)')) stored,
  project_type      text,
  description       text,
  people            integer,
  references_text   text,
  name              text not null,
  email             text,
  phone             text,
  organisation      text,
  vat_number        text,
  quote_lines       jsonb not null default '[]',
  quote_total       integer not null default 0,
  final_amount      integer,
  payment_due_at    timestamptz,
  studio_message    text,
  internal_note     text,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now(),
  validated_at      timestamptz,
  paid_at           timestamptz,
  closed_at         timestamptz,
  check (ends_at > starts_at)
);

-- The guarantee against double booking: two bookings that hold the studio can never overlap.
-- Keep the status list in sync with `blockingStatuses` in src/lib/booking/types.ts.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'bookings_no_overlap') then
    alter table bookings add constraint bookings_no_overlap
      exclude using gist (period with &&)
      where (status in ('pending', 'awaiting_payment', 'confirmed'));
  end if;
end $$;

create index if not exists bookings_status_starts_idx on bookings (status, starts_at);
create index if not exists bookings_created_idx on bookings (created_at desc);
