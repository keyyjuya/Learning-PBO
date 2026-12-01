import type { ChapterData } from "@/types/curriculum";

export const chapter06: ChapterData = {
  id: "chapter-06",
  number: 6,
  slug: "abstract-class-dan-interface",
  title: "Abstract Class dan Interface",
  subtitle: "Merancang template class dasar dengan abstract class serta kontrak perilaku dengan interface.",
  estimatedMinutes: 30,
  sourceFile: "Modul 6 - Abstract Class dan Interface.pdf",
  sourcePagesCount: 15,
  introduction:
    "Pada bab sebelumnya kita melihat bagaimana subclass dapat meng-override method superclass. Namun, kadang ada konsep yang terlalu umum untuk dibuat menjadi object nyata—seperti Hewan secara umum—atau ada kemampuan khusus seperti Terbang yang bisa dimiliki oleh makhluk hidup (Burung) maupun benda mati (Pesawat). BAB 6 membahas abstract class dan interface untuk merancang arsitektur program yang lebih rapi dan terstruktur.",
  learningObjectives: [
    "Menjelaskan konsep abstract class dan alasan tidak dapat diinstansiasi langsung.",
    "Menjelaskan konsep interface sebagai kontrak perilaku.",
    "Membedakan ciri dan kegunaan abstract class dengan interface.",
    "Mengimplementasikan abstract class dengan keyword abstract dan extends.",
    "Mengimplementasikan interface dengan keyword interface dan implements.",
    "Menggabungkan abstract class dan interface serta menggunakan instanceof.",
  ],
  conceptOverview:
    "Abstract class berperan sebagai template dasar yang boleh memiliki atribut, constructor, method biasa (berisi implementasi), dan method abstract (tanpa isi), tetapi tidak dapat di-new secara langsung. Interface berperan sebagai kontrak kemampuan yang mendefinisikan apa yang harus dilakukan, dan satu class dapat mengimplementasikan lebih dari satu interface sekaligus.",
  sections: [
    {
      id: "abstract-class",
      title: "1. Pengertian & Ciri-Ciri Abstract Class",
      sourceType: "source-based",
      sourcePage: "Hal. 1–4",
      paragraphs: [
        "Abstract class adalah class yang tidak dapat dibuat object-nya secara langsung (new Hewan() akan menghasilkan error kompilasi). Class ini berfungsi sebagai template dasar bagi subclass konkret.",
      ],
      bulletPoints: [
        "Menggunakan keyword abstract pada deklarasi class dan method tanpa isi (abstract void suara();).",
        "Dapat memiliki atribut, constructor (dipanggil lewat super() oleh subclass), dan method biasa yang sudah memiliki isi (seperti makan()).",
        "Subclass konkret wajib mengimplementasikan seluruh method abstract dari induknya, kecuali subclass tersebut juga dideklarasikan abstract.",
      ],
    },
    {
      id: "interface-java",
      title: "2. Pengertian & Ciri-Ciri Interface",
      sourceType: "source-based",
      sourcePage: "Hal. 4–7",
      paragraphs: [
        "Interface adalah rancangan berupa kontrak perilaku yang menentukan apa yang harus dilakukan, sementara class pengimplementasinya menentukan bagaimana cara melakukannya.",
      ],
      bulletPoints: [
        "Dideklarasikan dengan keyword interface dan diterapkan pada class dengan keyword implements.",
        "Tidak dapat diinstansiasi langsung menjadi object.",
        "Method yang diimplementasikan dari interface pada class wajib ditulis public (kesalahan umum di Hal. 12: lupa menulis public saat override method interface).",
        "Satu class dapat mengimplementasikan lebih dari satu interface sekaligus.",
      ],
    },
    {
      id: "perbedaan-dan-kombinasi",
      title: "3. Perbedaan Abstract Class vs Interface & Kombinasinya",
      sourceType: "source-based",
      sourcePage: "Hal. 7–12",
      paragraphs: [
        "Gunakan abstract class untuk hubungan \"adalah\" (is-a) dengan template umum, dan gunakan interface untuk menambahkan kemampuan tertentu pada class yang mungkin berbeda jenis (misalnya Burung dan Pesawat sama-sama implements Terbang).",
      ],
      table: {
        headers: ["Aspek", "Abstract Class", "Interface"],
        rows: [
          ["Keyword", "abstract class", "interface"],
          ["Cara Menggunakan", "extends (hanya 1 class)", "implements (bisa banyak interface)"],
          ["Object Langsung", "Tidak bisa", "Tidak bisa"],
          ["Method Biasa", "Bisa memiliki method biasa", "Umumnya berisi method yang harus diimplementasikan"],
          ["Atribut", "Bisa memiliki atribut biasa", "Biasanya digunakan untuk konstanta"],
          ["Constructor", "Bisa memiliki constructor", "Tidak memiliki constructor"],
        ],
      },
      note: "Pada studi kasus SistemHewan (Hal. 11–12), class Burung menggabungkan keduanya: class Burung extends Hewan implements Terbang, lalu dicek di loop menggunakan if (h instanceof Terbang) { Terbang t = (Terbang) h; t.terbang(); }.",
    },
  ],
  terminology: [
    { term: "Abstract Class", definition: "Class template bermodifier abstract yang tidak dapat dibuat object secara langsung.", sourcePage: "Hal. 1, 3" },
    { term: "Abstract Method", definition: "Method tanpa body/implementasi di dalam abstract class yang wajib diisi oleh subclass konkret.", sourcePage: "Hal. 2–3" },
    { term: "Interface", definition: "Kontrak perilaku berisi daftar method yang wajib diimplementasikan oleh class yang menggunakannya.", sourcePage: "Hal. 4–5" },
    { term: "implements", definition: "Keyword yang digunakan class untuk menerapkan satu atau lebih interface.", sourcePage: "Hal. 6" },
    { term: "instanceof", definition: "Operator untuk memeriksa apakah suatu object merupakan instance dari class atau interface tertentu sebelum casting.", sourcePage: "Hal. 11–12" },
  ],
  codeExamples: [
    {
      id: "ch06-ex-1",
      title: "Kombinasi Abstract Class, Interface, dan instanceof",
      description: "Studi kasus SistemHewan dari Modul 6 yang menggabungkan abstract class Hewan, interface Terbang, serta pengecekan instanceof.",
      sourceType: "source-based",
      sourcePage: "Hal. 9–12",
      code: `abstract class Hewan {
    String nama;
    int umur;

    Hewan(String nama, int umur) {
        this.nama = nama;
        this.umur = umur;
    }

    abstract void suara();

    void tampilInfo() {
        System.out.println("Nama : " + nama);
        System.out.println("Umur : " + umur + " tahun");
    }
}

interface Terbang {
    void terbang();
}

class Kucing extends Hewan {
    String ras;

    Kucing(String nama, int umur, String ras) {
        super(nama, umur);
        this.ras = ras;
    }

    @Override
    void suara() {
        System.out.println(nama + " mengeong: Meow!");
    }
}

class Burung extends Hewan implements Terbang {
    String warna;

    Burung(String nama, int umur, String warna) {
        super(nama, umur);
        this.warna = warna;
    }

    @Override
    void suara() {
        System.out.println(nama + " berkicau: Cuit... cuit...");
    }

    @Override
    public void terbang() {
        System.out.println(nama + " terbang dengan mengepakkan sayap.");
    }
}

public class SistemHewan {
    public static void main(String[] args) {
        Hewan[] daftarHewan = {
            new Kucing("Milo", 2, "Persia"),
            new Burung("Rio", 1, "Hijau")
        };

        for (Hewan h : daftarHewan) {
            h.tampilInfo();
            h.suara();
            if (h instanceof Terbang) {
                Terbang t = (Terbang) h;
                t.terbang();
            }
            System.out.println("--------------------");
        }
    }
}`,
      expectedOutput: `Nama : Milo
Umur : 2 tahun
Milo mengeong: Meow!
--------------------
Nama : Rio
Umur : 1 tahun
Rio berkicau: Cuit... cuit...
Rio terbang dengan mengepakkan sayap.
--------------------`,
      walkthrough: [
        "Hewan tidak bisa di-new langsung, tetapi tetap boleh menjadi tipe array Hewan[] daftarHewan.",
        "Burung mewarisi Hewan (extends) sekaligus memenuhi kontrak Terbang (implements).",
        "Perhatikan keyword public pada public void terbang() di class Burung karena method interface secara default bersifat public.",
        "if (h instanceof Terbang) memastikan hanya object yang mengimplementasikan Terbang (yaitu Rio) yang di-cast dan memanggil terbang().",
      ],
    },
  ],
  diagram: {
    title: "Template Abstract Class vs Kontrak Interface",
    caption: "Ilustrasi perbedaan peran abstract class Hewan (template is-a) dan interface Terbang (kontrak kemampuan) dari Modul 6 Hal. 2 & 5.",
    type: "abstract-interface",
  },
  commonMistakes: [
    {
      title: "Mencoba membuat object langsung dari Abstract Class atau Interface",
      description: "Menulis Hewan h = new Hewan(); atau Terbang t = new Terbang(); menyebabkan error kompilasi.",
      wrongCode: `Hewan h = new Hewan("Milo"); // ERROR kompilasi`,
      fixedCode: `Hewan h = new Kucing("Milo", 2, "Persia");`,
      sourceType: "source-based",
    },
    {
      title: "Lupa menulis public pada method implementasi Interface",
      description: "Di Java, semua method abstrak pada interface otomatis bersifat public. Jika di class ditulis void terbang() tanpa public, aksesnya lebih sempit (default) sehingga gagal kompilasi.",
      wrongCode: `class Burung implements Terbang {
    void terbang() { } // ERROR: attempting to assign weaker access privileges
}`,
      fixedCode: `class Burung implements Terbang {
    @Override
    public void terbang() { }
}`,
      sourceType: "source-based",
    },
  ],
  checkpoints: [
    {
      id: "ch06-cp-1",
      kind: "find-the-bug",
      title: "Checkpoint 6.1 — Bug Akses Method Interface",
      prompt: "Mengapa class Pesawat berikut gagal dikompilasi saat mengimplementasikan interface Terbang?",
      buggyCode: `interface Terbang {
    void terbang();
}
class Pesawat implements Terbang {
    void terbang() {
        System.out.println("Pesawat terbang menggunakan mesin jet.");
    }
}`,
      hint: "Periksa access modifier pada method terbang() di dalam class Pesawat.",
      options: [
        "Interface Terbang tidak memiliki constructor.",
        "Method terbang() pada Pesawat harus diberi modifier public.",
        "Keyword implements seharusnya diganti menjadi extends.",
        "Interface harus memiliki minimal satu atribut.",
      ],
      correctOptionIndex: 1,
      fixedCode: `interface Terbang {
    void terbang();
}
class Pesawat implements Terbang {
    @Override
    public void terbang() {
        System.out.println("Pesawat terbang menggunakan mesin jet.");
    }
}`,
      explanation: "Method di dalam interface bersifat public. Ketika di-override/diimplementasikan di class, modifier-nya tidak boleh dipersempit menjadi package-private (tanpa public).",
      sourceType: "original",
    },
    {
      id: "ch06-cp-2",
      kind: "complete-code",
      title: "Checkpoint 6.2 — Kombinasi Abstract Class dan Interface",
      prompt: "Lengkapi keyword yang hilang agar class Drone mewarisi Perangkat dan mengimplementasikan Terbang.",
      codeTemplate: `[1]__________ class Perangkat {
    abstract void nyalakan();
}
interface Terbang {
    void terbang();
}
class Drone [2]__________ Perangkat [3]__________ Terbang {
    public void nyalakan() { System.out.println("Drone aktif"); }
    [4]__________ void terbang() { System.out.println("Drone mengudara"); }
}`,
      blanks: [
        { id: "b1", label: "[1] Deklarasi abstract class", acceptedAnswers: ["abstract"] },
        { id: "b2", label: "[2] Pewarisan class", acceptedAnswers: ["extends"] },
        { id: "b3", label: "[3] Penerapan interface", acceptedAnswers: ["implements"] },
        { id: "b4", label: "[4] Modifier method interface", acceptedAnswers: ["public"] },
      ],
      explanation: "Urutan standar Java: class Anak extends Induk implements Interface1, Interface2. Method interface harus public.",
      sourceType: "original",
    },
  ],
  summary: [
    "Abstract class menggunakan keyword abstract, tidak bisa diinstansiasi langsung, dan boleh memiliki atribut, constructor, method biasa, serta abstract method.",
    "Interface berperan sebagai kontrak perilaku; class menerapkannya memakai implements dan bisa menerapkan lebih dari satu interface.",
    "Method dari interface yang diimplementasikan pada class wajib diberi modifier public.",
    "Satu class dapat mewarisi 1 class (extends) sekaligus mengimplementasikan banyak interface (implements).",
  ],
  discussionQuestions: [
    "Apa yang dimaksud dengan abstract class dan mengapa tidak bisa dibuat object secara langsung?",
    "Apa fungsi method abstract?",
    "Apa perbedaan extends dan implements?",
    "Kapan sebaiknya menggunakan abstract class dan kapan menggunakan interface?",
  ],
  labExperiments: [
    { title: "Percobaan 1 — Abstract Class Hewan", instructions: ["Buat abstract class Hewan (nama, constructor, abstract void suara(), makan()) serta subclass Kucing dan Anjing."] },
    { title: "Percobaan 2 — Interface Terbang", instructions: ["Buat interface Terbang dan implementasikan pada Burung serta Pesawat."] },
    { title: "Percobaan 3 — Kombinasi", instructions: ["Gabungkan abstract class Hewan dan interface Terbang pada class Burung."] },
    { title: "Percobaan 4 — Studi Kasus Mini Sistem Data Hewan", instructions: ["Simpan minimal 5 object pada array Hewan[], tampilkan suara, dan cek kemampuan terbang menggunakan instanceof."] },
  ],
  sourceReferences: [
    "Modul 6 - Abstract Class dan Interface.pdf (Halaman 1–15)",
  ],
};
