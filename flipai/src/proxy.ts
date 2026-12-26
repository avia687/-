import { withAuth } from "next-auth/middleware";

// Protect the authenticated app surface. Unauthenticated users are sent to
// /login (configured via NextAuth `pages.signIn`).
export default withAuth({ pages: { signIn: "/login" } });

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/analyze/:path*",
    "/products/:path*",
    "/settings/:path*",
    "/onboarding/:path*",
    "/admin/:path*",
  ],
};
