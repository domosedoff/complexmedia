import { NextRequest, NextResponse } from "next/server";

const privateHeaders = {
  "X-Robots-Tag": "noindex, nofollow, noarchive",
  "Cache-Control": "private, no-store",
};

export function middleware(request: NextRequest) {
  const user = process.env.SEO_DASHBOARD_USER;
  const password = process.env.SEO_DASHBOARD_PASSWORD;

  if (!user || !password) {
    return new NextResponse("SEO dashboard is not configured", { status: 503, headers: privateHeaders });
  }

  try {
    const [scheme, credentials] =
      request.headers.get("authorization")?.split(" ") ?? [];
    const decoded =
      scheme === "Basic" && credentials ? atob(credentials) : "";
    const separator = decoded.indexOf(":");
    const login = separator >= 0 ? decoded.slice(0, separator) : "";
    const secret = separator >= 0 ? decoded.slice(separator + 1) : "";

    if (login === user && secret === password) {
      return NextResponse.next({ headers: privateHeaders });
    }
  } catch {
    // Некорректный Authorization обрабатывается как отсутствие доступа.
  }

  return new NextResponse("Требуется авторизация", {
    status: 401,
    headers: { ...privateHeaders, "WWW-Authenticate": 'Basic realm="ComplexMedia SEO"' },
  });
}

export const config = {
  matcher: "/seo-dashboard/:path*",
};
