import { Button } from "@/components/ui/button";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

// export const dynamic = "force-dynamic"; //disable caching
// export const revalidate = 0; //disable caching

const Home = async () => {
  const snippets = await prisma.snippet.findMany();
  await new Promise<void>((resolve: () => void) => setTimeout(resolve, 1000));
  console.log("Snippets:", snippets);
  return (
    <>
      <div>
        <h1 className="font-bold text-4xl">Home</h1>
        <div className="flex items-center justify-between">
          <h1>Snippets</h1>
          <Link href="/snippets/new">
            <Button className="cursor-pointer">New</Button>
          </Link>
        </div>
      </div>
      {snippets.map((snippet) => (
        <div
          key={snippet.id}
          className="flex items-center justify-between border border-b-slate-200 py-4 mt-3 rounded-2xl p-3 bg-slate-900 text-slate-100"
        >
          <h1>{snippet.Title}</h1>
          <Link href={`/snippets/${snippet.id}`}>
            <Button variant={"link"} className="text-slate-100 cursor-pointer">
              View
            </Button>
          </Link>
        </div>
      ))}
    </>
  );
};

export default Home;
