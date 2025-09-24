"use server";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export const saveSnippet = async (id: number, code: string) => {
  console.log("Saving snippet with ID:", id);
  console.log("New code:", code);
  await prisma.snippet.update({
    where: { id },
    data: { code },
  });
  revalidatePath(`/snippets/${id}`);
  redirect(`/snippets/${id}`);
};

export const deleteSnippet = async (id: number) => {
  await prisma.snippet.delete({
    where: { id },
  });
  revalidatePath("/");
  redirect("/");
};

export const createSnippet = async (
  prevState: { message: string },
  data: FormData
) => {
  try {
    const title = data.get("title");
    const code = data.get("code");

    if (!title || !code) {
      return { message: "Title and Code are required" };
    }

    await prisma.snippet.create({
      data: {
        Title: title as string,
        code: code as string,
      },
    });
  } catch (error) {
    console.error("Error creating snippet:", error);
    return { message: "Failed to create snippet. Please try again." };
  }
  revalidatePath("/");
  redirect("/");
};
