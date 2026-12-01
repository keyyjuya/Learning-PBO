import type { QuestionItem } from "@/types/curriculum";

export const EXTRA_CHAPTER_DRILLS: QuestionItem[] = [
  // Modul 1 ekstra
  {
    id: "drill-01-a",
    chapterId: "chapter-01",
    chapterNumber: 1,
    type: "complete-code",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Menuliskan header method main dan tipe data String pada Java.",
    referenceNote: "Modul 1 — Subbab 1.6 & 1.8 (Hal. 3–5)",
    question: "Lengkapi struktur dasar method main dan deklarasi tipe teks pada program Java berikut:",
    code: `public class SalamITERA {
    public [1]__________ void main(String[] args) {
        [2]__________ kampus = "ITERA";
        System.out.println("Halo " + kampus);
    }
}`,
    blanks: [
      { id: "b1", label: "[1] Keyword modifier main", acceptedAnswers: ["static"] },
      { id: "b2", label: "[2] Tipe data teks", acceptedAnswers: ["String"] },
    ],
    modelAnswer: "[1] static, [2] String",
    explanation: "Method main wajib bersifat public static void main(String[] args) agar JVM dapat memanggilnya tanpa membuat object terlebih dahulu, dan teks menggunakan tipe String.",
    points: 2,
  },
  {
    id: "drill-01-b",
    chapterId: "chapter-01",
    chapterNumber: 1,
    type: "predict-output",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Melacak eksekusi perulangan for dengan pernyataan continue.",
    referenceNote: "Modul 1 — Subbab 1.10 & 1.11 (Hal. 11–13)",
    question: "Tentukan output yang dicetak oleh perulangan berikut:",
    code: `public class UjiLoop {
    public static void main(String[] args) {
        String hasil = "";
        for (int i = 1; i <= 5; i++) {
            if (i == 3) continue;
            hasil += i + " ";
        }
        System.out.println(hasil.trim());
    }
}`,
    options: ["1 2 4 5", "1 2 3 4 5", "1 2", "3"],
    correctOptionIndex: 0,
    modelAnswer: "1 2 4 5",
    explanation: "Pernyataan continue melewati sisa iterasi saat i == 3 dan langsung melanjutkan ke i == 4.",
    points: 2,
  },

  // Modul 2 ekstra
  {
    id: "drill-02-a",
    chapterId: "chapter-02",
    chapterNumber: 2,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Memahami perbedaan method void dan method dengan return value.",
    referenceNote: "Modul 2 — Subbab 2.10 (Hal. 9–11)",
    question: "Method `hitungTotal(int harga, int jumlah)` yang mengembalikan hasil perkalian bertipe `int` harus menggunakan pernyataan ... di dalam bloknya.",
    options: ["System.out.println", "return harga * jumlah;", "void harga * jumlah;", "break;"],
    correctOptionIndex: 1,
    modelAnswer: "return harga * jumlah;",
    explanation: "Method non-void wajib mengembalikan nilai dengan keyword return yang tipenya sesuai deklarasi method.",
    points: 2,
  },
  {
    id: "drill-02-b",
    chapterId: "chapter-02",
    chapterNumber: 2,
    type: "code-analysis",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Membedakan field object dengan variabel lokal pada method.",
    referenceNote: "Modul 2 — Subbab 2.7 & 2.11 (Hal. 6–12)",
    question: "Jelaskan mengapa nilai `m.nama` tetap `null` ketika kode di bawah dijalankan, padahal constructor `Mahasiswa(\"Bima\")` sudah dipanggil!",
    code: `class Mahasiswa {
    String nama;
    Mahasiswa(String nama) {
        nama = nama;
    }
}`,
    modelAnswer: "Terjadi variable shadowing antara parameter nama dan field nama. Pernyataan nama = nama hanya mengisi ulang variabel parameter lokal tanpa mengubah field objek. Perbaikannya adalah menulis this.nama = nama;.",
    rubric: [
      "Mengidentifikasi masalah variable shadowing (parameter menutupi nama field).",
      "Menyebutkan solusi menggunakan keyword this (this.nama = nama;).",
    ],
    explanation: "Tanpa keyword this, nama merujuk pada parameter terdekat di scope constructor.",
    points: 3,
  },

  // Modul 3 ekstra
  {
    id: "drill-03-a",
    chapterId: "chapter-03",
    chapterNumber: 3,
    type: "predict-output",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Melacak nilai atribut melalui getter/setter bervalidasi.",
    referenceNote: "Modul 3 — Subbab 3.7 & 3.8 (Hal. 3–6)",
    question: "Apa output yang dicetak ke console?",
    code: `class Rekening {
    private int saldo = 50000;
    public void setor(int nominal) {
        if (nominal > 0) saldo += nominal;
    }
    public int getSaldo() { return saldo; }
}
public class UjiRekening {
    public static void main(String[] args) {
        Rekening r = new Rekening();
        r.setor(-20000);
        r.setor(15000);
        System.out.println(r.getSaldo());
    }
}`,
    options: ["65000", "45000", "50000", "15000"],
    correctOptionIndex: 0,
    modelAnswer: "65000",
    explanation: "r.setor(-20000) ditolak karena -20000 > 0 bernilai false. Kemudian r.setor(15000) diterima sehingga saldo menjadi 50000 + 15000 = 65000.",
    points: 2,
  },
  {
    id: "drill-03-b",
    chapterId: "chapter-03",
    chapterNumber: 3,
    type: "find-the-bug",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Mengidentifikasi akses ilegal ke field private dari luar class.",
    referenceNote: "Modul 3 — Subbab 3.5 & 3.6 (Hal. 2–3)",
    question: "Mengapa baris `p.harga = 25000;` pada `Main` gagal dikompilasi?",
    code: `class Produk {
    private int harga;
    public int getHarga() { return harga; }
}
public class Main {
    public static void main(String[] args) {
        Produk p = new Produk();
        p.harga = 25000;
    }
}`,
    options: [
      "harga bertipe private sehingga tidak dapat diakses langsung dari class Main; ubah nilai melalui setter.",
      "Class Produk tidak memiliki main.",
      "harga harus bertipe double.",
      "Objek p harus bertipe static.",
    ],
    correctOptionIndex: 0,
    fixedCode: `// Tambahkan public void setHarga(int harga) di Produk, lalu panggil:
p.setHarga(25000);`,
    modelAnswer: "Field private hanya bisa diakses di dalam class Produk sendiri. Gunakan method setter public untuk mengubah nilainya.",
    explanation: "Access modifier private menyembunyikan field dari class lain.",
    points: 2,
  },

  // Modul 4 ekstra
  {
    id: "drill-04-a",
    chapterId: "chapter-04",
    chapterNumber: 4,
    type: "complete-code",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Menggunakan extends dan super() pada inheritance sederhana.",
    referenceNote: "Modul 4 — Subbab 4.5 & 4.9 (Hal. 4, 8–9)",
    question: "Lengkapi inheritance antara `Pegawai` dan `Manajer` berikut:",
    code: `class Pegawai {
    String nama;
    Pegawai(String nama) { this.nama = nama; }
}
class Manajer [1]__________ Pegawai {
    String divisi;
    Manajer(String nama, String divisi) {
        [2]__________(nama);
        this.divisi = divisi;
    }
}`,
    blanks: [
      { id: "b1", label: "[1] Keyword pewarisan", acceptedAnswers: ["extends"] },
      { id: "b2", label: "[2] Panggil constructor superclass", acceptedAnswers: ["super"] },
    ],
    modelAnswer: "[1] extends, [2] super",
    explanation: "Subclass mewarisi superclass dengan extends dan meneruskan argumen ke constructor induk via super(nama).",
    points: 2,
  },
  {
    id: "drill-04-b",
    chapterId: "chapter-04",
    chapterNumber: 4,
    type: "multiple-choice",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Memahami batasan single inheritance pada class Java.",
    referenceNote: "Modul 4 — Subbab 4.11 (Hal. 11–12)",
    question: "Apakah di Java sebuah class boleh menuliskan `class Anak extends Ayah, Ibu`?",
    options: [
      "Boleh jika keduanya class public.",
      "Tidak boleh; class di Java hanya mendukung pewarisan tunggal (single inheritance) melalui extends.",
      "Boleh selama tidak memiliki method yang sama.",
      "Boleh jika menggunakan keyword super dua kali.",
    ],
    correctOptionIndex: 1,
    modelAnswer: "Tidak boleh; class di Java hanya mendukung pewarisan tunggal (single inheritance) melalui extends.",
    explanation: "Java melarang multiple inheritance antar class untuk menghindari ambiguitas; kebutuhan multi-perilaku diselesaikan menggunakan interface.",
    points: 2,
  },

  // Modul 5 ekstra
  {
    id: "drill-05-a",
    chapterId: "chapter-05",
    chapterNumber: 5,
    type: "predict-output",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Membedakan compile-time overloading dengan runtime overriding.",
    referenceNote: "Modul 5 — Subbab 5.4 & 5.5 (Hal. 2–4)",
    question: "Apa output dari program berikut?",
    code: `class Kalkulator {
    int tambah(int a, int b) { return a + b; }
    int tambah(int a, int b, int c) { return a + b + c; }
}
public class UjiKalk {
    public static void main(String[] args) {
        Kalkulator k = new Kalkulator();
        System.out.println(k.tambah(2, 3) + "-" + k.tambah(1, 2, 3));
    }
}`,
    options: ["5-6", "6-5", "5-5", "Error kompilasi karena nama method sama"],
    correctOptionIndex: 0,
    modelAnswer: "5-6",
    explanation: "Method overloading memanggil tambah(2,3) -> 5 dan tambah(1,2,3) -> 6 berdasarkan jumlah parameter.",
    points: 2,
  },
  {
    id: "drill-05-b",
    chapterId: "chapter-05",
    chapterNumber: 5,
    type: "multiple-choice",
    difficulty: "medium",
    sourceType: "uas-inspired",
    learningObjective: "Mencegah ClassCastException dengan operator instanceof.",
    referenceNote: "UAS PBO 25-26 Soal 3 & Modul 5–6",
    question: "Jika `Dosen d = new DosenTetap(\"Eko\");` lalu langsung dijalankan `DosenTB tb = (DosenTB) d;` tanpa pengecekan `instanceof`, apa yang terjadi saat program dijalankan?",
    options: [
      "Berhasil karena keduanya turunan Dosen.",
      "Terjadi ClassCastException pada runtime karena object asli di memori adalah DosenTetap, bukan DosenTB.",
      "Otomatis mengubah object menjadi DosenTB.",
      "Variabel tb bernilai null tanpa error.",
    ],
    correctOptionIndex: 1,
    modelAnswer: "Terjadi ClassCastException pada runtime karena object asli di memori adalah DosenTetap, bukan DosenTB.",
    explanation: "Downcasting hanya valid jika tipe runtime object benar-benar kompatibel dengan tipe target.",
    points: 2,
  },

  // Modul 6 ekstra
  {
    id: "drill-06-a",
    chapterId: "chapter-06",
    chapterNumber: 6,
    type: "predict-output",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Melacak polimorfisme melalui array bertipe interface/abstract class.",
    referenceNote: "Modul 6 — Subbab 6.13 (Hal. 9–10)",
    question: "Tentukan output yang dicetak:",
    code: `interface Pembayaran {
    void bayar(int nominal);
}
class QRIS implements Pembayaran {
    public void bayar(int n) { System.out.println("QRIS: " + n); }
}
class Tunai implements Pembayaran {
    public void bayar(int n) { System.out.println("Tunai: " + n); }
}
public class Kasir {
    public static void main(String[] args) {
        Pembayaran[] daftar = { new QRIS(), new Tunai() };
        for (Pembayaran p : daftar) {
            p.bayar(15000);
        }
    }
}`,
    options: [
      "QRIS: 15000\nTunai: 15000",
      "Tunai: 15000\nQRIS: 15000",
      "Pembayaran: 15000",
      "Error karena interface tidak bisa dijadikan tipe array",
    ],
    correctOptionIndex: 0,
    modelAnswer: "QRIS: 15000\nTunai: 15000",
    explanation: "Interface dapat menjadi tipe referensi maupun tipe elemen array untuk menampung seluruh class yang mengimplementasikannya.",
    points: 2,
  },
  {
    id: "drill-06-b",
    chapterId: "chapter-06",
    chapterNumber: 6,
    type: "short-answer",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Memilih secara tepat kapan menggunakan Abstract Class vs Interface.",
    referenceNote: "Modul 6 — Subbab 6.11 & 6.15 (Hal. 7, 13)",
    question: "Kapan sebaiknya kita memilih `abstract class` dan kapan memilih `interface` saat merancang sistem PBO di Java?",
    modelAnswer: "Gunakan abstract class saat class-class turunan memiliki hubungan identitas 'is-a' yang kuat serta berbagi field/state bersama, constructor, atau implementasi method konkret bersama. Gunakan interface saat ingin mendefinisikan kontrak kemampuan ('can-do', misalnya Printable, Serializable, Terbang) yang dapat diimplementasikan oleh berbagai class yang tidak harus berada dalam satu hierarki inheritance.",
    rubric: [
      "Menjelaskan abstract class untuk berbagi state/field, constructor, dan hierarki is-a tunggal.",
      "Menjelaskan interface untuk kontrak kemampuan (can-do) dan dukungan multiple implementation.",
    ],
    explanation: "Keduanya saling melengkapi: satu class bisa mewarisi satu abstract class (extends) sekaligus mengimplementasikan banyak interface (implements).",
    points: 3,
  },

  // Modul 7 ekstra
  {
    id: "drill-07-a",
    chapterId: "chapter-07",
    chapterNumber: 7,
    type: "complete-code",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Menerapkan Aggregation dengan menerima objek dari luar via constructor.",
    referenceNote: "Modul 7 — Subbab 7.9 (Hal. 9–10)",
    question: "Lengkapi relasi **Aggregation** di mana objek `Dosen` dibuat di luar lalu dimasukkan ke dalam `Jurusan`:",
    code: `class Jurusan {
    String namaJurusan;
    [1]__________ kaprodi;

    Jurusan(String namaJurusan, Dosen kaprodi) {
        this.namaJurusan = namaJurusan;
        [2]__________.kaprodi = kaprodi;
    }
}`,
    blanks: [
      { id: "b1", label: "[1] Tipe field kaprodi", acceptedAnswers: ["Dosen"] },
      { id: "b2", label: "[2] Referensi objek Jurusan", acceptedAnswers: ["this"] },
    ],
    modelAnswer: "[1] Dosen, [2] this",
    explanation: "Pada Aggregation, class induk menyimpan referensi tipe objek bagian (Dosen) dan menerima objeknya dari luar melalui constructor atau setter.",
    points: 2,
  },
  {
    id: "drill-07-b",
    chapterId: "chapter-07",
    chapterNumber: 7,
    type: "find-the-bug",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Menghindari NullPointerException saat mengakses atribut objek relasi yang belum diinisialisasi.",
    referenceNote: "Modul 7 — Subbab 7.9 & 7.10",
    question: "Ketika `new Komputer().tampilkanCPU()` dipanggil, program mengalami `NullPointerException`. Apa penyebabnya?",
    code: `class CPU {
    String seri = "i7";
}
class Komputer {
    CPU cpu;
    void tampilkanCPU() {
        System.out.println(cpu.seri);
    }
}`,
    options: [
      "Field cpu belum pernah diinstansiasi (masih null) sebelum cpu.seri diakses.",
      "Class CPU harus extends Komputer.",
      "Variabel seri harus bertipe int.",
      "Method tampilkanCPU() wajib static.",
    ],
    correctOptionIndex: 0,
    fixedCode: `class Komputer {
    CPU cpu = new CPU();
    void tampilkanCPU() {
        System.out.println(cpu.seri);
    }
}`,
    modelAnswer: "Inisialisasi cpu = new CPU(); di constructor atau deklarasi field sebelum mengakses cpu.seri.",
    explanation: "Field bertipe objek di Java bernilai default null sampai diisi referensi objek nyata.",
    points: 2,
  },

  // Modul 8 ekstra
  {
    id: "drill-08-a",
    chapterId: "chapter-08",
    chapterNumber: 8,
    type: "predict-output",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Melacak urutan eksekusi blok try, catch, dan finally.",
    referenceNote: "Modul 8 — Subbab 8.7 (Hal. 5–6)",
    question: "Apa output eksak yang tercetak ketika kode berikut dijalankan?",
    code: `public class UjiFinally {
    public static void main(String[] args) {
        try {
            int x = 10 / 0;
            System.out.println("Aman");
        } catch (ArithmeticException e) {
            System.out.println("Tangkap");
        } finally {
            System.out.println("Selesai");
        }
    }
}`,
    options: ["Tangkap\nSelesai", "Aman\nSelesai", "Tangkap", "Selesai"],
    correctOptionIndex: 0,
    modelAnswer: "Tangkap\nSelesai",
    explanation: "10 / 0 memicu ArithmeticException sehingga \"Aman\" dilewati, blok catch mencetak \"Tangkap\", dan blok finally selalu dijalankan untuk mencetak \"Selesai\".",
    points: 2,
  },
  {
    id: "drill-08-b",
    chapterId: "chapter-08",
    chapterNumber: 8,
    type: "find-the-bug",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Memperbaiki urutan catch dari exception spesifik ke umum.",
    referenceNote: "Modul 8 — Subbab 8.7.4 (Hal. 6)",
    question: "Mengapa blok `try-catch` berikut gagal dikompilasi di Java?",
    code: `try {
    int[] arr = new int[2];
    arr[5] = 10;
} catch (Exception e) {
    System.out.println("Umum");
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Indeks salah");
}`,
    options: [
      "Catch Exception yang lebih umum diletakkan di atas ArrayIndexOutOfBoundsException yang lebih spesifik sehingga blok kedua unreachable.",
      "ArrayIndexOutOfBoundsException tidak boleh ditangkap.",
      "Array berukuran 2 hanya boleh berisi 0.",
      "Exception harus ditulis di blok finally.",
    ],
    correctOptionIndex: 0,
    fixedCode: `try {
    int[] arr = new int[2];
    arr[5] = 10;
} catch (ArrayIndexOutOfBoundsException e) {
    System.out.println("Indeks salah");
} catch (Exception e) {
    System.out.println("Umum");
}`,
    modelAnswer: "Pindahkan catch (ArrayIndexOutOfBoundsException e) ke atas catch (Exception e) karena subclass exception harus ditangkap sebelum superclass Exception.",
    explanation: "Jika Exception berada di atas, semua exception sudah tertangkap olehnya sehingga compiler menolak catch di bawahnya.",
    points: 2,
  },
];
