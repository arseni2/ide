import { Avatar } from "@/widgets/avatar/ui/Avatar";
import { Button } from "@/shared/ui/button/ui/Button";
import {NoteRenameForm} from "@/features/note/ui/NoteRenameForm";

export const Header = () => {
    return (
        <div className="flex items-center justify-between w-full px-4 py-2 border-b border-gray-300">
            <div className="flex items-center gap-2">
                <Avatar name="test" />
            </div>

            <div className="flex gap-2">
                <NoteRenameForm trigger={<Button>Назвать</Button>} />
                <Button>Пригасить</Button>
            </div>
        </div>
    );
};