import {ButtonHTMLAttributes} from "react";
import {cn} from "@/shared/lib/utils";

export const Button = ({className, ...props}: ButtonHTMLAttributes<HTMLButtonElement>) => {
    return (
        <button className={cn("bg-primary text-white rounded-lg py-2 px-4 font-medium text-sm", className)} {...props}>
            {props.children}
        </button>
    );
};