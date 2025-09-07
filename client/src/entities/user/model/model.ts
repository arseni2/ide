import {NoteType} from "@/entities/note/model/model";

export type UserType = {
    username: string
    createdAt: string
    password: string
    notes: NoteType[]
}