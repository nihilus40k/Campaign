// Cloudflare Worker für die Kampagnenkarte.
// - Lesen (Daten, Bilder) nur mit Zugang: Besucher-Passwort GENERAL_PASSWORD (oder Admin-Passwort) → Zugangs-Token
// - Schreiben nur mit ADMIN_PASSWORD
// Benötigt: KV-Binding "KV". Passwörter jeweils als Secret ODER als KV-Eintrag mit gleichem Namen:
//   ADMIN_PASSWORD   – Bearbeiten
//   GENERAL_PASSWORD – Ansehen (für alle Mitspieler)
// Optional: ALLOWED_ORIGIN = erlaubte Adresse(n) der Website, mit Komma getrennt.
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    const allowed = (env.ALLOWED_ORIGIN || "*").split(",").map(s => s.trim()).filter(Boolean);
    const origin = req.headers.get("Origin") || "";
    const allowOrigin = allowed.includes("*") ? "*" : (allowed.includes(origin) ? origin : allowed[0]);
    const cors = {"Access-Control-Allow-Origin": allowOrigin, "Vary": "Origin",
      "Access-Control-Allow-Headers": "Content-Type,X-Admin-Password,X-View-Password,X-View-Token",
      "Access-Control-Allow-Methods": "GET,PUT,POST,OPTIONS"};
    const json = (b, s = 200) => new Response(JSON.stringify(b), {status: s, headers: {...cors, "Content-Type": "application/json", "Cache-Control": "no-store"}});
    if (req.method === "OPTIONS") return new Response(null, {headers: cors});
    if (!env.KV) return json({error: "KV-Binding fehlt: unter Settings → Bindings einen KV-Namespace mit Variablenname KV hinzufügen."}, 500);

    // --- Hilfsfunktionen ---
    const enc = new TextEncoder();
    const sha = async s => crypto.subtle.digest("SHA-256", enc.encode(s));
    const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, "0")).join("");
    const same = async (a, b) => crypto.subtle.timingSafeEqual(await sha(String(a ?? "").trim()), await sha(String(b ?? "").trim())); // konstante Zeit
    const secret = async name => env[name] || (await env.KV.get(name));

    const ADMIN = await secret("ADMIN_PASSWORD");
    const VIEW = await secret("GENERAL_PASSWORD");
    if (!ADMIN) return json({error: "Passwort fehlt: Secret ADMIN_PASSWORD oder KV-Eintrag ADMIN_PASSWORD anlegen."}, 500);
    if (!VIEW) return json({error: "Passwort fehlt: Secret GENERAL_PASSWORD oder KV-Eintrag GENERAL_PASSWORD anlegen."}, 500);

    // Zugangs-Token = Hash aus Besucher-Passwort. Ändert sich das Passwort, werden alle Tokens ungültig.
    const token = hex(await sha("kampagnenkarte-view:" + VIEW.trim()));
    const isAdmin = await same(req.headers.get("X-Admin-Password"), ADMIN);
    const given = req.headers.get("X-View-Token") || u.searchParams.get("t") || "";
    const canView = isAdmin || (await same(given, token));

    // --- Anmelden als Besucher: Passwort gegen Token tauschen ---
    if (u.pathname === "/view-login" && req.method === "POST") {
      const pw = req.headers.get("X-View-Password") || "";
      if (await same(pw, VIEW) || await same(pw, ADMIN)) return json({token});
      return json({error: "unauthorized"}, 401);
    }

    // --- Lesen: nur mit Zugang ---
    if (u.pathname === "/data" && req.method === "GET") {
      if (!canView) return json({error: "unauthorized"}, 401);
      return new Response((await env.KV.get("data")) || "null", {headers: {...cors, "Content-Type": "application/json", "Cache-Control": "no-store"}});
    }
    if (u.pathname.startsWith("/img/") && req.method === "GET") {
      if (!canView) return json({error: "unauthorized"}, 401);
      const r = await env.KV.getWithMetadata("img:" + u.pathname.slice(5), "arrayBuffer");
      return r.value ? new Response(r.value, {headers: {...cors, "Content-Type": r.metadata?.t || "image/jpeg", "Cache-Control": "private,max-age=86400", "X-Content-Type-Options": "nosniff"}}) : json({error: "not found"}, 404);
    }

    // --- Schreiben: nur Admin ---
    if (!isAdmin) return json({error: "unauthorized"}, 401);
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
