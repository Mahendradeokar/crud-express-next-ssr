import { getAllPosts } from "@/lib/request/post";
import Link from "next/link";
import { Post } from "@/types/post";
import { Button } from "@/components/ui/button";
import DeletePost from "@/components/post-actions/delete-post";

export default async function Home() {
  const posts: Post[] = await getAllPosts().then((res) => {
    if (res.error) throw res.error;
    return res.data;
  });

  return (
    <main className="max-w-2xl mx-auto pb-8 px-4">
      <div className="flex items-center justify-between py-6 sticky top-0 bg-background">
        <h1 className="text-3xl font-bold">Posts</h1>
        <Button asChild>
          <Link href="/create">Create Post</Link>
        </Button>
      </div>
      {posts.length === 0 ? (
        <div className="text-center text-gray-500 mt-12">No posts found.</div>
      ) : (
        <ul className="space-y-6">
          {posts.map((post) => (
            <li
              key={post.id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
            >
              <Link href={`/posts/${post.id}`} className="block">
                <h2 className="text-xl font-semibold mb-2 capitalize">
                  {post.title}
                </h2>
                <p className="text-gray-700 mb-2 line-clamp-2">
                  {post.content}
                </p>
                <div className="text-xs text-gray-500 flex justify-between">
                  <span>
                    Created: {new Date(post.createdAt).toLocaleString()}
                  </span>
                  <span>
                    Updated: {new Date(post.updatedAt).toLocaleString()}
                  </span>
                </div>
              </Link>
              <div className="flex mt-3 gap-1">
                <Button className="flex-1" variant="link" asChild>
                  <Link href={`/edit/${post.id}`}>Edit</Link>
                </Button>
                <DeletePost postId={post.id} key={post.id} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
