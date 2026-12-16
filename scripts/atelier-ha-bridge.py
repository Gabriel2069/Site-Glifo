#!/usr/bin/env python3
"""Glifo read-only Home Assistant telemetry bridge; standard library only.
Configure HA_URL, HA_TOKEN, GLIFO_URL, GLIFO_BRIDGE_TOKEN, HA_ENTITIES_JSON.
Never place secrets in this file. No printer commands are issued.
"""
import json, os, time, urllib.request, urllib.error, urllib.parse

class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

opener = urllib.request.build_opener(NoRedirect())

def get_json(url, token, payload=None):
    body = None if payload is None else json.dumps(payload).encode()
    req = urllib.request.Request(url, data=body, headers={"Authorization": "Bearer " + token, "Content-Type": "application/json"})
    with opener.open(req, timeout=15) as res:
        return json.load(res)

def main():
    ha = os.environ["HA_URL"].rstrip("/")
    glifo = os.environ["GLIFO_URL"].rstrip("/")
    if urllib.parse.urlsplit(glifo).scheme != "https":
        raise ValueError("GLIFO_URL must use HTTPS")
    ha_token, bridge = os.environ["HA_TOKEN"], os.environ["GLIFO_BRIDGE_TOKEN"]
    entities = json.loads(os.environ["HA_ENTITIES_JSON"])
    def read(entity):
        if not entity:
            return None
        try:
            result = get_json(ha + "/api/states/" + urllib.parse.quote(entity, safe=""), ha_token)
            return result.get("state")
        except (urllib.error.URLError, ValueError):
            return None
    def numeric(entity):
        try:
            value = float(read(entity))
            return value if value == value and abs(value) != float("inf") else None
        except (TypeError, ValueError):
            return None
    while True:
        try:
            raw = str(read(entities.get("status")) or "").lower()
            status = {"running":"printing","printing":"printing","pause":"paused","paused":"paused","idle":"idle","finish":"finished","finished":"finished","failed":"failed","failure":"failed"}.get(raw,"unknown")
            ams = []
            for slot in entities.get("ams", [])[:4]:
                ams.append({"slot":int(slot["slot"]),"material":read(slot.get("material")) or "", "color":read(slot.get("color")), "remaining":numeric(slot.get("remaining"))})
            snap = {"status":status,"progress":numeric(entities.get("progress")), "remainingMinutes":numeric(entities.get("remainingMinutes")), "nozzle":numeric(entities.get("nozzle")), "bed":numeric(entities.get("bed")), "ams":ams}
            get_json(glifo + "/api/atelier/telemetry", bridge, snap)
            print("Telemetry sent", flush=True)
        except (urllib.error.URLError, ValueError, KeyError):
            print("Telemetry not sent; check configuration and connection.", flush=True)
        time.sleep(60)

if __name__ == "__main__":
    main()
