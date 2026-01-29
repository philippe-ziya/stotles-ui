// Utility functions stub for design environment

export const formatDate = (
  date: Date | string | null,
  _format?: string
): string => {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString();
};

export const isDefined = <T>(value: T | null | undefined): value is T => {
  return value !== null && value !== undefined;
};

export const downloadFile = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

export const generateFilename = (base?: string, extension?: string): string => {
  const name = base || "document";
  const ext = extension || "txt";
  return `${name}.${ext}`;
};

export const normaliseMarkdownText = (text: string): string => text.trim();

export const classNames = (...classes: (string | undefined | false)[]): string => {
  return classes.filter(Boolean).join(" ");
};
