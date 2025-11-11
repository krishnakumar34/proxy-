export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = url.searchParams.get('u');
    if (!target) return new Response("Missing ?u=", { status: 400 });
    const res = await fetch(target, { headers: { "User-Agent": "Mozilla/5.0" } });
    return new Response(res.body, {
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Content-Type": res.headers.get("Content-Type") || "application/vnd.apple.mpegurl"
      }
    });
  }
}
