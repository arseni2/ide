"use client"
import {QueryClientProvider} from "@tanstack/react-query";
import {QueryClient} from "@tanstack/query-core";
import {type ReactNode} from "react";

type PropsType = {
    children: ReactNode;
}

export const ReactQuery = (props: PropsType) => {
    const queryClient = new QueryClient()

    return (
        <QueryClientProvider client={queryClient}>
            {props.children}
        </QueryClientProvider>
    );
};