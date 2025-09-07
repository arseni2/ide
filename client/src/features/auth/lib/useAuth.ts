import {useMutation} from "@tanstack/react-query";
import {type LoginResponseType} from "@/features/auth/api/api";
import { loginAction } from "@/features/auth/actions/loginAction";

interface UseLoginOptions {
    onSuccess?: (data: LoginResponseType) => void;
    onError?: (error: Error) => void;
}

export const useAuth = ({ onSuccess, onError }: UseLoginOptions = {}) => {
    return useMutation({
        mutationFn: async (credentials: { username: string; password: string }) => {
            // ✅ Вызываем Server Action — он сам установит куки
            const data = await loginAction(credentials);
            return data;
        },
        onSuccess,
        onError,
    });
};