"use client";

import { PostForm, PostPayload } from "@/components/shared/post-form";
import { updatePostById } from "@/lib/request/post";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import { Post } from "@/types/post";

type EditFormProps = {
  post?: Post;
};

export default function EditForm({ post }: EditFormProps) {
  const params = useParams<{ postId: string }>();

  const handleSubmit = async (values: PostPayload) => {
    const { error } = await updatePostById(params.postId, values);
    if (error) {
      toast.error("Failed to update post.");
      return;
    }
    toast.success("Post updated successfully!");
  };

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Edit Post</h1>
      <PostForm
        onSubmit={handleSubmit}
        defaultValues={post}
        resetStrategy={"OnlyStateReset"}
      >
        <PostForm.Input name="title" label="Title" />
        <PostForm.Textarea name="content" label="Content" />
        <PostForm.Button className="w-full">Edit</PostForm.Button>
      </PostForm>
    </>
  );
}
