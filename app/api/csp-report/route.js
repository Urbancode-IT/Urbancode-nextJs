/**
 * Receives Content-Security-Policy violation reports sent by browsers
 * (see `report-uri` in next.config.mjs) and writes a one-line summary to the
 * server log, so the report-only policy can be tuned before it is enforced.
 * Nothing is stored and nothing is returned to the caller.
 */
const MAX_BODY_BYTES = 16 * 1024;

function summarize(report) {
  if (!report || typeof report !== "object") return null;
  const pick = (v) => (typeof v === "string" ? v.slice(0, 300) : undefined);
  return {
    page: pick(report["document-uri"] ?? report.documentURL),
    directive: pick(report["effective-directive"] ?? report.effectiveDirective ?? report["violated-directive"]),
    blocked: pick(report["blocked-uri"] ?? report.blockedURL),
    source: pick(report["source-file"] ?? report.sourceFile),
  };
}

export async function POST(req) {
  try {
    const text = await req.text();
    if (text.length > MAX_BODY_BYTES) return new Response(null, { status: 413 });
    const body = JSON.parse(text);
    // Legacy `report-uri` format: { "csp-report": {...} }.
    // Reporting API format: [{ type: "csp-violation", body: {...} }, ...].
    const reports = Array.isArray(body)
      ? body.filter((r) => r?.type === "csp-violation").map((r) => r.body)
      : [body?.["csp-report"]];
    for (const r of reports.slice(0, 20)) {
      const s = summarize(r);
      if (s) console.warn("[csp-report]", JSON.stringify(s));
    }
  } catch {
    /* malformed report: ignore */
  }
  return new Response(null, { status: 204 });
}
