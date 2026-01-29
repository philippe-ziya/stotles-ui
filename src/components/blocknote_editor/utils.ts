import { ReactElement } from "react";
import { Block, BlockNoteEditor, PartialBlock } from "@blocknote/core";
import { docxDefaultSchemaMappings, DOCXExporter } from "@blocknote/xl-docx-exporter";
import { pdfDefaultSchemaMappings, PDFExporter } from "@blocknote/xl-pdf-exporter";
import * as Sentry from "@sentry/react";
import { v4 as uuidv4 } from "uuid";

import toast from "../toast/Toast";

export interface ExportHeaderContent {
  title?: string;
  description?: string;
}

export function isBlockNoteEmpty(blocks: PartialBlock[]): boolean {
  if (!blocks.length) return true;

  if (blocks.length > 1) return false;

  const firstBlock = blocks[0];
  if (firstBlock.type !== "paragraph") return false;

  const content = firstBlock.content;
  if (!content) return true;

  if (typeof content === "string") return content === "";

  if (Array.isArray(content)) {
    return (
      content.length === 0 ||
      (content.length === 1 &&
        typeof content[0] === "object" &&
        "type" in content[0] &&
        content[0].type === "text" &&
        "text" in content[0] &&
        content[0].text === "")
    );
  }

  return false;
}

interface TextInline {
  type: "text";
  text: string;
}

interface LinkInline {
  type: "link";
  content: InlineContent[];
}

type InlineContent = TextInline | LinkInline | { type: string };

interface TableCell {
  content: InlineContent[];
}

interface TableRow {
  cells: TableCell[];
}

interface TableContent {
  rows?: TableRow[];
}

function extractTextFromContent(content: InlineContent[] | string | TableContent): string {
  if (!content) return "";

  if (typeof content === "string") return content;

  if (Array.isArray(content)) {
    return content
      .map((inline) => {
        if (inline.type === "text") {
          return (inline as TextInline).text || "";
        }
        if (inline.type === "link") {
          return extractTextFromContent((inline as LinkInline).content);
        }
        return "";
      })
      .join("");
  }

  return "";
}

function extractPlainText(blocks: Block[]): string {
  try {
    let text = "";

    for (const block of blocks) {
      if (block.type === "table" && block.content) {
        const tableContent = block.content as TableContent | TableRow[];
        const rows = Array.isArray(tableContent) ? tableContent : tableContent.rows || [];

        rows.forEach((row) => {
          if (row && row.cells) {
            row.cells.forEach((cell) => {
              text += extractTextFromContent(cell.content) + " ";
            });
            text += "\n";
          }
        });
      } else {
        text += extractTextFromContent(block.content || []);
        text += "\n";
      }

      if (block.children) {
        text += extractPlainText(block.children);
      }
    }

    return text.trim();
  } catch (e) {
    // Make sure unexpected blocks do not crash the app
    Sentry.captureException(e);
    return "";
  }
}

function countWords(text: string): number {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}

function countCharacters(text: string): number {
  return text.replace(/\s/g, "").length;
}

export function getWordCount(blocks: Block[]): number {
  const text = extractPlainText(blocks);
  return countWords(text);
}

export function getCharacterCount(blocks: Block[]): number {
  const text = extractPlainText(blocks);
  return countCharacters(text);
}

export function getWordAndCharacterCount(blocks: Block[]): { words: number; characters: number } {
  const text = extractPlainText(blocks);
  return {
    words: countWords(text),
    characters: countCharacters(text),
  };
}

/**
 * Validates and safely parses BlockNote initial content from a JSON string
 * @param responseData - The response string from the database (could be JSON or null/undefined)
 * @returns Valid PartialBlock[] array or undefined if invalid/empty
 */
export function validateInitialContent(responseData?: string | null): PartialBlock[] | undefined {
  try {
    // Handle null, undefined, or empty string
    if (!responseData || responseData.trim() === "") {
      return undefined;
    }

    // Handle empty array string
    if (responseData.trim() === "[]") {
      return undefined;
    }

    // Try to parse JSON
    let parsed: unknown;
    try {
      parsed = JSON.parse(responseData);
    } catch (parseError) {
      Sentry.captureException(new Error(`Failed to parse BlockNote content: ${parseError}`), {
        extra: { responseData: responseData.substring(0, 200) }, // Log first 200 chars for debugging
      });
      return undefined;
    }

    // Validate it's an array
    if (!Array.isArray(parsed)) {
      Sentry.captureException(new Error("BlockNote content is not an array"), {
        extra: { parsedType: typeof parsed },
      });
      return undefined;
    }

    // Validate it's not empty
    if (parsed.length === 0) {
      return undefined;
    }

    // Basic validation that blocks have required structure
    const isValidBlockStructure = parsed.every((block) => {
      return (
        typeof block === "object" &&
        block !== null &&
        "type" in block &&
        typeof block.type === "string"
      );
    });

    if (!isValidBlockStructure) {
      Sentry.captureException(new Error("BlockNote content has invalid block structure"));
      return undefined;
    }

    // Return the validated blocks
    return parsed as PartialBlock[];
  } catch (error) {
    // Catch any unexpected errors
    Sentry.captureException(error, {
      tags: { context: "validateInitialContent" },
      extra: { responseData: responseData?.substring(0, 200) },
    });
    return undefined;
  }
}

