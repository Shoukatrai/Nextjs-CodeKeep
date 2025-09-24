"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import * as actions from "@/action";
import { useActionState } from "react";

const CreateSnippetPage = () => {
  const [formStateData, action] = useActionState(actions.createSnippet, {
    message: "",
  });

  return (
    <form action={action}>
      <div className="flex flex-col gap-5 w-1/2 mx-auto mt-20">
        <div className="flex flex-col gap-2">
          <Label htmlFor="title">Title</Label>
          <Input type="text" name="title" id="title" />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="code">Code</Label>
          <Textarea name="code" id="code" rows={10} />
        </div>

        {formStateData.message && (
          <div className="text-sm text-red-800 border p-3 rounded bg-red-200">
            {formStateData.message}
          </div>
        )}

        <Button type="submit" className="my-4">
          Create
        </Button>
      </div>
    </form>
  );
};

export default CreateSnippetPage;
