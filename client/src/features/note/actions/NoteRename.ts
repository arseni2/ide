'use server';

import {updateNoteApi} from "@/features/note/api/api";

export async function renameNote(formData: FormData) {
    const title = formData.get('title') as string;

    if (!title?.trim()) {
        throw new Error('Название не может быть пустым');
    }

    return {success: true};
}