"use client";

import { useState, useRef, ChangeEvent } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

type Step = "handle" | "upload" | "analyzing" | "preview" | "editor" | "export";

interface MoodBoard {
  id: string;
  handle: string;
  aesthetic: string;
  palette: string[];
  tiles: string[];
  prompt: string;
}

interface Filters {
  preset: "none" | "film" | "pastel";
  grain: boolean;
  brightness: number;
  contrast: number;
  warmth: number;
}

export default function Home() {
  const [step, setStep] = useState<Step>("handle");
  const [handle, setHandle] = useState("");
  const [uploads, setUploads] = useState<File[]>([]);
  const [uploadPreviews, setUploadPreviews] = useState<string[]>([]);
  const [moodBoard, setMoodBoard] = useState<MoodBoard | null>(null);
  const [filters, setFilters] = useState<Filters>({
    preset: "none",
    grain: false,
    brightness: 100,
    contrast: 100,
    warmth: 0,
  });
  const [exportUrl, setExportUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleHandleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (handle.trim()) {
      setStep("upload");
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const validFiles = files.filter(
      (f) => f.type === "image/jpeg" || f.type === "image/png"
    );

    if (validFiles.length + uploads.length > 3) {
      setError("You can only upload exactly 3 images");
      return;
    }

    const newUploads = [...uploads, ...validFiles].slice(0, 3);
    setUploads(newUploads);

    // Create previews
    const newPreviews = newUploads.map((file) => URL.createObjectURL(file));
    setUploadPreviews(newPreviews);
    setError(null);
  };

  const removeUpload = (index: number) => {
    const newUploads = uploads.filter((_, i) => i !== index);
    const newPreviews = uploadPreviews.filter((_, i) => i !== index);
    setUploads(newUploads);
    setUploadPreviews(newPreviews);
  };

  const handleAnalyze = async () => {
    if (uploads.length !== 3) {
      setError("Please upload exactly 3 images");
      return;
    }

    setStep("analyzing");
    setError(null);

    try {
      const response = await fetch("/api/aesthetic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          handle,
          uploads: uploads.map((f) => f.name),
        }),
      });

      if (!response.ok) {
        throw new Error("Analysis failed");
      }

      const data = await response.json();
      setMoodBoard(data);
      setStep("preview");
    } catch (err) {
      setError("Failed to analyze aesthetic. Please try again.");
      setStep("upload");
    }
  };

  const handleExport = async () => {
    if (!moodBoard) return;

    setStep("export");

    try {
      const response = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          handle,
          board: {
            ...moodBoard,
            filters,
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Export failed");
      }

      const data = await response.json();
      setExportUrl(data.downloadUrl);
    } catch (err) {
      setError("Failed to export. Please try again.");
      setStep("editor");
    }
  };

  const getFilterStyle = () => {
    const warmthFilter =
      filters.warmth > 0
        ? `sepia(${filters.warmth / 100})`
        : `hue-rotate(${filters.warmth}deg)`;

    return {
      filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) ${warmthFilter}`,
    };
  };

  const getPresetClass = () => {
    if (filters.preset === "film") return "filter-film";
    if (filters.preset === "pastel") return "filter-pastel";
    return "";
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Fotoa
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            AI-powered mood board generator
          </p>
        </header>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400">
            {error}
          </div>
        )}

        {/* Step 1: Handle Intake */}
        {step === "handle" && (
          <Card className="max-w-md mx-auto">
            <CardHeader>
              <CardTitle>Enter your Instagram handle</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleHandleSubmit} className="space-y-4">
                <div className="flex gap-2">
                  <span className="flex items-center text-gray-500">@</span>
                  <Input
                    type="text"
                    placeholder="username"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    className="flex-1"
                  />
                </div>
                <Button type="submit" className="w-full" disabled={!handle.trim()}>
                  Continue
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Upload Gate */}
        {step === "upload" && (
          <Card className="max-w-lg mx-auto">
            <CardHeader>
              <CardTitle>Upload 3 reference images</CardTitle>
              <p className="text-sm text-gray-500 mt-1">
                Upload exactly 3 JPG or PNG images that represent your aesthetic
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                {[0, 1, 2].map((index) => (
                  <div
                    key={index}
                    className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center relative overflow-hidden dark:border-gray-600"
                  >
                    {uploadPreviews[index] ? (
                      <>
                        <Image
                          src={uploadPreviews[index]}
                          alt={`Upload ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                        <button
                          onClick={() => removeUpload(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                        >
                          x
                        </button>
                      </>
                    ) : (
                      <span className="text-gray-400 text-3xl">+</span>
                    )}
                  </div>
                ))}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                multiple
                onChange={handleFileChange}
                className="hidden"
              />

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploads.length >= 3}
                  className="flex-1"
                >
                  Add Images
                </Button>
                <Button
                  onClick={handleAnalyze}
                  disabled={uploads.length !== 3}
                  className="flex-1"
                >
                  Analyze Aesthetic
                </Button>
              </div>

              <button
                onClick={() => setStep("handle")}
                className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              >
                Back
              </button>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Analyzing */}
        {step === "analyzing" && (
          <Card className="max-w-md mx-auto text-center">
            <CardContent className="py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-white mx-auto mb-4"></div>
              <p className="text-gray-600 dark:text-gray-400">
                Analyzing your aesthetic...
              </p>
            </CardContent>
          </Card>
        )}

        {/* Step 4: Mood Board Preview */}
        {step === "preview" && moodBoard && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl">{moodBoard.aesthetic}</CardTitle>
                    <p className="text-gray-500 mt-1">@{moodBoard.handle}</p>
                  </div>
                  <Button onClick={() => setStep("editor")}>Edit Board</Button>
                </div>
              </CardHeader>
              <CardContent>
                {/* 2x3 Collage */}
                <div className="grid grid-cols-3 grid-rows-2 gap-2 mb-6">
                  {moodBoard.tiles.map((tile, index) => (
                    <div
                      key={index}
                      className="aspect-square relative rounded-lg overflow-hidden"
                    >
                      <Image
                        src={tile}
                        alt={`Tile ${index + 1}`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  ))}
                </div>

                {/* Palette Strip */}
                <div className="flex gap-2 mb-4">
                  {moodBoard.palette.map((color, index) => (
                    <div
                      key={index}
                      className="flex-1 h-12 rounded-lg shadow-inner"
                      style={{ backgroundColor: color }}
                      title={color}
                    />
                  ))}
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                  {moodBoard.prompt}
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 5: Editor */}
        {step === "editor" && moodBoard && (
          <div className="grid md:grid-cols-2 gap-6">
            {/* Preview */}
            <Card>
              <CardHeader>
                <CardTitle>Preview</CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  className={`grid grid-cols-3 grid-rows-2 gap-2 ${getPresetClass()} ${
                    filters.grain ? "filter-grain relative" : ""
                  }`}
                  style={getFilterStyle()}
                >
                  {moodBoard.tiles.map((tile, index) => (
                    <div
                      key={index}
                      className="aspect-square relative rounded-lg overflow-hidden"
                    >
                      <Image
                        src={tile}
                        alt={`Tile ${index + 1}`}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 mt-4">
                  {moodBoard.palette.map((color, index) => (
                    <div
                      key={index}
                      className="flex-1 h-8 rounded"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Controls */}
            <Card>
              <CardHeader>
                <CardTitle>Adjustments</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Presets */}
                <div>
                  <label className="text-sm font-medium mb-2 block">Preset</label>
                  <div className="flex gap-2">
                    {(["none", "film", "pastel"] as const).map((preset) => (
                      <Button
                        key={preset}
                        variant={filters.preset === preset ? "primary" : "outline"}
                        size="sm"
                        onClick={() => setFilters({ ...filters, preset })}
                      >
                        {preset.charAt(0).toUpperCase() + preset.slice(1)}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Grain Toggle */}
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium">Grain</label>
                  <button
                    onClick={() => setFilters({ ...filters, grain: !filters.grain })}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      filters.grain ? "bg-black dark:bg-white" : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white dark:bg-black shadow transform transition-transform ${
                        filters.grain ? "translate-x-6" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                {/* Brightness */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Brightness: {filters.brightness}%
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={filters.brightness}
                    onChange={(e) =>
                      setFilters({ ...filters, brightness: Number(e.target.value) })
                    }
                    className="w-full"
                  />
                </div>

                {/* Contrast */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Contrast: {filters.contrast}%
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="150"
                    value={filters.contrast}
                    onChange={(e) =>
                      setFilters({ ...filters, contrast: Number(e.target.value) })
                    }
                    className="w-full"
                  />
                </div>

                {/* Warmth */}
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Warmth: {filters.warmth > 0 ? "+" : ""}
                    {filters.warmth}
                  </label>
                  <input
                    type="range"
                    min="-30"
                    max="30"
                    value={filters.warmth}
                    onChange={(e) =>
                      setFilters({ ...filters, warmth: Number(e.target.value) })
                    }
                    className="w-full"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setStep("preview")}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button onClick={handleExport} className="flex-1">
                    Export
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 6: Export */}
        {step === "export" && (
          <Card className="max-w-md mx-auto text-center">
            <CardContent className="py-12">
              {exportUrl ? (
                <>
                  <div className="text-5xl mb-4">✓</div>
                  <h2 className="text-xl font-semibold mb-2">Export Ready!</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Your mood board has been created
                  </p>
                  <div className="space-y-3">
                    <a
                      href={exportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Button className="w-full">Download</Button>
                    </a>
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        setStep("handle");
                        setHandle("");
                        setUploads([]);
                        setUploadPreviews([]);
                        setMoodBoard(null);
                        setFilters({
                          preset: "none",
                          grain: false,
                          brightness: 100,
                          contrast: 100,
                          warmth: 0,
                        });
                        setExportUrl(null);
                      }}
                    >
                      Create Another
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 dark:border-white mx-auto mb-4"></div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Creating your export...
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
