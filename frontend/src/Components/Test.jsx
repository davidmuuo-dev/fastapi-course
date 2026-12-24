import { useState } from "react";
import { FileUpload } from "@/components/motion/file-upload";

export function CoverPhotoUpload({ onFileSelect, onUploadComplete }) {
  const [items, setItems] = useState([]);

  const uploadSingleFile = async (item) => {
    // Replace any previous file and mark this one as uploading
    setItems([{ ...item, status: "uploading", progress: 0, error: undefined }]);

    try {
      const formData = new FormData();
      formData.append("file", item.file); // Raw File object for FastAPI UploadFile

      const response = await fetch("http://localhost:8000/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Upload failed");
      const data = await response.json();

      // Mark upload complete
      setItems([{ ...item, status: "success", progress: 100 }]);
      onUploadComplete?.(data); // e.g. pass back the saved image URL
    } catch (err) {
      setItems([
        {
          ...item,
          status: "error",
          error: err.message || "Failed to upload image",
        },
      ]);
    }
  };

  return (
    <div className="w-full max-w-md">
      <FileUpload
        value={items}
        variant="centered"
        maxFiles={1}
        accept="image/png, image/jpeg, image/webp"
        onValueChange={(nextItems) => {
          // Keep only the latest item if the user drops a replacement
          const latest = nextItems.slice(-1);
          setItems(latest);
          if (latest.length === 0) onFileSelect?.(null);
        }}
        onFilesAdded={(addedItems) => {
          const fileItem = addedItems[0];
          if (!fileItem) return;

          onFileSelect?.(fileItem.file);
          uploadSingleFile(fileItem);
        }}
        onRetry={(item) => uploadSingleFile(item)}
        onRemove={() => {
          setItems([]);
          onFileSelect?.(null);
        }}
        title="Upload cover photo"
        description="PNG, JPG, or WEBP (recommended 1200×630)"
      />
    </div>
  );
}
