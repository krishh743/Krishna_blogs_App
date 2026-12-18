"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import type { JSONContent } from "@tiptap/core";
import React from "react";

import MenuBar from "./menu-bar";
import { Button } from "antd";
import { useRouter } from "next/navigation";
import { blogEditorExtensions } from "@/app/lib/blog-editor-extensions";

interface RichTextEditorProps {
  content: string;
  onChange: (content: JSONContent) => void;
  onPublish: () => void;
  isPublishing: boolean;
}
export default function RichTextEditor({
  content,
  onChange,
  onPublish,
  isPublishing,
}: RichTextEditorProps) {
  const editor = useEditor({
    extensions: blogEditorExtensions,
    content: content,
    editorProps: {
      attributes: {
        class: "min-h-[156px] border rounded-md bg-slate-50 py-2 px-3",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });
  const router = useRouter();

  return (
    <div className="p-4">
      <div className="flex justify-between py-2">
        <Button
          disabled={isPublishing}
          onClick={() => router.back()}
          className="focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
        >
          Go Back
        </Button>

        <Button
          loading={isPublishing}
          onClick={onPublish}
          className="focus:outline-none text-white bg-purple-700 hover:bg-purple-800 focus:ring-4 focus:ring-purple-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 dark:bg-purple-600 dark:hover:bg-purple-700 dark:focus:ring-purple-900"
        >
          {isPublishing ? "Publishing..." : "Preview & Post"}
        </Button>
      </div>
      <div>
        <MenuBar editor={editor} />
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}
