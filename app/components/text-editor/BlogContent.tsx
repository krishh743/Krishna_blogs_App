"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import type { JSONContent } from "@tiptap/core";

import { blogEditorExtensions } from "@/app/lib/blog-editor-extensions";

export default function BlogContent({ content }: { content: JSONContent }) {
  const editor = useEditor({
    extensions: blogEditorExtensions,
    content,
    editable: false,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "prose prose-invert max-w-none",
      },
    },
  });

  return <EditorContent editor={editor} />;
}
