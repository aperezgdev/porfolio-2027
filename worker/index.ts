interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const prefersSpanish = (request: Request) =>
  /^\s*es\b/i.test(request.headers.get("Accept-Language") ?? "");

export default {
  fetch(request: Request, env: Env): Response | Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== "/") return env.ASSETS.fetch(request);

    // Redirección HTTP para que Google no indexe la raíz como duplicado de /es/ o /en/.
    return new Response(null, {
      status: 302,
      headers: {
        Location: `${prefersSpanish(request) ? "/es/" : "/en/"}${url.search}`,
        Vary: "Accept-Language",
        "Cache-Control": "private, no-store",
      },
    });
  },
};
