#!/usr/bin/env bash
# =============================================================================
# db/render_bootstrap.sh
#
# Bootstrap script for Render deployments where only ONE database user exists
# (the DB owner — no superuser access to create additional roles).
#
# Differences from bootstrap_roles.sh (local Docker setup):
#   - No CREATE ROLE — uses the single Render DB user for everything
#   - No ALTER ROLE BYPASSRLS — not available without superuser
#   - RLS policies in migration 011 are rewritten for Render (see migration 012)
#   - The append-only trigger on ledger_entries still holds for all users
#   - FORCE ROW LEVEL SECURITY still applies to the table owner
#
# What is preserved:
#   - Append-only enforcement on ledger_entries (BEFORE trigger — Rule 2)
#   - RLS on payout_accounts with FORCE (owner is still subject to policies)
#   - The ledger trigger as second-line defence
#
# What is weaker:
#   - Single DB user for both migrations and runtime (no app/migrator split)
#   - DATABASE_URL and ALEMBIC_DATABASE_URL point to the same user
#   - Documented as a known gap for the Render pilot deployment
#
# Required environment variables:
#   DATABASE_URL — Render-provided connection string (used for migrations too)
#
# =============================================================================

set -euo pipefail

echo "[render-bootstrap] Starting..."

# Normalise DATABASE_URL:
# - Supabase dashboard sometimes provides postgres:// (not postgresql://)
# - Supabase pooler/direct URLs may need sslmode=require; add it when missing.
DATABASE_URL="$(python3 - <<'PYURL'
import os
import sys
from urllib.parse import urlparse, parse_qs, urlencode, urlunparse

url = os.environ["DATABASE_URL"].strip()
if url.startswith("postgres://"):
    url = "postgresql://" + url[len("postgres://"):]
parsed = urlparse(url)
host = (parsed.hostname or "").lower()
qs = parse_qs(parsed.query)
if "supabase" in host and "sslmode" not in qs:
    qs["sslmode"] = ["require"]
    url = urlunparse(parsed._replace(query=urlencode(qs, doseq=True)))
    print("[render-bootstrap] Added sslmode=require for Supabase host.", file=sys.stderr, flush=True)
print(url, end="")
PYURL
)"
export DATABASE_URL

# Wait for Postgres to be ready
python3 - <<'PYWAIT'
import os, time, psycopg2

url = os.environ["DATABASE_URL"]
last_err = None
for i in range(30):
    try:
        conn = psycopg2.connect(url)
        conn.close()
        print("[render-bootstrap] Postgres is ready.")
        break
    except Exception as e:
        last_err = e
        # Print the real error so deploy logs show auth/SSL/DNS issues.
        print(f"[render-bootstrap] Waiting for Postgres... ({i+1}/30): {e}")
        time.sleep(2)
else:
    print(f"[render-bootstrap] ERROR: Postgres not ready after 60s. Last error: {last_err}")
    raise SystemExit(1)
PYWAIT

# Run Alembic migrations using the same DB user/URL.
# SQLAlchemy needs the postgresql+psycopg2:// driver prefix.
PSYCOPG2_URL="$DATABASE_URL"
case "$PSYCOPG2_URL" in
  postgresql+psycopg2://*) ;;
  postgresql://*) PSYCOPG2_URL="postgresql+psycopg2://${PSYCOPG2_URL#postgresql://}" ;;
  postgres://*)   PSYCOPG2_URL="postgresql+psycopg2://${PSYCOPG2_URL#postgres://}" ;;
esac
export ALEMBIC_DATABASE_URL="$PSYCOPG2_URL"

echo "[render-bootstrap] Running Alembic migrations..."
alembic upgrade head

echo "[render-bootstrap] Done. Starting application..."
