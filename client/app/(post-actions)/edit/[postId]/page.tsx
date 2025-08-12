import EditForm from "@/components/post-actions/edit-form";
import { getPostById } from "@/lib/request/post";
import { notFound } from "next/navigation";

interface EditPostPageProps {
  params: Promise<{
    postId: string;
  }>;
}

export default async function EditPost({ params }: EditPostPageProps) {
  const { postId } = await params;

  const postData = await getPostById(postId).then((res) => {
    if (res.error) {
      if (res.error.status === 404) {
        notFound();
      }
      throw res.error;
    }
    return res.data;
  });
  return <EditForm post={postData} />;
}
