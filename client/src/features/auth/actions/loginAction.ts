"use server"
import {cookies} from "next/headers";
import {redirect} from "next/navigation";
import {loginByUsername, type LoginCredentialsType, type LoginResponseType} from "@/features/auth/api/api";

export async function loginAction(credentials: LoginCredentialsType): Promise<LoginResponseType> {
    const response = await loginByUsername(credentials);

    // ✅ Устанавливаем токен в куки на сервере
    (await cookies()).set("authToken", response.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: 60 * 60 * 24 * 7, // 1 неделя
        path: "/",
    });

    redirect("/dashboard");


    return response;
}