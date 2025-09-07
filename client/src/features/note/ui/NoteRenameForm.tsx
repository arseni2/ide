"use client"
import {ReactNode, useTransition} from "react";
import {Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger} from "@/shared/ui/dialog/ui/dialog";
import {Input} from "@/shared/ui/input/ui/input";
import {Button} from "@/shared/ui/button/ui/Button";
import { renameNote } from '@/features/note/actions/NoteRename';

type PropsType = {
     trigger: ReactNode
}

export const NoteRenameForm = ({trigger}: PropsType) => {
    const [isPending, startTransition] = useTransition();
    return (
        <Dialog>
            <DialogTrigger>{trigger}</DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Сохранить записку</DialogTitle>

                </DialogHeader>
                <form action={renameNote} className={"flex flex-col gap-2"}>
                    <Input name={"title"} placeholder={"name"} />
                    <Button>
                        {isPending ? 'Сохранение...' : 'Сохранить'}
                    </Button>
                </form>
            </DialogContent>
        </Dialog>
    );
};