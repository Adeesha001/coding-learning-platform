export type PracticeCodeFile = "html" | "css" | "js";

export function stripPracticeComments(source: string, file: PracticeCodeFile): string {
  if (file === "html") return source.replace(/<!--[\\s\\S]*?-->/g, "");
  return source
    .replace(/\\*[\\s\\S]*?\\*\\//g, "")
    .replace(/(^|\\s)\\/\\/.*$/gm, "$1");
}

export function validatePracticeCode(
  source: string,
  file: PracticeCodeFile,
  checks: readonly RegExp[]
): boolean {
  const code = stripPracticeComments(source, file);
  return checks.length > 0 && checks.every((pattern) => {
    pattern.lastIndex = 0;
    return pattern.test(code);
  });
}
