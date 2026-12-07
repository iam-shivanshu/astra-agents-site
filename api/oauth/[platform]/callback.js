// Astra Agents — OAuth callback relay (Vercel Serverless Function).
// Meta / Google cannot redirect to http://127.0.0.1, so they redirect here
// over HTTPS. This function does NOT store, log or exchange the code.
// It immediately redirects the user's own browser back to Astra running
// on that same PC, preserving every query parameter (code, state, error).
// If Astra is not running, the browser will show a connection error —
// the HTML fallback below is only used when there is no code to forward.
export default function handler(req, res) {
  const platform = String(req.query.platform || "").toLowerCase();
  const allowed = ["facebook_page", "instagram", "youtube", "facebook"];
  if (!allowed.includes(platform)) {
    res.status(400).send("Unknown platform.");
    return;
  }
  // Normalise: Astra's local callback expects facebook_page, instagram, youtube.
  const localPlatform = platform === "facebook" ? "facebook_page" : platform;
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(req.query)) {
    if (k === "platform") continue;
    if (Array.isArray(v)) v.forEach((x) => params.append(k, String(x)));
    else if (v !== undefined) params.append(k, String(v));
  }
  if (!params.get("code") && !params.get("error")) {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200).send(
      "<h1>Astra Agents</h1><p>This page only handles logins from Facebook, Instagram or YouTube.</p>" +
      "<p>If you were connecting an account, start Astra on your PC first (double-click Run-Astra.bat), then tap Connect again in Astra.</p>"
    );
    return;
  }
  const target = `http://127.0.0.1:8791/api/oauth/${localPlatform}/callback?${params.toString()}`;
  res.writeHead(302, { Location: target });
  res.end();
}
