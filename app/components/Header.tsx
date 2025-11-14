'use client';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function Header() {
  return (
    <header className="border-b border-border bg-background">
      <nav className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-foreground">ProtoPage</h1>
          </div>
          <ul className="flex gap-8 items-center">
            <li>
              <a href="/" className="text-muted-foreground hover:text-foreground">
                Home
              </a>
            </li>
            <li>
              <a href="/blog" className="text-muted-foreground hover:text-foreground">
                Blog
              </a>
            </li>
            <li>
              <a href="/about" className="text-muted-foreground hover:text-foreground">
                About
              </a>
            </li>
            <li>
              <Button asChild variant="default">
                <a href="/admin">Admin</a>
              </Button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
