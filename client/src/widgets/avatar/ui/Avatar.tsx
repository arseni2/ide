import {X} from "lucide-react";

type PropsType = {
    name: string;
    isClose?: boolean;
};
export const Avatar = ({name, isClose}: PropsType) => {
    const cutted = name.slice(0, 2);
    return (
        <div>
            {isClose && (
                <div className={"flex justify-end ml-[27px] mb-[-12px]"}>
                    <X className={"text-red-600"} />
                </div>
            )}
            <div
                className={
                    "rounded-full w-[40px] h-[40px] bg-primary text-white uppercase flex items-center justify-center font-medium"
                }
            >
                {cutted}
            </div>
        </div>
    );
};
