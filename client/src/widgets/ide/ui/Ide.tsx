"use client";

import {Editor, Monaco} from "@monaco-editor/react";
import {editor} from "monaco-editor";
import {useEffect, useState} from "react";
import {ThemeName, THEMES} from "@/widgets/ide/model/model";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger
} from "@/shared/ui/dropdown/ui/dropdown-menu";
import IStandaloneCodeEditor = editor.IStandaloneCodeEditor;

export const Ide = () => {
    const [monacoInstance, setMonacoInstance] = useState<Monaco | null>(null);
    const [theme, setTheme] = useState<ThemeName>("Monokai");

    const handleEditorDidMount = (editor: IStandaloneCodeEditor, monaco: Monaco) => {
        setMonacoInstance(monaco);
    };

    useEffect(() => {
        if (!monacoInstance) return;

        const themeEntry = THEMES[theme];
        if (!themeEntry) {
            console.warn(`Theme not found: ${theme}`);
            return;
        }

        try {
            monacoInstance.editor.defineTheme(themeEntry.id, themeEntry.data);
            monacoInstance.editor.setTheme(themeEntry.id);
        } catch (error) {
            console.error("Failed to apply theme:", error);
        }
    }, [monacoInstance, theme]);

    return (
        <div className={"flex gap-4 flex-col mt-8"}>
            <DropdownMenu>
                <DropdownMenuTrigger className={"w-fit"}>Open</DropdownMenuTrigger>

                <DropdownMenuContent>
                    {/* Секция выбора темы */}
                    <DropdownMenuLabel>Theme</DropdownMenuLabel>
                    {Object.entries(THEMES).map(([key, theme]) => (
                        <DropdownMenuItem
                            key={key}
                            onClick={() => setTheme(key as ThemeName)}
                        >
                            {theme.displayName}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>

            <Editor
                height={"100vh"}
                onMount={handleEditorDidMount}
                options={{
                    colorDecorators: true,
                    readOnly: false,
                }}
                defaultLanguage="javascript"
            />
        </div>
    );
};

export default Ide;