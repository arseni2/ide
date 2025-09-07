import {sharedFetch} from "@/shared/api/api";
import {NoteType} from "@/entities/note/model/model";


export const updateNoteApi = async (id: number, payload: Partial<NoteType>) => {
    return await sharedFetch<NoteType>(`notes/${id}`, {method: "PATCH", body: payload});
}

export const getNoteDetailApi = async (id: number) => {
    return await sharedFetch<NoteType>(`notes/${id}`, {method: "GET"});
}

export const getAllNotesApi = async () => {
    return await sharedFetch<NoteType[]>(`notes`, {method: "GET"});
}

export const createNoteApi = async (name: string) => {
    return await sharedFetch<NoteType>("notes", {method: "POST", body: { name }});
}