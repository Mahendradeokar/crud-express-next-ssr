"use client";

import { deletePostById } from "@/lib/request/post";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useState } from "react";

import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

type DeletePostProps = {
  postId: string;
};

export default function DeletePost({ postId }: DeletePostProps) {
  const router = useRouter();
  const [isPending, setPending] = useState<boolean>(false);

  const handleDelete = async () => {
    setPending(true);
    const { error } = await deletePostById(postId);
    if (error) {
      toast.error("Failed to delete post.");
      setPending(false);
      return;
    }
    toast.success("Post deleted successfully!");
    router.refresh();
    // No need to setPending(false) because component will unmount after deletion
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          className="flex-1 text-destructive"
          variant="outline"
          disabled={isPending}
        >
          {isPending ? "Deleting..." : "Delete"}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Post</AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to delete this post? This action cannot be
            undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            onClick={handleDelete}
            disabled={isPending}
          >
            {isPending ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
