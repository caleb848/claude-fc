#!/usr/bin/env bash
# Usage: send-event.sh <event-type>
# Reads hook JSON from stdin, forwards to local bridge.
EVENT_TYPE="$1"
PAYLOAD=$(cat)
curl -s -X POST http://localhost:7654/event \
  -H "Content-Type: application/json" \
  -d "{\"type\":\"${EVENT_TYPE}\",\"payload\":${PAYLOAD:-null}}" \
  > /dev/null 2>&1 || true
