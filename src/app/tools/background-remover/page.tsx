"use client";

import { useState, useRef } from "react";
import { Upload, Download, Loader2, ImageIcon, AlertCircle } from "lucide-react";

export default function BackgroundRemoverPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [usage, setUsage] = useState<{ remaining: number; limit: number } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (selectedFile: File) => {
    if (!selectedFile.type.startsWith("image/")) {
      setError("Please upload an image file (JPG, PNG, etc.)");
      return;
    }
    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be under 10MB");
      return;
    }

    setFile(selectedFile);
    setError("");
    setResult(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(selectedFile);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) handleFileSelect(droppedFile);
  };

  const handleRemoveBackground = async () => {
    if (!file) return;

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await fetch("/api/background-remover", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Failed to remove background");
        return;
      }

      setResult(data.result);
      if (data.usage) {
        setUsage(data.usage);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!result) return;
    const link = document.createElement("a");
    link.href = result;
    link.download = `pixelcraft-nobg-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-3">
            Background Remover
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto">
            Upload a photo and instantly remove the background with AI. Free plan: 10 per day.
          </p>
          {usage && (
            <p className="text-sm text-teal-600 font-medium mt-2">
              {usage.remaining === Infinity
                ? "Unlimited generations remaining"
                : `${usage.remaining}/${usage.limit} generations remaining today`}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h2 className="text-sm font-semibold text-slate-700 mb-3">Original</h2>
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current?.click()}
              className="relative aspect-square rounded-2xl border-2 border-dashed border-slate-200 hover:border-teal-400 bg-slate-50 cursor-pointer transition-colors overflow-hidden flex items-center justify-center"
            >
              {preview ? (
                <img
                  src={preview}
                  alt="Original"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-center p-6">
                  <Upload className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-500 font-medium">
                    Drop image here or click to upload
                  </p>
                  <p className="text-xs text-slate-400 mt-1">JPG, PNG up to 10MB</p>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) handleFileSelect(f);
                }}
              />
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-slate-700 mb-3">Result</h2>
            <div className="relative aspect-square rounded-2xl border border-slate-200 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgZmlsbD0iI2YxZjVmOSIgPjxyZWN0IGZpbGw9IiNmMWY1ZjkiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIvPjxyZWN0IGZpbGw9IiNlMmU4ZjAiIHg9IjEwIiB5PSIxMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIi8+PC9nPjwvc3ZnPg==')] overflow-hidden flex items-center justify-center">
              {loading ? (
                <div className="text-center">
                  <Loader2 className="w-10 h-10 text-teal-500 animate-spin mx-auto mb-3" />
                  <p className="text-sm text-slate-500">Removing background...</p>
                </div>
              ) : result ? (
                <img
                  src={result}
                  alt="Result"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-center p-6">
                  <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-sm text-slate-400">Result will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {error && (
          <div className="mt-6 flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            {error}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
          <button
            onClick={handleRemoveBackground}
            disabled={!file || loading}
            className="px-8 py-3 bg-gradient-to-r from-teal-500 to-indigo-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:from-teal-600 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              "Remove Background"
            )}
          </button>

          {result && (
            <button
              onClick={handleDownload}
              className="px-8 py-3 bg-white text-slate-700 font-semibold rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download PNG
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
