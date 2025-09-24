"use client";
import React, { useState } from "react";
import Editor, { OnChange, OnMount } from "@monaco-editor/react";
import type { Snippet } from "@/generated/prisma";
import { Button } from "./button";
import { saveSnippet } from "@/action";

function MyCodeEditor({ snippet }: { snippet: Snippet }) {
  const [code, setCode] = useState<string>(snippet?.code ?? "");

  const handleEditorChange: OnChange = (value) => {
    setCode(value ?? "");
  };

  const handleEditorDidMount: OnMount = (editor, monaco) => {
    console.log("Editor mounted:", editor, monaco);
  };

  const saveSnippetAction = saveSnippet.bind(null, snippet.id, code);

  return (
    <div className="mx-auto flex flex-col gap-3 items-center">
      <form action={saveSnippetAction} className="w-full">
        <div className="flex items-center justify-between w-full mb-2">
          <h1 className="font-bold text-2xl">Your Code Editor:</h1>
          <Button type="submit" className="cursor-pointer">Save</Button>
        </div>
      </form>
      <Editor
        height="70vh"
        width="90vw"
        language="javascript"
        theme="vs-dark"
        value={code}
        onChange={handleEditorChange}
        onMount={handleEditorDidMount}
        className="border border-slate-200 rounded-lg p-3"
      />
    </div>
  );
}

export default MyCodeEditor;
