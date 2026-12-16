import { createHighlighter, type Highlighter, type ThemeRegistration } from "shiki";

export type Tok = { t: string; c: string };

// Colours come from the same tokens as the rest of the site (see :root in globals.css).
const theme: ThemeRegistration = {
  name: "portfolio", type: "dark",
  colors: { "editor.foreground": "#dfe3ee", "editor.background": "#0d1016" },
  settings: [
    { settings: { foreground: "#dfe3ee" } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#586078", fontStyle: "italic" } },
    { scope: ["string", "string.quoted", "punctuation.definition.string"], settings: { foreground: "#8fd0b0" } },
    { scope: ["keyword", "storage", "storage.type", "keyword.control", "keyword.operator.new", "keyword.operator.expression"], settings: { foreground: "#9db4ff" } },
    { scope: ["constant.numeric", "constant.language", "constant.character.escape"], settings: { foreground: "#e0b872" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: "#f0f2f8" } },
    { scope: ["entity.name.type", "support.type", "support.class", "entity.name.class"], settings: { foreground: "#b7c4f2" } },
    { scope: ["punctuation", "meta.brace", "keyword.operator"], settings: { foreground: "#7a8197" } },
  ],
};

export const languages: Record<string, string> = {
  typescript: "TypeScript", javascript: "JavaScript", python: "Python", lua: "Lua", bash: "Bash", json: "JSON", html: "HTML", css: "CSS", tsx: "TSX",
};

let hl: Promise<Highlighter> | undefined;
const get = () => (hl ??= createHighlighter({ themes: [theme], langs: Object.keys(languages) }));

export async function highlight(code: string, lang: string, maxLines?: number): Promise<Tok[][]> {
  const h = await get();
  const { tokens } = h.codeToTokens(code, { lang: lang as never, theme: "portfolio" });
  return tokens.slice(0, maxLines).map((line) => line.map((k) => ({ t: k.content, c: k.color ?? "#dfe3ee" })));
}
