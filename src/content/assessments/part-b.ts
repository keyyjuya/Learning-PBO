import type { QuestionItem } from "@/types/curriculum";

export const QUESTIONS_PART_B: QuestionItem[] = [
  // ========================
  // MODUL 5 (5 soal di UAS — kuat pada pola Soal 3 UAS)
  // ========================
  {
    id: "uas-21",
    chapterId: "chapter-05",
    chapterNumber: 5,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Membedakan Method Overloading dan Method Overriding.",
    referenceNote: "Modul 5 — Subbab 5.9 (Hal. 5)",
    question: "Perbedaan mendasar antara Method Overloading dan Method Overriding adalah ...",
    options: [
      "Overloading terjadi pada inheritance dengan parameter sama; Overriding dalam satu class dengan parameter berbeda.",
      "Overloading terjadi dalam satu class dengan parameter berbeda (compile-time); Overriding terjadi pada inheritance dengan nama dan parameter sama (runtime).",
      "Overloading memerlukan @Override; Overriding tidak memerlukan extends.",
      "Keduanya hanya boleh digunakan pada method bertipe void.",
    ],
    correctOptionIndex: 1,
    modelAnswer: "Overloading terjadi dalam satu class dengan parameter berbeda (compile-time); Overriding terjadi pada inheritance dengan nama dan parameter sama (runtime).",
    explanation: "Sesuai tabel perbedaan di Modul 5 (Hal. 5), overloading ditentukan saat compile-time dalam satu class dengan parameter berbeda, sedangkan overriding ditentukan saat runtime melalui inheritance.",
    points: 2,
  },
  {
    id: "uas-22",
    chapterId: "chapter-05",
    chapterNumber: 5,
    type: "predict-output",
    difficulty: "hard",
    sourceType: "uas-inspired",
    learningObjective: "Memprediksi output eksak program dengan upcasting, dynamic method dispatch, instanceof, dan downcasting.",
    referenceNote: "UAS PBO 25-26 Soal 3a (Hal. 6–8) & Modul 5–6",
    question: "Diadaptasi dari pola soal evaluasi UAS (UAS-inspired practice): Perhatikan sistem pendataan dosen berikut dan tentukan output console secara eksak baris demi baris!",
    code: `class Dosen {
    protected String nama;
    public Dosen(String nama) { this.nama = nama; }
    public void laporan() {
        System.out.println(nama + " melapor umum.");
    }
}
class DosenTetap extends Dosen {
    public DosenTetap(String nama) { super(nama); }
    @Override public void laporan() {
        System.out.println(nama + " (Tetap): target IKU.");
    }
    public void validasiBKD() {
        System.out.println(nama + " validasi BKD.");
    }
}
class DosenTB extends Dosen {
    private final String kampus;
    public DosenTB(String nama, String kampus) {
        super(nama);
        this.kampus = kampus;
    }
    @Override public void laporan() {
        System.out.println(nama + " (TB): studi di " + kampus + ".");
    }
    public void ajuPerpanjangan() {
        System.out.println(nama + " aju perpanjangan.");
    }
}
public class SistemDosen {
    public static void main(String[] args) {
        Dosen[] daftar = {
            new DosenTetap("Eko"),
            new DosenTB("Arkham", "UGM")
        };
        for (Dosen d : daftar) {
            d.laporan();
            if (d instanceof DosenTB) {
                ((DosenTB) d).ajuPerpanjangan();
            } else if (d instanceof DosenTetap) {
                ((DosenTetap) d).validasiBKD();
            }
            System.out.println("---");
        }
    }
}`,
    acceptedAnswers: [
      "Eko (Tetap): target IKU.\nEko validasi BKD.\n---\nArkham (TB): studi di UGM.\nArkham aju perpanjangan.\n---",
    ],
    modelAnswer: `Eko (Tetap): target IKU.
Eko validasi BKD.
---
Arkham (TB): studi di UGM.
Arkham aju perpanjangan.
---`,
    explanation: "Meskipun daftar bertipe Dosen[], dynamic method dispatch memanggil laporan() milik masing-masing object asli (DosenTetap lalu DosenTB). Selanjutnya instanceof memeriksa tipe asli di memori sebelum melakukan downcasting untuk memanggil method khusus validasiBKD() atau ajuPerpanjangan().",
    points: 4,
  },
  {
    id: "uas-23",
    chapterId: "chapter-05",
    chapterNumber: 5,
    type: "short-answer",
    difficulty: "hard",
    sourceType: "uas-inspired",
    learningObjective: "Menjelaskan mekanisme teknis Upcasting, Dynamic Method Dispatch, dan Downcasting + instanceof.",
    referenceNote: "UAS PBO 25-26 Soal 3b (Hal. 8) & Modul 5–6",
    question: "Diadaptasi dari pola soal evaluasi UAS (UAS-inspired practice): Merujuk pada pola kode `Dosen d1 = new DosenTetap(...);`, perulangan `d.laporan();`, serta blok `if (d instanceof DosenTB) { ((DosenTB) d).ajuPerpanjangan(); }`, jelaskan secara teknis tiga konsep berikut: (1) Upcasting, (2) Dynamic Method Dispatch, dan (3) Downcasting serta mengapa pengecekan `instanceof` diperlukan!",
    modelAnswer: "1. Upcasting: Menyimpan object subclass (DosenTetap/DosenTB) ke dalam variabel atau array bertipe superclass (Dosen). Ini aman dilakukan secara implisit karena subclass merupakan bagian dari superclass (is-a) sehingga beberapa jenis subclass bisa dikelola seragam dalam satu array Dosen[].\n2. Dynamic Method Dispatch: Mekanisme saat runtime di mana JVM menentukan versi method overridden (laporan()) mana yang dieksekusi berdasarkan tipe object asli di heap memori, bukan berdasarkan tipe variabel referensinya (Dosen).\n3. Downcasting & instanceof: Mengubah referensi superclass (Dosen) kembali menjadi tipe subclass (DosenTB) agar dapat memanggil method khusus subclass (ajuPerpanjangan()) yang tidak dikenal oleh superclass. Pengecekan instanceof wajib dilakukan sebelum casting untuk memastikan object memang bertipe target tersebut sehingga terhindar dari ClassCastException saat runtime.",
    rubric: [
      "Menjelaskan Upcasting sebagai penyimpanan instance subclass pada referensi superclass agar dapat diproses seragam.",
      "Menjelaskan Dynamic Method Dispatch sebagai penentuan method overridden oleh JVM saat runtime berdasarkan object nyata.",
      "Menjelaskan Downcasting sebagai casting referensi superclass ke subclass untuk mengakses method spesifik subclass.",
      "Menjelaskan fungsi instanceof sebagai penjaga keamanan tipe agar tidak terjadi ClassCastException saat runtime.",
    ],
    explanation: "Ketiga mekanisme ini bekerja berurutan dalam desain polimorfik Java: upcasting menyatukan koleksi, dynamic dispatch mengeksekusi perilaku polimorfik, dan instanceof + downcasting membuka akses fitur spesifik subclass secara aman.",
    points: 5,
  },
  {
    id: "uas-24",
    chapterId: "chapter-05",
    chapterNumber: 5,
    type: "find-the-bug",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Mengidentifikasi kesalahan memanggil method khusus subclass melalui referensi superclass tanpa downcasting.",
    referenceNote: "Modul 5 Subbab 5.7 & Modul 6 Subbab 6.13",
    question: "Mengapa baris `h.berburu();` pada kode berikut ditolak oleh compiler Java?",
    code: `class Hewan {
    void suara() { System.out.println("Suara hewan"); }
}
class Kucing extends Hewan {
    @Override void suara() { System.out.println("Meow"); }
    void berburu() { System.out.println("Berburu tikus"); }
}
public class Uji {
    public static void main(String[] args) {
        Hewan h = new Kucing();
        h.suara();
        h.berburu();
    }
}`,
    options: [
      "Method suara() tidak boleh di-override.",
      "Variabel h bertipe referensi Hewan yang tidak memiliki deklarasi method berburu(), sehingga perlu downcasting setelah instanceof.",
      "Constructor Kucing harus ditulis eksplisit.",
      "h tidak boleh diisi new Kucing().",
    ],
    correctOptionIndex: 1,
    fixedCode: `if (h instanceof Kucing) {
    ((Kucing) h).berburu();
}`,
    modelAnswer: "Compiler memeriksa ketersediaan method berdasarkan tipe referensi (Hewan). Karena berburu() hanya ada di Kucing, diperlukan pengecekan instanceof lalu downcasting ((Kucing) h).berburu().",
    explanation: "Saat compile-time, Java hanya mengizinkan pemanggilan method yang didefinisikan pada tipe referensi (Hewan). Method khusus subclass memerlukan downcasting yang aman.",
    points: 2,
  },
  {
    id: "uas-25",
    chapterId: "chapter-05",
    chapterNumber: 5,
    type: "complete-code",
    difficulty: "medium",
    sourceType: "uas-inspired",
    learningObjective: "Melengkapi kode downcasting aman dengan instanceof.",
    referenceNote: "UAS PBO 25-26 Soal 3 & Modul 6 Hal. 11",
    question: "Lengkapi bagian rumpang agar method `mengeong()` dipanggil secara aman saat `h` benar-benar merupakan object `Kucing`:",
    code: `Hewan h = new Kucing();
if (h [1]__________ Kucing) {
    [2]__________ k = ([3]__________) h;
    k.mengeong();
}`,
    blanks: [
      { id: "b1", label: "[1] Operator cek tipe objek", acceptedAnswers: ["instanceof"] },
      { id: "b2", label: "[2] Tipe variabel target", acceptedAnswers: ["Kucing"] },
      { id: "b3", label: "[3] Tipe cast", acceptedAnswers: ["Kucing"] },
    ],
    modelAnswer: "[1] instanceof, [2] Kucing, [3] Kucing",
    explanation: "Pola baku safe downcasting di Java: if (ref instanceof Subclass) { Subclass s = (Subclass) ref; }.",
    points: 2,
  },

  // ========================
  // MODUL 6 (5 soal di UAS)
  // ========================
  {
    id: "uas-26",
    chapterId: "chapter-06",
    chapterNumber: 6,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Membedakan ciri-ciri Abstract Class dan Interface.",
    referenceNote: "Modul 6 — Subbab 6.11 (Hal. 7)",
    question: "Pernyataan yang BENAR mengenai perbedaan Abstract Class dan Interface dalam Java (sesuai Modul 6) adalah ...",
    options: [
      "Abstract class menggunakan implements, sedangkan interface menggunakan extends.",
      "Abstract class dapat memiliki constructor dan atribut biasa, sedangkan interface tidak memiliki constructor dan satu class dapat mengimplementasikan lebih dari satu interface.",
      "Abstract class bisa diinstansiasi langsung dengan new, sedangkan interface tidak bisa.",
      "Satu class dapat mewarisi dua abstract class sekaligus menggunakan extends.",
    ],
    correctOptionIndex: 1,
    modelAnswer: "Abstract class dapat memiliki constructor dan atribut biasa, sedangkan interface tidak memiliki constructor dan satu class dapat mengimplementasikan lebih dari satu interface.",
    explanation: "Sesuai tabel Modul 6 Halaman 7: abstract class mendukung constructor, atribut biasa, dan pewarisan tunggal (extends); interface mendukung multiple implementation (implements) tanpa constructor.",
    points: 2,
  },
  {
    id: "uas-27",
    chapterId: "chapter-06",
    chapterNumber: 6,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Mengetahui larangan instansiasi langsung abstract class.",
    referenceNote: "Modul 6 — Subbab 6.5 (Hal. 3)",
    question: "Jika `abstract class Hewan` memiliki `abstract void suara();`, apa yang terjadi pada baris `Hewan h = new Hewan(\"Milo\");`?",
    options: [
      "Berhasil membuat object Hewan dengan suara kosong.",
      "Program berjalan normal namun melewati method suara().",
      "Error kompilasi karena abstract class tidak dapat diinstansiasi secara langsung.",
      "Runtime ArithmeticException.",
    ],
    correctOptionIndex: 2,
    modelAnswer: "Error kompilasi karena abstract class tidak dapat diinstansiasi secara langsung.",
    explanation: "Modul 6 Subbab 6.5 (Hal. 3) menegaskan Hewan h = new Hewan(); menghasilkan compile error. Object konkret harus dibuat dari subclass seperti Kucing atau Anjing.",
    points: 2,
  },
  {
    id: "uas-28",
    chapterId: "chapter-06",
    chapterNumber: 6,
    type: "find-the-bug",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Menemukan kesalahan lupa modifier public saat mengimplementasikan method interface.",
    referenceNote: "Modul 6 — Subbab 6.14 poin 4 (Hal. 12)",
    question: "Temukan kesalahan pada implementasi interface berikut yang menyebabkan kegagalan kompilasi:",
    code: `interface Terbang {
    void terbang();
}
class Pesawat implements Terbang {
    @Override
    void terbang() {
        System.out.println("Pesawat terbang dengan mesin jet.");
    }
}`,
    options: [
      "Interface Terbang tidak boleh kosong body-nya.",
      "Method terbang() di class Pesawat wajib diberi access modifier public.",
      "Anotasi @Override dilarang untuk interface.",
      "Pesawat harus menggunakan extends Terbang.",
    ],
    correctOptionIndex: 1,
    fixedCode: `class Pesawat implements Terbang {
    @Override
    public void terbang() {
        System.out.println("Pesawat terbang dengan mesin jet.");
    }
}`,
    modelAnswer: "Tambahkan modifier public pada void terbang() di dalam class Pesawat.",
    explanation: "Method dalam interface secara implisit bersifat public. Mengimplementasikannya tanpa public mempersempit visibilitas menjadi package-private dan ditolak compiler.",
    points: 2,
  },
  {
    id: "uas-29",
    chapterId: "chapter-06",
    chapterNumber: 6,
    type: "complete-code",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Menggabungkan abstract class dan interface dalam satu class turunan.",
    referenceNote: "Modul 6 — Subbab 6.12 (Hal. 7–8)",
    question: "Lengkapi deklarasi class `Bebek` berikut agar mewarisi abstract class `Hewan` sekaligus mengimplementasikan dua interface `Terbang` dan `Berenang`:",
    code: `abstract class Hewan {
    abstract void suara();
}
interface Terbang { void terbang(); }
interface Berenang { void berenang(); }

class Bebek [1]__________ Hewan [2]__________ Terbang, Berenang {
    @Override
    void suara() { System.out.println("Kwek!"); }
    @Override
    public void terbang() { System.out.println("Bebek terbang rendah."); }
    @Override
    public void berenang() { System.out.println("Bebek berenang."); }
}`,
    blanks: [
      { id: "b1", label: "[1] Pewarisan abstract class", acceptedAnswers: ["extends"] },
      { id: "b2", label: "[2] Implementasi interface", acceptedAnswers: ["implements"] },
    ],
    modelAnswer: "[1] extends, [2] implements",
    explanation: "Dalam Java, extends ditulis lebih dulu untuk satu class induk, diikuti implements untuk satu atau beberapa interface yang dipisahkan koma.",
    points: 2,
  },
  {
    id: "uas-30",
    chapterId: "chapter-06",
    chapterNumber: 6,
    type: "implementation",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Mengimplementasikan abstract class dan subclass konkret.",
    referenceNote: "Modul 6 — Subbab 6.6 & 6.15 (Hal. 3–4, 13)",
    question: "Buatlah implementasi Java untuk abstract class `BangunDatar` yang memiliki abstract method `double hitungLuas()`, serta satu subclass konkret `Persegi` dengan atribut `private double sisi`, constructor, dan implementasi `hitungLuas()`.",
    code: `abstract class BangunDatar {
    // lengkapi
}
class Persegi extends BangunDatar {
    // lengkapi
}`,
    modelAnswer: `abstract class BangunDatar {
    abstract double hitungLuas();
}

class Persegi extends BangunDatar {
    private double sisi;

    public Persegi(double sisi) {
        this.sisi = sisi;
    }

    @Override
    double hitungLuas() {
        return sisi * sisi;
    }
}`,
    rubric: [
      "BangunDatar dideklarasikan sebagai abstract class dengan abstract double hitungLuas();.",
      "Persegi menggunakan extends BangunDatar dengan atribut sisi terenkapsulasi (private) dan constructor.",
      "Persegi mengimplementasikan method hitungLuas() yang mengembalikan sisi * sisi.",
    ],
    explanation: "Abstract class memaksa setiap subclass konkret menyediakan implementasi hitungLuas() sesuai rumus bangun masing-masing.",
    points: 4,
  },

  // ========================
  // MODUL 7 (5 soal di UAS)
  // ========================
  {
    id: "uas-31",
    chapterId: "chapter-07",
    chapterNumber: 7,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Membedakan simbol UML dan sifat Association, Aggregation, dan Composition.",
    referenceNote: "Modul 7 — Subbab 7.7 (Hal. 7)",
    question: "Simbol UML berupa diamond hitam (filled diamond) pada sisi class pemilik melambangkan relasi ...",
    options: [
      "Association (uses-a)",
      "Aggregation (has-a lemah)",
      "Composition (has-a kuat)",
      "Inheritance (is-a)",
    ],
    correctOptionIndex: 2,
    modelAnswer: "Composition (has-a kuat)",
    explanation: "Sesuai tabel Modul 7 (Hal. 7): garis biasa = Association, diamond kosong = Aggregation, diamond hitam = Composition.",
    points: 2,
  },
  {
    id: "uas-32",
    chapterId: "chapter-07",
    chapterNumber: 7,
    type: "code-analysis",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Menganalisis perbedaan relasi Aggregation dan Composition dari cara instansiasi object di Java.",
    referenceNote: "Modul 7 — Subbab 7.5, 7.6, 7.9, 7.10 (Hal. 4–11)",
    question: "Perhatikan potongan kode `KelasPraktikum` berikut. Identifikasi jenis relasi antara `KelasPraktikum` dengan `Mahasiswa[]` serta antara `KelasPraktikum` dengan `JadwalPraktikum`, lalu jelaskan apa yang terjadi pada kedua objek bagian tersebut jika objek `KelasPraktikum` dihapus!",
    code: `public class KelasPraktikum {
    private Mahasiswa[] peserta;
    private JadwalPraktikum jadwal;

    public KelasPraktikum(Mahasiswa[] peserta, String hari, String jam) {
        this.peserta = peserta; // dikirim dari luar
        this.jadwal = new JadwalPraktikum(hari, jam); // dibuat di dalam
    }
}`,
    modelAnswer: "1. KelasPraktikum -> Mahasiswa[] adalah Aggregation (has-a lemah), karena array Mahasiswa dibuat di luar class lalu dikirim melalui parameter constructor. Jika KelasPraktikum dihapus, objek Mahasiswa tetap dapat berdiri sendiri.\n2. KelasPraktikum -> JadwalPraktikum adalah Composition (has-a kuat), karena objek JadwalPraktikum di-instansiasi langsung di dalam constructor KelasPraktikum. Jika KelasPraktikum dihapus, objek JadwalPraktikum ikut kehilangan eksistensinya.",
    rubric: [
      "Mengidentifikasi relasi dengan Mahasiswa[] sebagai Aggregation (has-a lemah).",
      "Mengidentifikasi relasi dengan JadwalPraktikum sebagai Composition (has-a kuat).",
      "Menjelaskan perbedaan siklus hidup (lifespan) kedua objek saat KelasPraktikum dihapus.",
    ],
    explanation: "Perbedaan kunci Aggregation dan Composition terletak pada kepemilikan siklus hidup: Aggregation menerima referensi dari luar, sedangkan Composition menciptakan dan memiliki objek bagian di dalam class induk.",
    points: 4,
  },
  {
    id: "uas-33",
    chapterId: "chapter-07",
    chapterNumber: 7,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Memahami makna uses-a dan has-a.",
    referenceNote: "Modul 7 — Subbab 7.3 & 7.4 (Hal. 2–3)",
    question: "Seorang `Mahasiswa` memanggil method `ambilMataKuliah(MataKuliah mk)`. Kedua object tersebut dapat tetap ada secara mandiri meskipun tidak saling berinteraksi. Hubungan ini disebut ...",
    options: ["Composition", "Aggregation", "Association (uses-a)", "Multilevel Inheritance"],
    correctOptionIndex: 2,
    modelAnswer: "Association (uses-a)",
    explanation: "Sesuai Modul 7 Subbab 7.4 (Hal. 2–3), relasi di mana satu object menggunakan object lain (misalnya lewat parameter method) tanpa kepemilikan kuat adalah Association (uses-a).",
    points: 2,
  },
  {
    id: "uas-34",
    chapterId: "chapter-07",
    chapterNumber: 7,
    type: "predict-output",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Melacak eksekusi program gabungan Association, Aggregation, dan Composition.",
    referenceNote: "Modul 7 — Subbab 7.11 (Hal. 11–13)",
    question: "Tentukan output yang dicetak ketika program `DemoRelasi` berikut dijalankan:",
    code: `class Ruang {
    String kode;
    Ruang(String kode) { this.kode = kode; }
}
class Gedung {
    String nama;
    Ruang ruangUtama;
    Gedung(String nama, String kodeRuang) {
        this.nama = nama;
        this.ruangUtama = new Ruang(kodeRuang);
    }
    void cetak() {
        System.out.println(nama + " -> " + ruangUtama.kode);
    }
}
public class DemoRelasi {
    public static void main(String[] args) {
        Gedung g = new Gedung("GK2", "E201");
        g.cetak();
    }
}`,
    options: ["GK2 -> E201", "E201 -> GK2", "GK2 -> null", "Error kompilasi karena Ruang dibuat di dalam Gedung"],
    correctOptionIndex: 0,
    modelAnswer: "GK2 -> E201",
    explanation: "Constructor Gedung menerima \"GK2\" dan \"E201\", lalu langsung membuat object Ruang(\"E201\") di dalamnya (composition). Method cetak() menampilkan \"GK2 -> E201\".",
    points: 2,
  },
  {
    id: "uas-35",
    chapterId: "chapter-07",
    chapterNumber: 7,
    type: "implementation",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Mengimplementasikan relasi Composition dan Aggregation secara tepat dalam Java.",
    referenceNote: "Modul 7 — Subbab 7.9 & 7.10 (Hal. 9–11)",
    question: "Buatlah class `Mesin` (atribut `String tipe`) dan class `Mobil` (atribut `String merk` dan `Mesin mesin`). Terapkan **Composition** di mana object `Mesin` dibuat langsung di dalam constructor `Mobil(String merk, String tipeMesin)`, serta method `tampilkanInfo()`.",
    code: `class Mesin {
    // lengkapi
}
class Mobil {
    // lengkapi dengan composition
}`,
    modelAnswer: `class Mesin {
    private String tipe;

    public Mesin(String tipe) {
        this.tipe = tipe;
    }

    public String getTipe() {
        return tipe;
    }
}

class Mobil {
    private String merk;
    private Mesin mesin;

    public Mobil(String merk, String tipeMesin) {
        this.merk = merk;
        this.mesin = new Mesin(tipeMesin); // Composition
    }

    public void tampilkanInfo() {
        System.out.println("Mobil: " + merk + " | Mesin: " + mesin.getTipe());
    }
}`,
    rubric: [
      "Class Mesin memiliki atribut tipe dan constructor.",
      "Class Mobil menyimpan Mesin sebagai atribut.",
      "Object Mesin diinstansiasi langsung di dalam constructor Mobil (new Mesin(...)) untuk menunjukkan composition.",
    ],
    explanation: "Dengan membuat object Mesin di dalam constructor Mobil, siklus hidup Mesin terikat pada Mobil (composition).",
    points: 4,
  },

  // ========================
  // MODUL 8 (5 soal di UAS — kuat pada pola Soal 4 UAS)
  // ========================
  {
    id: "uas-36",
    chapterId: "chapter-08",
    chapterNumber: 8,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Membedakan syntax error, runtime error, dan logical error.",
    referenceNote: "Modul 8 — Subbab 8.4 (Hal. 2–3)",
    question: "Seorang mahasiswa menulis rumus luas persegi panjang sebagai `int luas = panjang + lebar;`. Program berhasil dikompilasi dan berjalan tanpa crash, tetapi nilainya keliru. Kesalahan ini termasuk ...",
    options: ["Syntax Error", "Runtime Error", "Logical Error", "Checked Exception"],
    correctOptionIndex: 2,
    modelAnswer: "Logical Error",
    explanation: "Sesuai Modul 8 Subbab 8.4.3 (Hal. 3), logical error terjadi ketika program berjalan tanpa error kompilasi maupun runtime, tetapi menghasilkan output yang tidak sesuai harapan karena logika keliru.",
    points: 2,
  },
  {
    id: "uas-37",
    chapterId: "chapter-08",
    chapterNumber: 8,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Memahami perbedaan throw dan throws serta fungsi blok finally.",
    referenceNote: "Modul 8 — Subbab 8.7 & 8.8 (Hal. 5–7)",
    question: "Pernyataan yang TEPAT mengenai keyword `finally`, `throw`, dan `throws` adalah ...",
    options: [
      "Blok finally hanya dijalankan jika blok try tidak menghasilkan exception.",
      "Keyword throw dipakai pada header method, sedangkan throws dipakai untuk melempar object exception secara manual.",
      "Blok finally selalu dijalankan baik terjadi exception maupun tidak; throw melempar exception manual di dalam kode, sedangkan throws mendeklarasikan potensi exception pada header method.",
      "Blok catch tidak boleh dipakai bersamaan dengan finally.",
    ],
    correctOptionIndex: 2,
    modelAnswer: "Blok finally selalu dijalankan baik terjadi exception maupun tidak; throw melempar exception manual di dalam kode, sedangkan throws mendeklarasikan potensi exception pada header method.",
    explanation: "Sesuai Modul 8 Subbab 8.7 dan 8.8 (Hal. 5–7).",
    points: 2,
  },
  {
    id: "uas-38",
    chapterId: "chapter-08",
    chapterNumber: 8,
    type: "complete-code",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Menggunakan FileWriter mode append dan menangani IOException.",
    referenceNote: "Modul 8 — Subbab 8.11 (Hal. 10)",
    question: "Lengkapi potongan kode Java I/O berikut agar menulis ke file `mahasiswa.txt` dengan **mode append** (menambahkan di akhir tanpa menimpa isi lama) dan menangani exception I/O:",
    code: `try {
    FileWriter fw = new FileWriter("mahasiswa.txt", [1]__________);
    PrintWriter pw = new PrintWriter(fw);
    pw.println("Andi Saputra");
    pw.[2]__________();
} catch ([3]__________ e) {
    System.out.println("Gagal menulis file.");
}`,
    blanks: [
      { id: "b1", label: "[1] Argumen mode append", acceptedAnswers: ["true"] },
      { id: "b2", label: "[2] Method menutup PrintWriter", acceptedAnswers: ["close"] },
      { id: "b3", label: "[3] Tipe exception FileWriter", acceptedAnswers: ["IOException"] },
    ],
    modelAnswer: "[1] true, [2] close, [3] IOException",
    explanation: "Argumen true mengaktifkan mode append pada FileWriter, pw.close() menutup aliran penulisan, dan IOException adalah checked exception yang dilempar oleh FileWriter.",
    points: 2,
  },
  {
    id: "uas-39",
    chapterId: "chapter-08",
    chapterNumber: 8,
    type: "short-answer",
    difficulty: "medium",
    sourceType: "uas-inspired",
    learningObjective: "Menganalisis penggunaan ArrayList<Integer> dan jenis exception yang mungkin muncul.",
    referenceNote: "UAS PBO 25-26 Soal 4a, 4b, 4d (Hal. 9) & Modul 8",
    question: "Diadaptasi dari pola soal evaluasi UAS (UAS-inspired practice): Program pencatatan nilai mahasiswa menyimpan daftar nilai ke dalam `ArrayList<Integer>` lalu menghitung rata-ratanya. (a) Mengapa `ArrayList<Integer>` cocok untuk kasus ini? (b) Sebutkan minimal DUA jenis exception yang mungkin terjadi jika pengguna memasukkan teks non-angka, nilai di luar 0–100, atau daftar nilai masih kosong saat menghitung rata-rata!",
    modelAnswer: "(a) ArrayList<Integer> cocok karena ukurannya dinamis (dapat bertambah otomatis sesuai jumlah nilai yang dimasukkan tanpa menentukan kapasitas tetap di awal seperti array biasa) serta menyediakan method siap pakai seperti .add(), .size(), dan .isEmpty().\n(b) Minimal dua jenis exception: (1) InputMismatchException saat pengguna memasukkan teks/huruf ketika Scanner.nextInt() mengharapkan angka; (2) IllegalArgumentException yang dilempar manual via throw ketika nilai berada di luar rentang 0–100; (3) ArithmeticException (pembagian dengan nol) apabila rata-rata dihitung secara integer ketika ukuran daftar masih 0 (kosong).",
    rubric: [
      "Menjelaskan keunggulan ArrayList<Integer> (ukuran dinamis / tidak perlu kapasitas tetap, mudah tambah elemen).",
      "Menyebutkan InputMismatchException beserta penyebabnya (input bukan angka pada Scanner).",
      "Menyebutkan minimal satu exception lain yang relevan (IllegalArgumentException untuk rentang 0–100 atau ArithmeticException/IndexOutOfBounds saat daftar kosong).",
    ],
    explanation: "Kombinasi validasi input dan pengecekan kondisi collection mencegah program berhenti mendadak atau menghasilkan rata-rata yang keliru.",
    points: 4,
  },
  {
    id: "uas-40",
    chapterId: "chapter-08",
    chapterNumber: 8,
    type: "implementation",
    difficulty: "hard",
    sourceType: "uas-inspired",
    learningObjective: "Merancang blok try-catch untuk menangani input non-angka dan validasi rentang nilai pada ArrayList.",
    referenceNote: "UAS PBO 25-26 Soal 4c (Hal. 9) & Modul 8",
    question: "Diadaptasi dari pola soal evaluasi UAS (UAS-inspired practice): Tuliskan rancangan kode Java menggunakan `try-catch` bersama `Scanner` dan `ArrayList<Integer>` untuk menerima input nilai, menangani kesalahan jika input bukan angka (`InputMismatchException`), serta menolak nilai di luar rentang 0 sampai 100 menggunakan `throw new IllegalArgumentException(...)`.",
    code: `import java.util.*;

public class CatatNilai {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        ArrayList<Integer> daftarNilai = new ArrayList<>();
        // Tulis try-catch penanganan input & rentang 0..100
    }
}`,
    modelAnswer: `import java.util.*;

public class CatatNilai {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        ArrayList<Integer> daftarNilai = new ArrayList<>();
        try {
            System.out.print("Masukkan nilai (0-100): ");
            int nilai = input.nextInt();
            if (nilai < 0 || nilai > 100) {
                throw new IllegalArgumentException("Nilai harus di rentang 0 sampai 100.");
            }
            daftarNilai.add(nilai);
            System.out.println("Nilai ditambahkan: " + nilai);
        } catch (InputMismatchException e) {
            System.out.println("Error: Input harus berupa angka bulat.");
        } catch (IllegalArgumentException e) {
            System.out.println("Error: " + e.getMessage());
        } finally {
            input.close();
        }
    }
}`,
    rubric: [
      "Membaca input angka dengan Scanner di dalam blok try.",
      "Memeriksa batas nilai < 0 || > 100 dan melempar exception (throw new IllegalArgumentException).",
      "Menangkap InputMismatchException dengan penanganan yang jelas.",
      "Menangkap IllegalArgumentException (atau Exception) dan menjaga data invalid tidak masuk ke ArrayList.",
    ],
    explanation: "Jika input bukan angka, Scanner melempar InputMismatchException sebelum masuk ke daftarNilai.add(). Jika angka di luar 0..100, throw menghentikan eksekusi sebelum .add() dipanggil.",
    points: 5,
  },
];
