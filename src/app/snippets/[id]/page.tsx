import { deleteSnippet } from "@/action";
import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import React from "react";

type SnippetDetailProps = {
  params: { id: string };
};

const SnippetSinglePage: React.FC<SnippetDetailProps> = async ({ params }) => {
  const id = Number(params.id);
  if (isNaN(id)) throw new Error("Invalid snippet ID");

  const snippet = await prisma.snippet.findUnique({ where: { id } });
  console.log("Snippet:", snippet);

  if (!snippet) return <div>Snippet not found</div>;

  const deleteSnippetAction = deleteSnippet.bind(null, snippet.id);

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h1>{snippet.Title}</h1>
        <div className="flex items-center gap-2">
          <Link href={`${snippet.id}/edit`}>
            <Button className="cursor-pointer">Edit</Button>
          </Link>
          <form action={deleteSnippetAction}>
            <Button
              variant="destructive"
              type="submit"
              className="cursor-pointer"
            >
              Delete
            </Button>
          </form>
        </div>
      </div>
      <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg mt-4">
        <code>{snippet.code}</code>
      </pre>
    </div>
  );
};

export default SnippetSinglePage;

export const generateStaticParams = async () => {
  const snippets = await prisma.snippet.findMany();
  return snippets.map((snippet) => ({ id: snippet.id.toString() }));
};
