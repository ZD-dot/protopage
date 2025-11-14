'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateOnlyGMT7 } from '@/lib/dateUtils';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string ;
  date: string;
  author: string;
}

interface BlogProps {
  posts?: BlogPost[];
}

export default function Blog({ posts = [] }: BlogProps) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h2 className="mb-8 text-3xl font-bold text-foreground">Blog Posts</h2>

      {posts.length === 0 ? (
        <p className="text-muted-foreground">No blog posts yet.</p>
      ) : (
        <div className="grid gap-6">
          {posts.map((post) => (
            <Card key={post.id} className="border-l-4 border-blue-500">
              <CardHeader>
                <CardTitle className="text-foreground">{post.title}</CardTitle>
                <CardDescription>{post.excerpt}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{post.author}</span>
                  <time dateTime={post.date}>{formatDateOnlyGMT7(post.date)}</time>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
