"use client";

import { useState, useRef, ChangeEvent } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";

type Step = "handle" | "upload" | "analyzing" | "board" | "editor" | "exported";

interface BoardData {
  aesthetic: string;
  palette: string[];
  prompt: string;
  tiles: string[];
}

interface Filters {
  brightness: number;
  contrast: number;
  warmth: number;
  preset: "none" | "film" | "pastel" | "grain";
}

const PRESET_CSS: Record<Filters["preset"], string> = {
  none: "",
  film: "sepia(0.3) contrast(1.1) saturate(0.85)",
  pastel: "saturate(0.6) brightness(1.1)",
  grain: "contrast(1.15) brightness(0.95)",
};

export default function Home() {
  const [step, setStep] = useState<Step>("handle");
  const [handle, setHandle] = useState("");
  const [uploads, setUploads] = useState<string[]>([]);
  const [board, setBoard] = useState<BoardData | null>(null);
  const [filters, setFilters] = useState<Filters>({
    brightness: 100,
    contrast: 100,
    warmth: 0,
    preset: "none",
  });
  const [exportResult, setExportResult] = useState<{
    id: string;
    downloadUrl: string;
    message: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;
    const urls: string[] = [];
    for (let i = 0; i < Math.min(files.length, 3); i++) {
      urls.push(URL.createObjectURL(files[i]));
    }
    setUploads(urls);
  };

  const analyze = async () => {
    setStep("analyzing");
    try {
      const res = await fetch("/api/aesthetic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle, uploads }),
      });
      const data: BoardData = await res.json();
      setBoard(data);
      setStep("board");
    } catch {
      alert("Analysis failed. Please try again.");
      setStep("upload");
    }
  };

  const doExport = async () => {
    try {
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ handle, board }),
      });
      const data = await res.json();
      setExportResult(data);
      setStep("exported");
    } catch {
      alert("Export failed.");
    }
  };

  const filterStyle = (): string => {
    const parts: string[] = [];
    parts.push(`brightness(${filters.brightness / 100})`);
    parts.push(`contrast(${filters.contrast / 100})`);
    if (filters.warmth > 0) parts.push(`sepia(${filters.warmth / 100})`);
    const preset = PRESET_CSS[filters.preset];
    if (preset) parts.push(preset);
    return parts.join(" ");
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-violet-700">
        Fotoa
      </h1>
      <p className="mb-8 text-gray-500">
        Photo aesthetic analyzer &amp; mood board creator
      </p>

      {/* Step 1: Handle Intake */}
      {step === "handle" && (
        <Card className="p-6">
          <h2 className="mb-4 text-lg font-semibold">Enter Instagram Handle</h2>
          <div className="flex gap-3">
            <Input
              placeholder="@username"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
            />
            <Button
              disabled={!handle.trim()}
              onClick={() => setStep("upload")}
            >
              Next
            </Button>
          </div>
        </Card>
      )}

      {/* Step 2: Upload Gate */}
      {step === "upload" && (
        <Card className="p-6">
          <h2 className="mb-4 text-lg font-semibold">
            Upload 3 Reference Photos
          </h2>
          <p className="mb-4 text-sm text-gray-500">
            Select up to 3 JPG/PNG images that represent the aesthetic you want
            to analyze.
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png"
            multiple
            className="mb-4 block text-sm"
            onChange={handleFiles}
          />
          {uploads.length > 0 && (
            <div className="mb-4 flex gap-3">
              {uploads.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Upload ${i + 1}`}
                  className="h-24 w-24 rounded-lg object-cover border"
                />
              ))}
            </div>
          )}
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep("handle")}>
              Back
            </Button>
            <Button disabled={uploads.length === 0} onClick={analyze}>
              Analyze Aesthetic
            </Button>
          </div>
        </Card>
      )}

      {/* Analyzing spinner */}
      {step === "analyzing" && (
        <Card className="flex items-center justify-center p-12">
          <div className="text-center">
            <div className="mb-4 inline-block h-10 w-10 animate-spin rounded-full border-4 border-violet-200 border-t-violet-600" />
            <p className="text-gray-500">Analyzing aesthetic&hellip;</p>
          </div>
        </Card>
      )}

      {/* Step 4: Mood Board Preview */}
      {step === "board" && board && (
        <Card className="p-6">
          <h2 className="mb-1 text-lg font-semibold">{board.aesthetic}</h2>
          <p className="mb-4 text-sm text-gray-500">{board.prompt}</p>

          {/* 2×3 tile grid */}
          <div className="mb-4 grid grid-cols-3 grid-rows-2 gap-2">
            {board.tiles.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Tile ${i + 1}`}
                className="aspect-square w-full rounded-lg object-cover"
              />
            ))}
          </div>

          {/* Palette strip */}
          <div className="mb-6 flex gap-1">
            {board.palette.map((color, i) => (
              <div
                key={i}
                className="h-8 flex-1 first:rounded-l-lg last:rounded-r-lg"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep("upload")}>
              Re-upload
            </Button>
            <Button onClick={() => setStep("editor")}>Open Editor</Button>
          </div>
        </Card>
      )}

      {/* Step 5: Editor */}
      {step === "editor" && board && (
        <Card className="p-6">
          <h2 className="mb-4 text-lg font-semibold">Editor</h2>

          {/* Preview grid with filters applied */}
          <div
            className="mb-6 grid grid-cols-3 grid-rows-2 gap-2"
            style={{ filter: filterStyle() }}
          >
            {board.tiles.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Tile ${i + 1}`}
                className="aspect-square w-full rounded-lg object-cover"
              />
            ))}
          </div>

          {/* Presets */}
          <div className="mb-4">
            <p className="mb-2 text-sm font-medium text-gray-700">Presets</p>
            <div className="flex gap-2">
              {(["none", "film", "pastel", "grain"] as const).map((p) => (
                <Button
                  key={p}
                  variant={filters.preset === p ? "primary" : "secondary"}
                  onClick={() => setFilters((f) => ({ ...f, preset: p }))}
                  className="capitalize"
                >
                  {p}
                </Button>
              ))}
            </div>
          </div>

          {/* Sliders */}
          <div className="mb-6 space-y-3">
            {[
              { label: "Brightness", key: "brightness" as const, min: 50, max: 150 },
              { label: "Contrast", key: "contrast" as const, min: 50, max: 150 },
              { label: "Warmth", key: "warmth" as const, min: 0, max: 100 },
            ].map(({ label, key, min, max }) => (
              <label key={key} className="flex items-center gap-3 text-sm">
                <span className="w-20 text-gray-600">{label}</span>
                <input
                  type="range"
                  min={min}
                  max={max}
                  value={filters[key]}
                  onChange={(e) =>
                    setFilters((f) => ({ ...f, [key]: Number(e.target.value) }))
                  }
                  className="flex-1"
                />
                <span className="w-10 text-right tabular-nums text-gray-500">
                  {filters[key]}
                </span>
              </label>
            ))}
          </div>

          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep("board")}>
              Back
            </Button>
            <Button onClick={doExport}>Export</Button>
          </div>
        </Card>
      )}

      {/* Step 6: Exported */}
      {step === "exported" && exportResult && (
        <Card className="p-6 text-center">
          <div className="mb-4 text-4xl">&#10003;</div>
          <h2 className="mb-2 text-lg font-semibold">Export Ready</h2>
          <p className="mb-4 text-sm text-gray-500">{exportResult.message}</p>
          <div className="flex justify-center gap-3">
            <Button variant="secondary" onClick={() => setStep("editor")}>
              Back to Editor
            </Button>
            <Button onClick={() => setStep("handle")}>Start Over</Button>
          </div>
        </Card>
      )}
    </main>
  );
}
