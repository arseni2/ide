import {sharedFetch} from "@/shared/api/api";
import {NextRequest} from "next/server";
import {UserType} from "@/entities/user/model/model";

export type LoginCredentialsType = {
    username: string;
    password: string;
}

export type LoginResponseType = {
    token: string;
    user: {
        id: string;
        username: string;
        email?: string;
    };
}

export const loginByUsername = (data: LoginCredentialsType) => {
    return sharedFetch<LoginResponseType>("/users/auth", {
        method: "POST",
        body: data,
    })
}

export const userMe = async (req: NextRequest) => {
    //authToken
    const cookiesStore = await req.cookies;
    const token = cookiesStore.get("authToken")?.value;
    return sharedFetch<UserType>("/users/me", {
        token: token || "",
        method: "GET"
    })
}