/**
 * Creates a document with header blocks prepended to the original content
 * @param originalDocument - The original BlockNote document blocks
 * @param headerContent - Optional header content to prepend
 * @returns Modified document with header blocks or original document if no header content
 */
function createDocumentWithHeader(
  originalDocument: Block[],
  headerContent?: ExportHeaderContent,
): Block[] {
  if (!headerContent || !headerContent.title || !headerContent.description) {
    return originalDocument;
  }

  const headerBlocks: Block[] = [];

  // Add title block
  headerBlocks.push({
    id: uuidv4(),
    type: "heading",
    props: {
      level: 1,
      isToggleable: false,
      backgroundColor: "default" as const,
      textColor: "default" as const,
      textAlignment: "left" as const,
    },
    content: [{ type: "text", text: headerContent.title, styles: {} }],
    children: [],
  });

  // Add description block
  headerBlocks.push({
    id: uuidv4(),
    type: "paragraph",
    props: {
      backgroundColor: "default" as const,
      textColor: "default" as const,
      textAlignment: "left" as const,
    },
    content: [{ type: "text", text: headerContent.description, styles: {} }],
    children: [],
  });

  // Add a separator line
  headerBlocks.push({
    id: uuidv4(),
    type: "paragraph",
    props: {
      backgroundColor: "default" as const,
      textColor: "default" as const,
      textAlignment: "center" as const,
    },
    content: [
      {
        type: "text",
        text: "____________________________________________________________________________________",
        styles: {},
      },
    ],
    children: [],
  });

  // Add empty paragraph for spacing
  headerBlocks.push({
    id: uuidv4(),
    type: "paragraph",
    props: {
      backgroundColor: "default" as const,
      textColor: "default" as const,
      textAlignment: "left" as const,
    },
    content: [],
    children: [],
  });

  // Combine header blocks with original document
  return [...headerBlocks, ...originalDocument];
}

export async function getDocxBlob(
  editor: BlockNoteEditor,
  headerContent?: ExportHeaderContent,
): Promise<Blob> {
  const exporter = new DOCXExporter(editor.schema, docxDefaultSchemaMappings);
  const documentToExport = createDocumentWithHeader(editor.document, headerContent);
  const blob = await exporter.toBlob(documentToExport);
  return blob;
}

export async function getPdfDocument(
  editor: BlockNoteEditor,
  headerContent?: ExportHeaderContent,
): Promise<ReactElement> {
  const exporter = new PDFExporter(editor.schema, pdfDefaultSchemaMappings);
  const documentToExport = createDocumentWithHeader(editor.document, headerContent);
  const document = await exporter.toReactPDFDocument(documentToExport);
  return document;
}

export type ContentPosition = "cursor" | "start" | "end" | "replace";

export async function insertContent(
  editor: BlockNoteEditor,
  content: string,
  position: ContentPosition = "end",
  onAfterInsert?: () => void,
): Promise<boolean> {
  try {
    const document = editor.document;
    const parsedBlocks = await editor.tryParseMarkdownToBlocks(content);

    switch (position) {
      case "cursor": {
        await editor.pasteMarkdown(content);
        break;
      }
      case "start": {
        const firstBlock = document[0];
        editor.insertBlocks(parsedBlocks, firstBlock, "before");
        break;
      }
      case "end": {
        if (isBlockNoteEmpty(document)) {
          editor.replaceBlocks(document, parsedBlocks);
        } else {
          const lastBlock = document[document.length - 1];
          editor.insertBlocks(parsedBlocks, lastBlock, "after");
        }
        break;
      }
      case "replace": {
        editor.replaceBlocks(document, parsedBlocks);
        break;
      }
    }
    onAfterInsert?.();
    toast.success("Content inserted into editor");
    return true;
  } catch (error) {
    console.error("Failed to insert content:", error);
    Sentry.captureException(error, {
      tags: { feature: "blocknote-insert-content" },
      extra: { contentLength: content?.length },
    });
    toast.error("Failed to insert content into editor");
    return false;
  }
}
