import { NextResponse } from "next/server";
import { pool } from "../../../db";

export const dynamic = "force-dynamic";

const SQL = `
CREATE TABLE IF NOT EXISTS clients (id text PRIMARY KEY, name text NOT NULL DEFAULT '', phone text NOT NULL DEFAULT '', whatsapp text NOT NULL DEFAULT '', email text NOT NULL DEFAULT '', budget_min text NOT NULL DEFAULT '', budget_max text NOT NULL DEFAULT '', location text NOT NULL DEFAULT '', requirement text NOT NULL DEFAULT '', property_type text NOT NULL DEFAULT '', purpose text NOT NULL DEFAULT '', furnishing text NOT NULL DEFAULT '', possession text NOT NULL DEFAULT '', bedrooms text NOT NULL DEFAULT '', lead_source text NOT NULL DEFAULT '', status text NOT NULL DEFAULT 'New', priority text NOT NULL DEFAULT 'Warm', notes text NOT NULL DEFAULT '', date_added text NOT NULL DEFAULT '', last_contacted text NOT NULL DEFAULT '', next_follow_up text NOT NULL DEFAULT '', is_sample boolean NOT NULL DEFAULT false, created_at text NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS properties (id text PRIMARY KEY, code text NOT NULL DEFAULT '', title text NOT NULL DEFAULT '', type text NOT NULL DEFAULT '', location text NOT NULL DEFAULT '', address text NOT NULL DEFAULT '', sale_price text NOT NULL DEFAULT '', rental_price text NOT NULL DEFAULT '', plot_area text NOT NULL DEFAULT '', built_up_area text NOT NULL DEFAULT '', carpet_area text NOT NULL DEFAULT '', bedrooms text NOT NULL DEFAULT '', bathrooms text NOT NULL DEFAULT '', furnishing text NOT NULL DEFAULT '', amenities text NOT NULL DEFAULT '', parking text NOT NULL DEFAULT '', gated text NOT NULL DEFAULT 'No', possession text NOT NULL DEFAULT '', owner_name text NOT NULL DEFAULT '', owner_contact text NOT NULL DEFAULT '', brokerage text NOT NULL DEFAULT '', photos text NOT NULL DEFAULT '', video_links text NOT NULL DEFAULT '', maps_link text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '', status text NOT NULL DEFAULT 'Available', is_sample boolean NOT NULL DEFAULT false, created_at text NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS follow_ups (id text PRIMARY KEY, client_id text NOT NULL DEFAULT '', due_at text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '', status text NOT NULL DEFAULT 'Pending', completed_at text NOT NULL DEFAULT '', is_sample boolean NOT NULL DEFAULT false, created_at text NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS site_visits (id text PRIMARY KEY, client_id text NOT NULL DEFAULT '', property_id text NOT NULL DEFAULT '', scheduled_at text NOT NULL DEFAULT '', status text NOT NULL DEFAULT 'Planned', feedback text NOT NULL DEFAULT '', interest_level text NOT NULL DEFAULT '', next_action text NOT NULL DEFAULT '', is_sample boolean NOT NULL DEFAULT false, created_at text NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS deals (id text PRIMARY KEY, client_id text NOT NULL DEFAULT '', property_id text NOT NULL DEFAULT '', kind text NOT NULL DEFAULT 'Sale', deal_value text NOT NULL DEFAULT '', commission_expected text NOT NULL DEFAULT '', commission_received text NOT NULL DEFAULT '', payment_date text NOT NULL DEFAULT '', payment_status text NOT NULL DEFAULT 'Pending', notes text NOT NULL DEFAULT '', closed_at text NOT NULL DEFAULT '', is_sample boolean NOT NULL DEFAULT false, created_at text NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS activities (id text PRIMARY KEY, client_id text NOT NULL DEFAULT '', type text NOT NULL DEFAULT 'Note', title text NOT NULL DEFAULT '', notes text NOT NULL DEFAULT '', occurred_at text NOT NULL DEFAULT '', is_sample boolean NOT NULL DEFAULT false, created_at text NOT NULL DEFAULT '');
CREATE TABLE IF NOT EXISTS settings (key text PRIMARY KEY, value text NOT NULL);
`;

export async function GET() {
  try {
    await pool.query(SQL);
    const r = await pool.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' ORDER BY 1"
    );
    return NextResponse.json({ ok: true, tables: r.rows.map((x) => x.table_name) });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
