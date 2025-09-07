"use client"
import {FormEvent, useState} from "react";
import {useAuth} from "@/features/auth/lib/useAuth";
import {Input} from "@/shared/ui/input/ui/input";
import {Button} from "@/shared/ui/button/ui/Button";
import {toast} from "sonner";

export const AuthForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const {mutate: login, isPending, error} = useAuth({
        onSuccess: () => {
            toast.success("Успех", {description: "Успешная аутентификация"});
        },
        onError: (err) => {
            // eslint-disable-next-line @typescript-eslint/ban-ts-comment
            //@ts-ignore
            toast.error("Ошибка", {description: err.cause.error})
        },
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        login({username, password});
    };

    return (
        <form onSubmit={handleSubmit} className={"max-w-[500px] w-full flex flex-col gap-4"}>
            {error && <div style={{color: 'red'}}>{error.message}</div>}
            <Input
                className={"w-full"}
                placeholder="Имя пользователя"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isPending}
            />
            <Input
                className={"w-full"}
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isPending}
            />
            <Button type="submit" disabled={isPending} className={"w-fit ml-auto"}>
                {isPending ? 'Вход...' : 'Войти'}
            </Button>
        </form>
    );
};