import { NextResponse, type NextRequest } from "next/server";

// Sin prefijo de idioma → /en si el navegador prefiere inglés, si no /es.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (/^\/(es|en)(\/|$)/.test(pathname)) return;
  const first = request.headers.get("accept-language")?.split(",")[0]?.trim().toLowerCase() ?? "";
  request.nextUrl.pathname = `/${first.startsWith("en") ? "en" : "es"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Omite _next y cualquier archivo con extensión (icon.svg, /marca/*, /equipo/*).
  matcher: ["/((?!_next|.*\\..*).*)"],
};
