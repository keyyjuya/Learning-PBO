import type { ChapterData } from "@/types/curriculum";

export const chapter05: ChapterData = {
  id: "chapter-05",
  number: 5,
  slug: "polymorphism",
  title: "Polymorphism (Polimorfisme)",
  subtitle: "Memahami satu nama method dengan banyak bentuk perilaku melalui overloading, overriding, dan referensi superclass.",
  estimatedMinutes: 25,
  sourceFile: "Modul 5 - Polymorphism (Polimorfisme).pdf",
  sourcePagesCount: 8,
  introduction:
    "Pada BAB 4, Anda telah mempelajari bagaimana subclass mewarisi anggota superclass. Pada BAB 5 ini, konsep tersebut diperluas dengan Polymorphism—kemampuan sebuah method memiliki banyak bentuk perilaku berbeda tergantung pada object yang menjalankannya, sehingga program menjadi jauh lebih fleksibel dan mudah dikembangkan.",
  learningObjectives: [
    "Menjelaskan pengertian polymorphism dalam OOP (poly = banyak, morph = bentuk).",
    "Membedakan method overloading dan method overriding.",
    "Mengimplementasikan method overriding pada subclass.",
    "Menggunakan tipe referensi superclass (dan array objek superclass) untuk menampung berbagai subclass.",
    "Memahami mekanisme upcasting, dynamic method dispatch, dan downcasting dalam persiapan UAS.",
  ],
  conceptOverview:
    "Polymorphism di Java terwujud melalui dua mekanisme utama: Method Overloading (compile-time polymorphism: nama method sama dalam satu class dengan parameter berbeda) dan Method Overriding (runtime polymorphism: subclass menulis ulang implementasi method yang sama dari superclass). Dengan referensi bertipe superclass, pemanggilan method akan menyesuaikan jenis object nyata saat runtime.",
  sections: [
    {
      id: "pengertian-dan-overloading",
      title: "1. Pengertian Polymorphism & Method Overloading",
      sourceType: "source-based",
      sourcePage: "Hal. 1–2",
      paragraphs: [
        "Polymorphism berasal dari kata poly (banyak) dan morph (bentuk). Dalam OOP, polymorphism berarti kemampuan sebuah method memiliki perilaku yang berbeda sesuai objek yang menggunakannya.",
        "Method Overloading terjadi ketika beberapa method di dalam satu class memiliki nama yang sama tetapi daftar parameternya berbeda (jumlah atau tipe data parameter berbeda). Contoh di modul: class Hitung memiliki tambah(int a, int b) dan tambah(int a, int b, int c).",
      ],
    },
    {
      id: "method-overriding-dan-referensi",
      title: "2. Method Overriding & Referensi Superclass",
      sourceType: "source-based",
      sourcePage: "Hal. 3–5",
      paragraphs: [
        "Method Overriding adalah kondisi di mana subclass mengganti atau mengubah isi method milik superclass dengan nama dan parameter yang sama. Overriding membutuhkan inheritance (extends).",
        "Kekuatan utama polymorphism terlihat saat menggunakan satu tipe referensi superclass untuk banyak jenis object subclass—misalnya variabel Hewan h; diisi new Kucing() lalu new Anjing(), atau array Hewan[] daftarHewan. Meskipun tipe variabelnya Hewan, method suara() yang dijalankan mengikuti object nyatanya.",
      ],
    },
    {
      id: "perbedaan-overloading-overriding",
      title: "3. Perbandingan Overloading vs Overriding",
      sourceType: "source-based",
      sourcePage: "Hal. 5",
      paragraphs: [
        "Berikut tabel perbedaan utama yang dirangkum langsung dari Modul 5:",
      ],
      table: {
        headers: ["Aspek", "Method Overloading", "Method Overriding"],
        rows: [
          ["Lokasi", "Dalam satu class", "Melibatkan inheritance (superclass & subclass)"],
          ["Parameter", "Parameter berbeda", "Nama dan parameter sama"],
          ["Keyword extends", "Tidak perlu extends", "Harus menggunakan extends"],
          ["Waktu Penentuan", "Compile-time", "Runtime"],
        ],
      },
    },
    {
      id: "upcasting-dispatch-downcasting-suplemen",
      title: "4. Materi Tambahan & Adaptasi UAS: Upcasting, Dynamic Method Dispatch, dan Downcasting",
      sourceType: "supplementary",
      paragraphs: [
        "Dalam evaluasi UAS (seperti Soal 3 pada referensi UAS PBO), mekanisme polymorphism yang dijelaskan di Modul 5 diberi nama teknis spesifik:",
      ],
      bulletPoints: [
        "Upcasting: Menyimpan object subclass ke dalam variabel bertipe superclass, misalnya Dosen d1 = new DosenTetapAktif(...); atau Hewan h = new Kucing(\"Milo\");. Aman dilakukan secara otomatis karena subclass pasti adalah superclass.",
        "Dynamic Method Dispatch: Proses di mana JVM menentukan versi method overridden mana yang dipanggil saat program berjalan (runtime) berdasarkan object asli di memori, bukan tipe variabel referensinya.",
        "Downcasting & instanceof: Jika melalui referensi superclass kita ingin memanggil method KHUSUS milik subclass (yang tidak ada di superclass), referensi harus di-cast kembali ke subclass setelah diperiksa dengan instanceof—misalnya: if (d instanceof DosenTugasBelajar) { ((DosenTugasBelajar) d).ajuPerpanjangan(); }. Pengecekan instanceof wajib agar tidak terjadi ClassCastException saat runtime.",
      ],
    },
  ],
  terminology: [
    { term: "Polymorphism", definition: "Kemampuan satu method memiliki banyak bentuk perilaku tergantung object yang menjalankannya.", sourcePage: "Hal. 1–2" },
    { term: "Method Overloading", definition: "Pembuatan beberapa method bernama sama dalam satu class dengan parameter berbeda (compile-time).", sourcePage: "Hal. 2, 5" },
    { term: "Method Overriding", definition: "Pendefinisian ulang method superclass pada subclass dengan nama dan parameter yang sama (runtime).", sourcePage: "Hal. 3, 5" },
    { term: "Referensi Superclass", definition: "Variabel bertipe class induk yang menunjuk ke instance subclass untuk memproses beragam object secara seragam.", sourcePage: "Hal. 3–4" },
  ],
  codeExamples: [
    {
      id: "ch05-ex-1",
      title: "Method Overloading pada Class Hitung",
      description: "Dua method tambah() dengan jumlah parameter berbeda dalam satu class.",
      sourceType: "source-based",
      sourcePage: "Hal. 2",
      code: `class Hitung {
    int tambah(int a, int b) {
        return a + b;
    }

    int tambah(int a, int b, int c) {
        return a + b + c;
    }
}

public class DemoOverloading {
    public static void main(String[] args) {
        Hitung h = new Hitung();
        System.out.println(h.tambah(5, 3));
        System.out.println(h.tambah(5, 3, 2));
    }
}`,
      expectedOutput: `8
10`,
      walkthrough: [
        "h.tambah(5, 3) otomatis dicocokkan saat kompilasi dengan versi 2 parameter.",
        "h.tambah(5, 3, 2) otomatis dicocokkan dengan versi 3 parameter.",
      ],
    },
    {
      id: "ch05-ex-2",
      title: "Polymorphism dengan Array Superclass & Overriding",
      description: "Array Hewan[] menampung Kucing dan Anjing lalu memanggil suara() secara polimorfik.",
      sourceType: "source-based",
      sourcePage: "Hal. 4–5",
      code: `class Hewan {
    String nama;

    Hewan(String nama) {
        this.nama = nama;
    }

    void suara() {
        System.out.println("Hewan bersuara");
    }
}

class Kucing extends Hewan {
    Kucing(String nama) {
        super(nama);
    }

    @Override
    void suara() {
        System.out.println(nama + " mengeong");
    }
}

class Anjing extends Hewan {
    Anjing(String nama) {
        super(nama);
    }

    @Override
    void suara() {
        System.out.println(nama + " menggonggong");
    }
}

public class DemoPolymorphism {
    public static void main(String[] args) {
        Hewan[] daftarHewan = {
            new Kucing("Milo"),
            new Anjing("Buddy")
        };

        for (Hewan h : daftarHewan) {
            h.suara();
        }
    }
}`,
      expectedOutput: `Milo mengeong
Buddy menggonggong`,
      walkthrough: [
        "daftarHewan bertipe Hewan[] tetapi elemennya berisi object Kucing dan Anjing (upcasting).",
        "Saat loop memanggil h.suara(), Java menentukan implementasi suara() berdasarkan object nyata di memori (dynamic method dispatch).",
      ],
    },
  ],
  diagram: {
    title: "Upcasting dan Dynamic Method Dispatch",
    caption: "Satu variabel referensi Hewan memanggil implementasi suara() yang berbeda sesuai object nyatanya saat runtime (Modul 5 Hal. 3–5).",
    type: "polymorphism-dispatch",
  },
  commonMistakes: [
    {
      title: "Mengubah parameter saat berniat melakukan Overriding",
      description: "Jika parameter method di subclass berbeda dari superclass, Java menganggapnya sebagai overloading baru, bukan overriding.",
      wrongCode: `class Kucing extends Hewan {
    void suara(int volume) { // Ini overloading, bukan overriding!
        System.out.println("Meow");
    }
}`,
      fixedCode: `class Kucing extends Hewan {
    @Override
    void suara() {
        System.out.println(nama + " mengeong");
    }
}`,
      sourceType: "source-based",
    },
    {
      title: "Memanggil method khusus subclass langsung dari referensi superclass",
      description: "Jika variabel bertipe Hewan h = new Kucing(\"Milo\"); maka h.berburu() akan error kompilasi kecuali dilakukan pengecekan instanceof dan downcasting.",
      sourceType: "supplementary",
    },
  ],
  checkpoints: [
    {
      id: "ch05-cp-1",
      kind: "predict-output",
      title: "Checkpoint 5.1 — Dynamic Method Dispatch & instanceof",
      prompt: "Perhatikan kode berpola UAS berikut. Apa output yang dicetak ke console?",
      code: `class Pegawai {
    protected String nama;
    Pegawai(String nama) { this.nama = nama; }
    void tugas() { System.out.println(nama + ": tugas umum"); }
}
class Programmer extends Pegawai {
    Programmer(String nama) { super(nama); }
    @Override void tugas() { System.out.println(nama + ": menulis kode"); }
    void debug() { System.out.println(nama + ": melakukan debugging"); }
}
class Desainer extends Pegawai {
    Desainer(String nama) { super(nama); }
    @Override void tugas() { System.out.println(nama + ": merancang UI"); }
}
public class TimIT {
    public static void main(String[] args) {
        Pegawai[] tim = { new Programmer("Rafi"), new Desainer("Citra") };
        for (Pegawai p : tim) {
            p.tugas();
            if (p instanceof Programmer) {
                ((Programmer) p).debug();
            }
        }
    }
}`,
      options: [
        "Rafi: tugas umum\nCitra: tugas umum",
        "Rafi: menulis kode\nRafi: melakukan debugging\nCitra: merancang UI",
        "Rafi: menulis kode\nCitra: merancang UI",
        "Error saat kompilasi karena p bertipe Pegawai",
      ],
      expectedOutput: "Rafi: menulis kode\nRafi: melakukan debugging\nCitra: merancang UI",
      explanation: "Pada elemen pertama (Programmer), p.tugas() menjalankan override milik Programmer lalu lolos instanceof sehingga debug() dipanggil. Pada elemen kedua (Desainer), p.tugas() menjalankan override Desainer dan tidak lolos instanceof Programmer.",
      sourceType: "uas-inspired",
    },
    {
      id: "ch05-cp-2",
      kind: "match-concept",
      title: "Checkpoint 5.2 — Overloading vs Overriding",
      prompt: "Pasangkan karakteristik dengan konsep polymorphism yang sesuai.",
      pairs: [
        { id: "m1", left: "Method Overloading", right: "Nama sama, parameter berbeda, dalam satu class (compile-time)" },
        { id: "m2", left: "Method Overriding", right: "Nama & parameter sama, melibatkan inheritance (runtime)" },
        { id: "m3", left: "Upcasting", right: "Menyimpan object subclass ke variabel referensi superclass" },
        { id: "m4", left: "Downcasting", right: "Mengubah referensi superclass kembali ke tipe subclass setelah cek instanceof" },
      ],
      explanation: "Pemahaman perbedaan compile-time overloading, runtime overriding, upcasting, dan downcasting sangat krusial untuk soal analisis UAS.",
      sourceType: "uas-inspired",
    },
  ],
  summary: [
    "Polymorphism berarti satu nama method dapat memiliki banyak perilaku berbeda sesuai object-nya.",
    "Method Overloading terjadi dalam satu class dengan parameter berbeda (compile-time).",
    "Method Overriding terjadi antara superclass dan subclass dengan signature sama (runtime).",
    "Referensi superclass (seperti Hewan h = new Kucing();) memungkinkan dynamic method dispatch saat runtime.",
    "Gunakan instanceof sebelum downcasting untuk memanggil method khusus subclass secara aman.",
  ],
  discussionQuestions: [
    "Jelaskan perbedaan antara method overloading dan method overriding.",
    "Bagaimana inheritance mendukung polymorphism?",
    "Bagaimana method yang sama (suara()) dapat menghasilkan output berbeda saat dipanggil dari array Hewan[]?",
    "Mengapa penggunaan referensi superclass membuat program lebih fleksibel?",
  ],
  labExperiments: [
    { title: "Percobaan 1 — Overriding Dasar", instructions: ["Buat Hewan dengan method suara() dan override pada Kucing, Anjing, serta Burung."] },
    { title: "Percobaan 2 — Array Object Polymorphism", instructions: ["Simpan 2 Kucing, 2 Anjing, dan 1 Burung dalam array Hewan[] lalu tampilkan suaranya via loop."] },
    { title: "Percobaan 3 — Method Tambahan", instructions: ["Tambahkan berburu(), bermain(), dan terbang() lalu panggil secara tepat."] },
    { title: "Percobaan 4 — Method Overloading", instructions: ["Buat OperasiMatematika dengan 3 bentuk method tambah() berbeda parameter."] },
    { title: "Percobaan 5 — Studi Kasus Sistem Data Hewan", instructions: ["Buat minimal 5 object dengan constructor, overriding suara(), dan format output terstruktur."] },
  ],
  sourceReferences: [
    "Modul 5 - Polymorphism (Polimorfisme).pdf (Halaman 1–8)",
    "UAS PBO 25-26 (1).pdf — Pola Soal 3 (Upcasting, Dynamic Method Dispatch, Downcasting, instanceof)",
  ],
};
