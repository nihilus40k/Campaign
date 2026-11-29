// Cloudflare Worker: Daten lesen (öffentlich), schreiben nur mit Passwort.
// Benötigt: KV-Binding "KV" und das Passwort als Secret "ADMIN_PASSWORD" oder als KV-Eintrag "ADMIN_PASSWORD".
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    // CORS: ALLOWED_ORIGIN = erlaubte Adresse(n) der Website, mehrere mit Komma getrennt (z. B. "https://name.github.io").
    // Nicht gesetzt = alle Seiten dürfen lesen (wie bisher).
    const allowed = (env.ALLOWED_ORIGIN || "*").split(",").map(s => s.trim()).filter(Boolean);
    const origin = req.headers.get("Origin") || "";
    const allowOrigin = allowed.includes("*") ? "*" : (allowed.includes(origin) ? origin : allowed[0]);
    const cors = {"Access-Control-Allow-Origin": allowOrigin, "Vary": "Origin", "Access-Control-Allow-Headers": "Content-Type,X-Admin-Password", "Access-Control-Allow-Methods": "GET,PUT,POST,OPTIONS"};
    const json = (b, s = 200) => new Response(JSON.stringify(b), {status: s, headers: {...cors, "Content-Type": "application/json"}});
    if (req.method === "OPTIONS") return new Response(null, {headers: cors});
    // Einrichtungsfehler klar melden statt "falsches Passwort" / Absturz
    if (!env.KV) return json({error: "KV-Binding fehlt: unter Settings → Bindings einen KV-Namespace mit Variablenname KV hinzufügen."}, 500);
    if (u.pathname === "/data" && req.method === "GET")
      return new Response((await env.KV.get("data")) || "null", {headers: {...cors, "Content-Type": "application/json"}});
    if (u.pathname.startsWith("/img/") && req.method === "GET") {
      const r = await env.KV.getWithMetadata("img:" + u.pathname.slice(5), "arrayBuffer");
      return r.value ? new Response(r.value, {headers: {...cors, "Content-Type": r.metadata?.t || "image/jpeg", "Cache-Control": "public,max-age=31536000"}}) : json({error: "not found"}, 404);
    }
    // Passwort: bevorzugt aus dem Secret ADMIN_PASSWORD, sonst aus dem KV-Eintrag mit Schlüssel "ADMIN_PASSWORD"
    const PW = env.ADMIN_PASSWORD || (await env.KV.get("ADMIN_PASSWORD"));
    if (!PW) return json({error: "Passwort fehlt: Secret ADMIN_PASSWORD oder KV-Eintrag ADMIN_PASSWORD anlegen."}, 500);
    // Vergleich in konstanter Zeit (über SHA-256-Hashes gleicher Länge), damit die Antwortzeit nichts über das Passwort verrät
    const enc = new TextEncoder();
    const [h1, h2] = await Promise.all([(req.headers.get("X-Admin-Password") || "").trim(), String(PW).trim()]
      .map(s => crypto.subtle.digest("SHA-256", enc.encode(s))));
    const ok = crypto.subtle.timingSafeEqual(h1, h2);
    if (!ok) return json({error: "unauthorized"}, 401);
    if (u.pathname === "/auth") return json({ok: true});
    if (u.pathname === "/data" && req.method === "PUT") { await env.KV.put("data", await req.text()); return json({ok: true}); }
    if (u.pathname === "/img" && req.method === "POST") {
      const id = crypto.randomUUID();
      await env.KV.put("img:" + id, await req.arrayBuffer(), {metadata: {t: req.headers.get("Content-Type") || "image/jpeg"}});
      return json({url: u.origin + "/img/" + id});
    }
    return json({error: "not found"}, 404);
  }
};
