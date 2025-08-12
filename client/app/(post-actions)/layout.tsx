import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function PostActionsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex h-full flex-col">
      <div className="p-4">
        <Button asChild variant="link">
          <Link href="/">View Posts</Link>
        </Button>
      </div>
      <div className="flex justify-center flex-1 items-center -mt-8">
        <div className="max-w-2xl grow-1">{children}</div>
      </div>
    </div>
  );
}
