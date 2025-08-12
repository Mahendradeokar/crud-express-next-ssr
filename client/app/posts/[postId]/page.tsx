import { getPostById } from "@/lib/request/post";
import { notFound } from "next/navigation";

interface PostPageProps {
  params: Promise<{
    postId: string;
  }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { postId } = await params;

  const post = await getPostById(postId).then((res) => {
    if (res.error) {
      if (res.error.status === 404) {
        notFound();
      }
      throw res.error;
    }
    return res.data;
  });

  return (
    <main className="max-w-2xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-4 capitalize">{post.title}</h1>
      <div className="mb-6 text-gray-700 whitespace-pre-line">
        {post.content}
      </div>
      <div className="text-xs text-gray-500 flex justify-between">
        <span>Created: {new Date(post.createdAt).toLocaleString()}</span>
        <span>Updated: {new Date(post.updatedAt).toLocaleString()}</span>
      </div>
    </main>
  );
}
