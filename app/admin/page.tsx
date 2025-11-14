'use client';

import { useState, useRef } from 'react';
import AdminDashboard from '../components/AdminDashboard';
import CreatePostForm from '../components/CreatePostForm';
import ImageUpload from '../components/ImageUpload';
import { useKeyboardShortcuts } from '@/lib/useKeyboardShortcuts';

interface Item {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  status: 'published' | 'draft' | 'deleted';
}

interface UploadedImage {
  id: string;
  url: string;
  uploadedAt: string;
}

export default function AdminPage() {
  const [items, setItems] = useState<Item[]>([
    {
      id: '1',
      title: 'Sample Post',
      description: 'This is a sample blog post to get you started.',
      createdAt: new Date().toISOString(),
      status: 'published',
    },
  ]);

  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [scrollToImageUpload, setScrollToImageUpload] = useState(false);

  const handleCreate = () => {
    setIsCreateOpen(true);
  };

  const handleScrollToImageUpload = () => {
    setScrollToImageUpload(true);
    setTimeout(() => {
      document.getElementById('image-upload-section')?.scrollIntoView({ behavior: 'smooth' });
      setScrollToImageUpload(false);
    }, 0);
  };

  const adminDashboardRef = useRef<{ triggerFilter: () => void } | null>(null);

  useKeyboardShortcuts({
    onToggleFilter: () => adminDashboardRef.current?.triggerFilter?.(),
    onCreatePost: handleCreate,
    onUploadImage: handleScrollToImageUpload,
  });

  const handleCreateSubmit = (data: {
    title: string;
    description: string;
    status: 'published' | 'draft' | 'deleted';
  }) => {
    const newItem: Item = {
      id: Date.now().toString(),
      title: data.title,
      description: data.description,
      createdAt: new Date().toISOString(),
      status: data.status,
    };
    setItems([...items, newItem]);
  };

  const handleEdit = (item: Item) => {
    alert(`Edit item: ${item.title}`);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const handleImageUpload = (image: UploadedImage) => {
    setImages([...images, image]);
  };

  const handleImageDelete = (id: string) => {
    setImages(images.filter((image) => image.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left side - smaller posts table */}
          <div className="lg:col-span-2">
            <AdminDashboard
              ref={adminDashboardRef}
              items={items}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onCreate={handleCreate}
            />
          </div>
          {/* Right side - image upload */}
          <div id="image-upload-section">
            <ImageUpload
              onImageUpload={handleImageUpload}
              images={images}
              onDeleteImage={handleImageDelete}
            />
          </div>
        </div>
      </div>
      <CreatePostForm
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreateSubmit}
      />
    </div>
  );
}
