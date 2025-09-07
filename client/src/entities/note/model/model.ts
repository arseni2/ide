import {UserType} from "@/entities/user/model/model";

export type NoteType = {
    name?: string
    code: string
    createdAt: string
    user: UserType
}