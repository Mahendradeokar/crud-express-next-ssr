"use client";

import { PostForm, PostPayload } from "@/components/shared/post-form";
import { createPost } from "@/lib/request/post";
import { toast } from "sonner";

export default function CreatePostPage() {
  const handleSubmit = async (values: PostPayload) => {
    const { error } = await createPost(values);
    if (error) {
      toast.error("Failed to create post.");
    }
    toast.success("Post created successfully!");
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Create Post</h1>
      <PostForm
        onSubmit={handleSubmit}
        defaultValues={{}}
        resetStrategy="fieldAndStateReset"
      >
        <PostForm.Input name="title" label="Title" />
        <PostForm.Textarea name="content" label="Content" />
        <PostForm.Button className="w-full">Create</PostForm.Button>
      </PostForm>
    </>
  );
}
