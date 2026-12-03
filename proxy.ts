import { NextResponse, type NextRequest } from 'next/server'
import { createServerClient } from '@supabase/ssr'

type Role = 'customer' | 'advisor' | 'admin' | 'tipgeber' | 'insurance'

function hasPrefixSegment(pathname: string, base: string) {
  return pathname === base || pathname.startsWith(base + '/')
}

function isProtectedPath(pathname: string) {
  return (
    hasPrefixSegment(pathname, '/app') ||
    hasPrefixSegment(pathname, '/advisor') ||
    hasPrefixSegment(pathname, '/admin') ||
    hasPrefixSegment(pathname, '/tippgeber') ||
    hasPrefixSegment(pathname, '/versicherung')
  )
}

function roleHome(r: Role) {
  if (r === 'admin') return '/admin'
  if (r === 'advisor') return '/advisor'
  if (r === 'tipgeber') return '/tippgeber'
  if (r === 'insurance') return '/versicherung'
  return '/app'
}

function isAllowedNext(r: Role, nextPath: string) {
  if (!nextPath || !isProtectedPath(nextPath.split(/[?#]/)[0]) || nextPath.includes('\\')) return false
  if (nextPath.startsWith('/login')) return false

  if (hasPrefixSegment(nextPath, '/admin')) return r === 'admin'
  if (hasPrefixSegment(nextPath, '/advisor')) return r === 'advisor' || r === 'admin'
  if (hasPrefixSegment(nextPath, '/tippgeber')) return r === 'tipgeber' || r === 'admin'
  if (hasPrefixSegment(nextPath, '/versicherung')) return r === 'insurance' || r === 'admin'
  if (hasPrefixSegment(nextPath, '/app')) return r === 'customer'
  return true
}

const publicPages = new Set(["/", "/baufinanzierung", "/privatkredit", "/kontakt", "/impressum", "/datenschutz", "/agb", "/passwort-vergessen", "/portal-datenschutz"])
const casePages = ["/onlinekredit", "/kredit-ohne-schufa/antrag", "/kreditanfrage/antrag", "/finanzanalyse/aktivieren", "/live", "/signatur", "/baufinanzierung/auswahl", "/privatkredit/live"]

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (publicPages.has(pathname) || pathname === "/anfragen" ||
      ["/fonts", "/bilder", "/.well-known", "/_next"].some(base => hasPrefixSegment(pathname, base)) ||
      /^\/[^/]+\.(?:avif|webp|png|jpe?g|svg|ico|mjs|woff2?|ttf|css|js|pdf|xml|txt|webmanifest)$/i.test(pathname)) {
    return NextResponse.next()
  }
  const portal = isProtectedPath(pathname)
  const authRoute = hasPrefixSegment(pathname, "/auth") || pathname === "/einladung" || pathname === "/login"
  const api = hasPrefixSegment(pathname, "/api")
  const casePage = casePages.some(base => hasPrefixSegment(pathname, base))
  // Only current pages and authenticated portal routes are publicly navigable.
  // Discard legacy query parameters, which can include personal case references.
  if (!portal && !authRoute && !api && !casePage && (req.method === "GET" || req.method === "HEAD")) {
    return NextResponse.redirect(new URL("/", req.url), 308)
  }
  // Case links may be reopened from within an authenticated portal.
  if ((portal || casePage) && !req.cookies.getAll().some(cookie => cookie.name.startsWith("sb-"))) {
    return NextResponse.redirect(new URL("/", req.url), 307)
  }
  const res = NextResponse.next()

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return req.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            res.cookies.set(name, value, options)
          })
        },
      },
    }
  )


  // ✅ robust: liest die Session aus den Cookies (wenn vorhanden)
  const { data: { user } } = await supabase.auth.getUser()

  if (!user && (portal || casePage)) {
    return NextResponse.redirect(new URL("/", req.url), 307)
  }

  if (user) {
    const { data: role } = await supabase.rpc('get_my_role')
    const r = (role ?? 'customer') as Role

    // logged in -> /login -> redirect to allowed next or home
    if (pathname === '/login') {
      const next = req.nextUrl.searchParams.get('next') || ''
      const dest = next && isAllowedNext(r, next) ? next : roleHome(r)

      const url = req.nextUrl.clone()
      url.pathname = dest
      url.search = ''
      return NextResponse.redirect(url)
    }

    // guards
    if (hasPrefixSegment(pathname, '/admin') && r !== 'admin') {
      const url = req.nextUrl.clone()
      url.pathname = roleHome(r)
      url.search = ''
      return NextResponse.redirect(url)
    }

    if (hasPrefixSegment(pathname, '/advisor') && !(r === 'advisor' || r === 'admin')) {
      const url = req.nextUrl.clone()
      url.pathname = roleHome(r)
      url.search = ''
      return NextResponse.redirect(url)
    }

    if (hasPrefixSegment(pathname, '/tippgeber') && !(r === 'tipgeber' || r === 'admin')) {
      const url = req.nextUrl.clone()
      url.pathname = roleHome(r)
      url.search = ''
      return NextResponse.redirect(url)
    }

    if (hasPrefixSegment(pathname, '/versicherung') && !(r === 'insurance' || r === 'admin')) {
      const url = req.nextUrl.clone()
      url.pathname = roleHome(r)
      url.search = ''
      return NextResponse.redirect(url)
    }

    if (hasPrefixSegment(pathname, '/app') && (r === 'admin' || r === 'advisor' || r === 'tipgeber' || r === 'insurance')) {
      const url = req.nextUrl.clone()
      url.pathname = roleHome(r)
      url.search = ''
      return NextResponse.redirect(url)
    }
  }

  return res
}

// ✅ WICHTIG: Hier nicht auf "matcher regex" verlassen.
// Wenn dein Proxy als Middleware-ähnlich läuft, filterst du Icons besser direkt in deinem "Proxy Hook".
// Falls du wirklich Next middleware matcher nutzt: lass das hier drin:
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|apple-touch-icon.png|icon.png|site.webmanifest|robots.txt|sitemap.xml|sitemap-index.xml).*)',
  ],
}
