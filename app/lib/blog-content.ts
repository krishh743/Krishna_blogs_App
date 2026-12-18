import type { JSONContent } from "@tiptap/core";

const allowedNodeTypes = new Set([
  "doc",
  "paragraph",
  "heading",
  "bulletList",
  "orderedList",
  "listItem",
  "blockquote",
  "codeBlock",
  "hardBreak",
  "horizontalRule",
  "text",
  "image",
]);

const allowedMarkTypes = new Set([
  "bold",
  "italic",
  "strike",
  "code",
  "highlight",
]);

const textAlignments = new Set(["left", "center", "right", "justify"]);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isSafeImageSource(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 2_500_000) {
    return false;
  }

  if (value.startsWith("/") && !value.startsWith("//")) {
    return true;
  }

  if (/^https?:\/\//i.test(value)) {
    try {
      const url = new URL(value);
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  }

  return /^data:image\/(?:png|jpeg|gif|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(
    value
  );
}

function isSafeAttributes(
  type: string,
  attrs: unknown,
  state: { imageSize: number }
): boolean {
  if (attrs === undefined) {
    return true;
  }
  if (!isRecord(attrs)) {
    return false;
  }

  const keys = Object.keys(attrs);
  if (type === "image") {
    if (keys.some((key) => !["src", "alt", "title"].includes(key))) {
      return false;
    }
    if (!isSafeImageSource(attrs.src)) {
      return false;
    }
    state.imageSize += attrs.src.length;
    return (
      state.imageSize <= 2_500_000 &&
      (attrs.alt === undefined ||
        (typeof attrs.alt === "string" && attrs.alt.length <= 500)) &&
      (attrs.title === undefined ||
        (typeof attrs.title === "string" && attrs.title.length <= 500))
    );
  }

  if (type === "heading") {
    return (
      keys.every((key) => ["level", "textAlign"].includes(key)) &&
      (attrs.level === undefined ||
        attrs.level === 1 ||
        attrs.level === 2 ||
        attrs.level === 3) &&
      (attrs.textAlign === undefined ||
        attrs.textAlign === null ||
        (typeof attrs.textAlign === "string" &&
          textAlignments.has(attrs.textAlign)))
    );
  }

  if (type === "paragraph") {
    return (
      keys.every((key) => key === "textAlign") &&
      (attrs.textAlign === undefined ||
        attrs.textAlign === null ||
        (typeof attrs.textAlign === "string" &&
          textAlignments.has(attrs.textAlign)))
    );
  }

  if (type === "orderedList") {
    return (
      keys.every((key) => key === "start") &&
      (attrs.start === undefined ||
        (typeof attrs.start === "number" &&
          Number.isInteger(attrs.start) &&
          attrs.start > 0))
    );
  }

  if (type === "codeBlock") {
    return (
      keys.every((key) => key === "language") &&
      (attrs.language === undefined ||
        attrs.language === null ||
        (typeof attrs.language === "string" &&
          /^[a-z0-9+#.-]{1,50}$/i.test(attrs.language)))
    );
  }

  return keys.length === 0;
}

function validateNode(
  value: unknown,
  state: { count: number; textLength: number; imageSize: number },
  depth: number
): value is JSONContent {
  if (!isRecord(value) || depth > 30 || state.count >= 2_000) {
    return false;
  }

  state.count += 1;
  if (typeof value.type !== "string" || !allowedNodeTypes.has(value.type)) {
    return false;
  }
  if (value.type === "doc" && depth !== 0) {
    return false;
  }

  if (
    Object.keys(value).some(
      (key) => !["type", "attrs", "content", "marks", "text"].includes(key)
    )
  ) {
    return false;
  }

  if (!isSafeAttributes(value.type, value.attrs, state)) {
    return false;
  }

  if (value.type === "text") {
    if (typeof value.text !== "string" || value.content !== undefined) {
      return false;
    }
    state.textLength += value.text.length;
    if (state.textLength > 100_000) {
      return false;
    }
  } else if (value.text !== undefined) {
    return false;
  }

  if (value.marks !== undefined) {
    if (value.type !== "text" || !Array.isArray(value.marks)) {
      return false;
    }

    for (const mark of value.marks) {
      if (
        !isRecord(mark) ||
        typeof mark.type !== "string" ||
        !allowedMarkTypes.has(mark.type) ||
        Object.keys(mark).some((key) => !["type", "attrs"].includes(key))
      ) {
        return false;
      }

      if (mark.attrs !== undefined) {
        if (
          mark.type !== "highlight" ||
          !isRecord(mark.attrs) ||
          Object.keys(mark.attrs).some((key) => key !== "color") ||
          (mark.attrs.color !== undefined &&
            mark.attrs.color !== null &&
            (typeof mark.attrs.color !== "string" ||
              !/^#[\da-f]{3,8}$/i.test(mark.attrs.color)))
        ) {
          return false;
        }
      }
    }
  }

  if (value.content !== undefined) {
    if (!Array.isArray(value.content)) {
      return false;
    }
    for (const child of value.content) {
      if (!validateNode(child, state, depth + 1)) {
        return false;
      }
    }
  }

  if (
    ["doc", "paragraph", "heading", "bulletList", "orderedList", "listItem", "blockquote", "codeBlock"].includes(
      value.type
    ) &&
    value.type !== "paragraph" &&
    value.type !== "heading" &&
    !Array.isArray(value.content)
  ) {
    return false;
  }

  if (
    ["image", "hardBreak", "horizontalRule"].includes(value.type) &&
    value.content !== undefined
  ) {
    return false;
  }

  return true;
}

export function isValidBlogContent(value: unknown): value is JSONContent {
  if (!isRecord(value) || value.type !== "doc" || !Array.isArray(value.content)) {
    return false;
  }

  const state = { count: 0, textLength: 0, imageSize: 0 };
  return validateNode(value, state, 0) && state.textLength > 0;
}
