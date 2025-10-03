// components/Editor.tsx
"use client";

import "@blocknote/core/fonts/inter.css";
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/shadcn";
import "@blocknote/shadcn/style.css";

export default function Editor() {
  // ایجاد نمونهٔ editor
  const editor = useCreateBlockNote();

  // می‌تونی props اضافه کنی، یا shadCNComponents برای سفارشی‌سازی پاس بدی
  return <BlockNoteView editor={editor} />;
}
