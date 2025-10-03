// components/DynamicEditor.tsx
"use client";

import dynamic from "next/dynamic";

// dynamic import با غیرفعال‌سازی SSR
export const Editor = dynamic(() => import("./Editor"), { ssr: false });
