#!/bin/sh
# Starts over with a fresh LOCAL database. Refuses anything that is not on this machine.
set -eu
: "${DATABASE_URL:?}"
case "$DATABASE_URL" in *@localhost:*|*@127.0.0.1:*) ;; *) echo "Dit is geen lokale database. Gestopt."; exit 1 ;; esac
# The photos that belong to that database are copies made by the seed script, so they start over as well.
find ./media -type f -delete 2>/dev/null || true
naam="${DATABASE_URL##*/}"; basis="${DATABASE_URL%/*}/postgres"
psql -q "$basis" -c "drop database if exists \"$naam\" with (force)" -c "create database \"$naam\""
npx payload migrate && npx payload run scripts/zaaien.ts
