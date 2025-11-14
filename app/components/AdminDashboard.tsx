'use client';

import { useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateOnlyGMT7 } from '@/lib/dateUtils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface DashboardItem {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  status: 'published' | 'draft' | 'deleted';
}

interface AdminDashboardProps {
  items?: DashboardItem[];
  onEdit?: (item: DashboardItem) => void;
  onDelete?: (id: string) => void;
  onCreate?: () => void;
}

const AdminDashboard = forwardRef(function AdminDashboard(
  { items = [], onEdit, onDelete, onCreate }: AdminDashboardProps,
  ref
) {
  const [filter, setFilter] = useState<'all' | 'published' | 'draft' | 'deleted'>('all');
  const filterTriggerRef = useRef<HTMLButtonElement>(null);

  useImperativeHandle(ref, () => ({
    triggerFilter: () => {
      filterTriggerRef.current?.click();
    },
  }));

  const filteredItems = items.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  return (
    <div>
        {/* Actions and Filters */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" ref={filterTriggerRef}>
                Filter: {filter.charAt(0).toUpperCase() + filter.slice(1)} <span className="ml-2 text-xs opacity-50">/</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setFilter('all')}>
                All
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter('published')}>
                Published
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter('draft')}>
                Draft
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter('deleted')}>
                Deleted
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="default" onClick={onCreate}>
            + New Item <span className="ml-2 text-xs opacity-50">/p</span>
          </Button>
        </div>

        {/* Table */}
        <Card>
          {filteredItems.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-muted-foreground">No items found.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-black">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground bg-slate-800/40">
                      Title
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground bg-slate-800/40">
                      Description
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground bg-slate-800/40">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-foreground bg-slate-800/40">
                      Created
                    </th>
                    <th className="px-6 py-3 text-right text-sm font-semibold text-foreground bg-slate-800/40">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr key={item.id} className="border-b border-border hover:bg-muted">
                      <td className="px-6 py-4 text-sm font-medium text-foreground">
                        {item.title}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {item.description.substring(0, 50)}
                        {item.description.length > 50 ? '...' : ''}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                            item.status === 'published'
                              ? 'bg-green-500/20 text-green-400'
                              : item.status === 'draft'
                              ? 'bg-yellow-500/20 text-yellow-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {formatDateOnlyGMT7(item.createdAt)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            onClick={() => onEdit?.(item)}
                            className="text-xs py-1 px-2"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="destructive"
                            onClick={() => onDelete?.(item.id)}
                            className="text-xs py-1 px-2"
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
    </div>
  );
});

AdminDashboard.displayName = 'AdminDashboard';

export default AdminDashboard;
