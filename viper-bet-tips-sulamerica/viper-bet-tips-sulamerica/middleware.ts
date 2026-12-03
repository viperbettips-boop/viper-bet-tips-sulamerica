import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_LOCALE, LOCALES, isLocale } from "./lib/i18n";

// Redireciona "/" (ou qualquer rota sem idioma) para /{idioma}
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1];
  if (first && isLocale(first)) return NextResponse.next();

  const saved = req.cookies.get("vbt_lang")?.value;
  let locale: string | undefined = saved && isLocale(saved) ? saved : undefined;

  if (!locale) {
    const wanted = (req.headers.get("accept-language") || "")
      .split(",")
      .map((p) => p.split(";")[0].trim().slice(0, 2).toLowerCase());
    locale = wanted.find((c) => (LOCALES as readonly string[]).includes(c));
  }

  const url = req.nextUrl.clone();
  url.pathname = `/${locale || DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
