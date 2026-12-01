export interface SecurityRequestLike {
  readonly nextUrl: { readonly pathname: string };
}

export interface SecurityResponseLike {
  readonly headers: {
    set(name: string, value: string): void;
  };
}

export function applySecurityHeaders<T extends SecurityResponseLike>(
  request: SecurityRequestLike,
  response: T
): T {
  const appEnv = process.env.APP_ENV ?? process.env.VERCEL_ENV ?? "development";
  const isProd = appEnv === "production";
  const pathname = request.nextUrl.pathname;

  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: https:",
    "font-src 'self' data:",
    "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join("; ");

  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), interest-cohort=()"
  );

  if (isProd) {
    response.headers.set(
      "Strict-Transport-Security",
      "max-age=31536000; includeSubDomains"
    );
  }

  if (!isProd || pathname.startsWith("/design-system")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }

  return response;
}
