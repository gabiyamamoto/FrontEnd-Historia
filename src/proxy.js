import { clerkClient, clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

// Protege as páginas /admin. As rotas da API fazem a própria verificação (lib/auth.js).
export default clerkMiddleware(async (auth, req) => {
  if (!req.nextUrl.pathname.startsWith("/admin")) return;

  const { userId } = await auth();
  if (!userId) return NextResponse.redirect(new URL("/login", req.url));

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  if (user.publicMetadata?.role !== "admin") {
    return NextResponse.redirect(new URL("/acesso-negado", req.url));
  }
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
