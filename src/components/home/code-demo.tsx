"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeBlock } from "@/components/code/code-block";

interface Demo {
  id: string;
  label: string;
  title: string;
  insight: string;
  slug: string;
  chapter: string;
  code: string;
  output: string;
}

const DEMOS: Demo[] = [
  {
    id: "enkapsulasi",
    label: "Enkapsulasi",
    title: "Data dijaga lewat method",
    insight: "Field privat hanya bisa berubah lewat method yang memvalidasi nilainya.",
    slug: "enkapsulasi-dan-access-modifier",
    chapter: "Bab 03",
    code: `public class Rekening {
    private int saldo = 0;

    public void setor(int jumlah) {
        if (jumlah > 0) {
            saldo += jumlah;
        }
    }

    public int getSaldo() {
        return saldo;
    }
}`,
    output: `setor(50000) -> saldo: 50000
setor(-10)   -> saldo: 50000
// nilai negatif ditolak`,
  },
  {
    id: "pewarisan",
    label: "Pewarisan",
    title: "Turunkan perilaku, timpa yang beda",
    insight: "Kucing mewarisi Hewan, lalu menimpa method suara() dengan perilakunya sendiri.",
    slug: "inheritance-pewarisan",
    chapter: "Bab 04",
    code: `class Hewan {
    void suara() {
        System.out.println("...");
    }
}

class Kucing extends Hewan {
    @Override
    void suara() {
        System.out.println("Meong");
    }
}

public class Demo {
    public static void main(String[] args) {
        Hewan h = new Kucing();
        h.suara();
    }
}`,
    output: `Meong`,
  },
  {
    id: "polimorfisme",
    label: "Polimorfisme",
    title: "Satu tipe, banyak bentuk",
    insight: "Lewat tipe induk Bentuk, method luas() menjalankan versi milik tiap subclass.",
    slug: "polymorphism",
    chapter: "Bab 05",
    code: `abstract class Bentuk {
    abstract double luas();
}

class Persegi extends Bentuk {
    double sisi = 4;
    double luas() { return sisi * sisi; }
}

class Lingkaran extends Bentuk {
    double r = 7;
    double luas() { return Math.PI * r * r; }
}`,
    output: `Persegi   -> 16.0
Lingkaran -> 153.94`,
  },
];

export function CodeDemo() {
  return (
    <Tabs defaultValue={DEMOS[0].id} className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#24343C] text-[#E0B877]">
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5C7F6D]">
              Demo kode
            </p>
            <h2 className="text-lg font-semibold tracking-tight text-[#24343C] sm:text-xl">
              Lihat kode bekerja, bukan cuma dibaca
            </h2>
          </div>
        </div>
        <TabsList className="h-auto flex-wrap justify-start">
          {DEMOS.map((demo) => (
            <TabsTrigger key={demo.id} value={demo.id} className="px-2.5 py-1 text-xs">
              {demo.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {DEMOS.map((demo) => (
        <TabsContent key={demo.id} value={demo.id} className="mt-0">
          <div className="board-card overflow-hidden p-3 sm:p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="text-sm font-semibold text-[#24343C]">{demo.title}</p>
                <p className="text-[11px] text-[#9A9280]">{demo.chapter}</p>
              </div>
              <Link
                href={`/materi/${demo.slug}`}
                className="inline-flex items-center gap-1 rounded-full border border-[#D5DCCF] bg-[#EAF0E9] px-2.5 py-1 text-[11px] font-medium text-[#4A6E5E] transition-colors hover:border-[#AFC2AE]"
              >
                Buka bab <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-3 lg:grid-cols-[1.4fr_0.6fr]">
              <CodeBlock code={demo.code} title={`${demo.label}.java`} maxHeight={330} />

              <div className="flex flex-col gap-3">
                <div className="chalkboard rounded-xl p-3.5">
                  <p className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#8FB0AA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8FBF9A]" aria-hidden="true" />
                    Output
                  </p>
                  <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#A9D3A6]">
                    {demo.output}
                  </pre>
                </div>
                <p className="rounded-xl border border-[#E6DDCA] bg-[#F4EEDF] p-3.5 text-xs leading-relaxed text-[#4A5560]">
                  {demo.insight}
                </p>
              </div>
            </div>
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}