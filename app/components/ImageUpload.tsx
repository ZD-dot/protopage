'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface UploadedImage {
  id: string;
  url: string;
  uploadedAt: string;
}

interface ImageUploadProps {
  onImageUpload?: (image: UploadedImage) => void;
  images?: UploadedImage[];
  onDeleteImage?: (id: string) => void;
}

export default function ImageUpload({
  onImageUpload,
  images = [],
  onDeleteImage,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [expandedImages, setExpandedImages] = useState<Set<string>>(new Set());

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const url = event.target?.result as string;
      setPreview(url);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = () => {
    if (!preview) {
      alert('Please select an image');
      return;
    }
    const newImage: UploadedImage = {
      id: Date.now().toString(),
      url: preview,
      uploadedAt: new Date().toISOString(),
    };
    onImageUpload?.(newImage);
    setPreview(null);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Upload Image</CardTitle>
              <CardDescription>Add random images to your collection</CardDescription>
            </div>
            <span className="text-xs opacity-50">/u</span>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed border-border rounded-lg p-6">
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="image-input"
            />
            <label htmlFor="image-input" className="cursor-pointer">
              {preview ? (
                <div className="space-y-2">
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-h-48 mx-auto rounded"
                  />
                  <p className="text-center text-sm text-muted-foreground">
                    Click to change image
                  </p>
                </div>
              ) : (
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG, GIF up to 10MB
                  </p>
                </div>
              )}
            </label>
          </div>
          {preview && (
            <Button onClick={handleUpload} variant="default" className="w-full">
              Upload Image
            </Button>
          )}
        </CardContent>
      </Card>

      {images.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Uploaded Images ({images.length})</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 max-h-96 overflow-y-auto">
            {images.map((image) => {
              const isExpanded = expandedImages.has(image.id);
              return (
                <div
                  key={image.id}
                  className="border border-border rounded-lg p-3 space-y-2"
                >
                  <button
                    onClick={() => {
                      const newExpanded = new Set(expandedImages);
                      if (newExpanded.has(image.id)) {
                        newExpanded.delete(image.id);
                      } else {
                        newExpanded.add(image.id);
                      }
                      setExpandedImages(newExpanded);
                    }}
                    className="w-full text-left text-sm font-medium text-foreground hover:text-blue-400 transition-colors"
                  >
                    {isExpanded ? '▼' : '▶'} Image {image.id}
                  </button>
                  {isExpanded && (
                    <>
                      <img
                        src={image.url}
                        alt="Uploaded"
                        className="w-full h-32 object-cover rounded"
                      />
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDeleteImage?.(image.id)}
                        className="w-full"
                      >
                        Delete
                      </Button>
                    </>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
