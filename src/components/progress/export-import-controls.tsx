"use client";

import { useRef, useState } from "react";
import { Download, Trash2, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLearningStore } from "@/stores/useLearningStore";

export function ExportImportControls() {
  const exportProgressJson = useLearningStore((s) => s.exportProgressJson);
  const importProgressJson = useLearningStore((s) => s.importProgressJson);
  const resetAllProgress = useLearningStore((s) => s.resetAllProgress);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [resetOpen, setResetOpen] = useState(false);

  function handleExport() {
    try {
      const json = exportProgressJson();
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `pboverse-progres-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setMessage({ kind: "success", text: "Progres berhasil diekspor sebagai berkas JSON." });
    } catch {
      setMessage({ kind: "error", text: "Gagal mengekspor progres. Coba lagi." });
    }
  }

  async function handleImportFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    try {
      const text = await file.text();
      const result = importProgressJson(text);
      if (result.ok) {
        setMessage({ kind: "success", text: "Progres berhasil diimpor dan dipulihkan." });
      } else {
        setMessage({ kind: "error", text: result.error ?? "Berkas tidak valid." });
      }
    } catch {
      setMessage({ kind: "error", text: "Gagal membaca berkas. Pastikan berkas JSON valid." });
    }
  }

  function handleReset() {
    resetAllProgress();
    setResetOpen(false);
    setMessage({ kind: "success", text: "Seluruh progres telah dihapus dari browser ini." });
  }

  return (
    <div className="rounded-lg border border-[#E6DDCA] bg-[#FFFCF4] p-5">
      <h2 className="text-sm font-semibold text-[#24343C]">Kelola Data Progres</h2>
      <p className="mt-1 text-xs leading-relaxed text-[#6D6656]">
        Data hanya tersimpan di browser perangkat ini (localStorage) dan tidak disinkronkan ke
        cloud. Ekspor berkas JSON untuk mencadangkan atau memindahkan progres.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button type="button" size="sm" variant="secondary" onClick={handleExport}>
          <Download className="h-3.5 w-3.5" aria-hidden="true" /> Ekspor JSON
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload className="h-3.5 w-3.5" aria-hidden="true" /> Impor JSON
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          onChange={handleImportFile}
          aria-label="Pilih berkas JSON progres"
        />
        <Dialog open={resetOpen} onOpenChange={setResetOpen}>
          <DialogTrigger asChild>
            <Button type="button" size="sm" variant="destructive">
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Reset progres
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Hapus seluruh progres belajar?</DialogTitle>
              <DialogDescription>
                Tindakan ini akan menghapus bab selesai, checkpoint, catatan latihan, bookmark,
                riwayat simulasi, dan preferensi dari browser ini. Tindakan tidak dapat dibatalkan.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button type="button" variant="secondary" onClick={() => setResetOpen(false)}>
                Batal
              </Button>
              <Button type="button" variant="destructive" onClick={handleReset}>
                Ya, hapus semua
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {message ? (
        <Alert
          variant={message.kind === "success" ? "success" : "error"}
          className="mt-3 text-xs"
        >
          {message.text}
        </Alert>
      ) : null}
    </div>
  );
}