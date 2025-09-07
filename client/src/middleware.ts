// middleware.ts

import { NextRequest, NextResponse } from "next/server";
import { userMe } from "@/features/auth/api/api";

const protectedRoutes = ["/dashboard"];

export default async function middleware(req: NextRequest) {
    const path = req.nextUrl.pathname;
    const isProtectedRoute = protectedRoutes.includes(path);

    let user = null;
    try {
        user = await userMe(req); // 👈 теперь принимает req
    } catch (e) {
        console.error("Error fetching user:", e);
    }

    // 🚫 Защищённый маршрут, но нет пользователя → редирект на /auth
    if (isProtectedRoute && !user) {
        return NextResponse.redirect(new URL("/auth", req.url));
    }

    // ✅ Пользователь есть, но попытался зайти на /auth → редирект на /dashboard
    if (path === "/auth" && user) {
        return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    // ✅ Всё остальное — пропускаем
    return NextResponse.next();
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};