import MyCodeEditor from "@/components/ui/editor";
import { prisma } from "@/lib/prisma";
import React from "react";

const EditSnippetPage = async ({ params }: { params: { id: string } }) => {
  const id = parseInt(params.id, 10);

  const snippet = await prisma.snippet.findUnique({ where: { id } });

  if (!snippet) {
    return <div className="p-4 text-red-500">Snippet not found</div>;
  }

  return <MyCodeEditor snippet={snippet} />;
};

export default EditSnippetPage;
