import type { QuestionItem } from "@/types/curriculum";

export const QUESTIONS_PART_A: QuestionItem[] = [
  // ========================
  // MODUL 1 (5 soal di UAS + ekstra)
  // ========================
  {
    id: "uas-01",
    chapterId: "chapter-01",
    chapterNumber: 1,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Memahami peran JVM dan bytecode dalam prinsip Write Once, Run Anywhere.",
    referenceNote: "Modul 1 — Subbab 1.3 & 1.4 (Hal. 1–2)",
    question: "Komponen Java yang bertugas mengeksekusi bytecode agar program dapat berjalan di berbagai sistem operasi (Windows, Linux, macOS) adalah ...",
    options: ["Apache NetBeans", "Java Virtual Machine (JVM)", "Java Source Compiler", "Java Text Writer"],
    correctOptionIndex: 1,
    modelAnswer: "Java Virtual Machine (JVM)",
    explanation: "Sesuai Modul 1 (Hal. 2), source code Java dikompilasi menjadi bytecode yang bersifat platform-independent dan dijalankan oleh JVM pada sistem operasi masing-masing.",
    points: 2,
  },
  {
    id: "uas-02",
    chapterId: "chapter-01",
    chapterNumber: 1,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Menggunakan tipe data dan konstanta final dengan tepat.",
    referenceNote: "Modul 1 — Subbab 1.8 (Hal. 4–5)",
    question: "Deklarasi berikut yang paling tepat digunakan di Java untuk menyimpan konstanta nama kampus yang nilainya tidak boleh diubah adalah ...",
    options: [
      "const String NAMA_KAMPUS = \"ITERA\";",
      "final String NAMA_KAMPUS = \"ITERA\";",
      "static char NAMA_KAMPUS = 'ITERA';",
      "private boolean NAMA_KAMPUS = \"ITERA\";",
    ],
    correctOptionIndex: 1,
    modelAnswer: "final String NAMA_KAMPUS = \"ITERA\";",
    explanation: "Di Java, konstanta dideklarasikan dengan keyword final (bukan const), dan teks disimpan menggunakan tipe String dengan petik ganda.",
    points: 2,
  },
  {
    id: "uas-03",
    chapterId: "chapter-01",
    chapterNumber: 1,
    type: "predict-output",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Memprediksi hasil operasi aritmatika integer, modulus, dan operator ternary.",
    referenceNote: "Modul 1 — Subbab 1.9 (Hal. 6–10)",
    question: "Tentukan output eksak yang tercetak ketika kode Java berikut dijalankan:",
    code: `public class UjiOperator {
    public static void main(String[] args) {
        int a = 17;
        int b = 5;
        int bagi = a / b;
        int sisa = a % b;
        String ket = (bagi >= 3 && sisa == 2) ? "Sesuai" : "Lainnya";
        System.out.println(bagi + ":" + sisa + ":" + ket);
    }
}`,
    options: ["3:2:Sesuai", "3.4:2:Lainnya", "3:2:Lainnya", "4:2:Sesuai"],
    correctOptionIndex: 0,
    modelAnswer: "3:2:Sesuai",
    explanation: "Karena a dan b bertipe int, 17 / 5 menghasilkan 3 (pembagian bulat) dan 17 % 5 menghasilkan 2. Kondisi (3 >= 3 && 2 == 2) bernilai true sehingga operator ternary memilih \"Sesuai\".",
    points: 2,
  },
  {
    id: "uas-04",
    chapterId: "chapter-01",
    chapterNumber: 1,
    type: "find-the-bug",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Mengidentifikasi kesalahan batas indeks array dalam perulangan.",
    referenceNote: "Modul 1 — Subbab 1.11 (Hal. 12–14)",
    question: "Perhatikan potongan kode array berikut. Kesalahan apa yang menyebabkan program berhenti dengan error saat dijalankan?",
    code: `public class DaftarNIM {
    public static void main(String[] args) {
        int[] nilai = {80, 85, 90, 75};
        for (int i = 0; i <= nilai.length; i++) {
            System.out.println("Nilai: " + nilai[i]);
        }
    }
}`,
    options: [
      "Array int[] seharusnya menggunakan kurung kurawal pada saat deklarasi tipe.",
      "Kondisi i <= nilai.length mencoba mengakses indeks ke-4 yang melebihi batas indeks terakhir (3).",
      "Variabel i seharusnya bertipe double.",
      "Properti nilai.length harus ditulis nilai.length().",
    ],
    correctOptionIndex: 1,
    fixedCode: `for (int i = 0; i < nilai.length; i++) {
    System.out.println("Nilai: " + nilai[i]);
}`,
    modelAnswer: "Kondisi i <= nilai.length menyebabkan akses nilai[4] yang memicu ArrayIndexOutOfBoundsException; seharusnya i < nilai.length.",
    explanation: "Array berisi 4 elemen memiliki indeks valid 0, 1, 2, dan 3. Operator <= membuat loop berjalan hingga i = 4 sehingga melewati batas array.",
    points: 2,
  },
  {
    id: "uas-05",
    chapterId: "chapter-01",
    chapterNumber: 1,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Memahami struktur kondisional if-else if.",
    referenceNote: "Modul 1 — Subbab 1.10.3 (Hal. 12)",
    question: "Pada struktur if (nilai >= 85) -> Grade A, else if (nilai >= 75) -> Grade B, else -> Grade C, output untuk nilai = 75 adalah ...",
    options: ["Grade A", "Grade B", "Grade C", "Grade A dan Grade B"],
    correctOptionIndex: 1,
    modelAnswer: "Grade B",
    explanation: "Kondisi pertama (75 >= 85) bernilai false, lalu dicek kondisi kedua (75 >= 75) bernilai true, sehingga mencetak Grade B dan cabang else dilewati.",
    points: 2,
  },

  // ========================
  // MODUL 2 (5 soal di UAS)
  // ========================
  {
    id: "uas-06",
    chapterId: "chapter-02",
    chapterNumber: 2,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Membedakan konsep class, object, field, dan constructor.",
    referenceNote: "Modul 2 — Subbab 2.5, 2.6, 2.12 (Hal. 4–12)",
    question: "Pernyataan yang PALING tepat mengenai Constructor dalam bahasa Java adalah ...",
    options: [
      "Constructor harus diberi tipe kembalian void agar bisa dipanggil.",
      "Nama constructor boleh berbeda dengan nama class selama bertipe public.",
      "Constructor memiliki nama sama dengan class, tidak memiliki return type (termasuk void), dan otomatis dijalankan saat new dipanggil.",
      "Satu class hanya boleh memiliki maksimal satu constructor.",
    ],
    correctOptionIndex: 2,
    modelAnswer: "Constructor memiliki nama sama dengan class, tidak memiliki return type (termasuk void), dan otomatis dijalankan saat new dipanggil.",
    explanation: "Sesuai Modul 2 (Hal. 12–14), constructor tidak boleh memiliki return type bahkan void sekalipun, dan sebuah class dapat memiliki lebih dari satu constructor (constructor overloading).",
    points: 2,
  },
  {
    id: "uas-07",
    chapterId: "chapter-02",
    chapterNumber: 2,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Mengenali karakteristik dasar OOP (Abstraksi, Enkapsulasi, Reusability, Komunikasi Antarobjek).",
    referenceNote: "Modul 2 — Subbab 2.4 (Hal. 2–3)",
    question: "Dalam sistem akademik ITERA, kita hanya mengambil atribut nama, nim, dan prodi untuk class Mahasiswa serta mengabaikan warna tas atau ukuran sepatu. Karakteristik OOP yang diterapkan adalah ...",
    options: ["Polymorphism", "Abstraksi", "Multilevel Inheritance", "Exception Handling"],
    correctOptionIndex: 1,
    modelAnswer: "Abstraksi",
    explanation: "Abstraksi adalah proses mengambil ciri dan perilaku penting yang relevan dari suatu objek sambil mengabaikan detail yang belum diperlukan (Modul 2 Hal. 2).",
    points: 2,
  },
  {
    id: "uas-08",
    chapterId: "chapter-02",
    chapterNumber: 2,
    type: "predict-output",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Melacak eksekusi constructor overloading dan nilai atribut object.",
    referenceNote: "Modul 2 — Subbab 2.12.2 (Hal. 14–15)",
    question: "Apa output program berikut ketika dijalankan?",
    code: `class MataKuliah {
    String namaMk;
    int sks;

    MataKuliah() {
        this.namaMk = "PBO";
        this.sks = 3;
    }

    MataKuliah(String namaMk, int sks) {
        this.namaMk = namaMk;
        this.sks = sks;
    }
}

public class UjiMK {
    public static void main(String[] args) {
        MataKuliah m1 = new MataKuliah();
        MataKuliah m2 = new MataKuliah("Basis Data", 4);
        System.out.println(m1.namaMk + "-" + m1.sks);
        System.out.println(m2.namaMk + "-" + m2.sks);
    }
}`,
    options: [
      "PBO-3\nBasis Data-4",
      "null-0\nBasis Data-4",
      "PBO-3\nPBO-3",
      "Error kompilasi karena nama constructor sama",
    ],
    correctOptionIndex: 0,
    modelAnswer: "PBO-3\nBasis Data-4",
    explanation: "m1 memanggil constructor tanpa parameter (PBO, 3) sedangkan m2 memanggil constructor dengan 2 parameter (Basis Data, 4) melalui constructor overloading.",
    points: 2,
  },
  {
    id: "uas-09",
    chapterId: "chapter-02",
    chapterNumber: 2,
    type: "find-the-bug",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Menemukan kesalahan penulisan return type pada constructor dan lupa this.",
    referenceNote: "Modul 2 — Subbab 2.11 & 2.12 (Hal. 11–13)",
    question: "Class Dosen berikut gagal menginisialisasi atribut nama saat new Dosen(\"Alya\") dipanggil. Penyebab utamanya adalah ...",
    code: `class Dosen {
    String nama;

    void Dosen(String nama) {
        this.nama = nama;
    }
}
public class MainDosen {
    public static void main(String[] args) {
        Dosen d = new Dosen("Alya");
        System.out.println(d.nama);
    }
}`,
    options: [
      "Atribut String nama seharusnya static.",
      "Penulisan void sebelum Dosen(String nama) menjadikannya method biasa, bukan constructor, sehingga new Dosen(\"Alya\") tidak menemukan constructor berparameter.",
      "System.out.println tidak boleh mencetak d.nama.",
      "Keyword this hanya boleh dipakai di method main.",
    ],
    correctOptionIndex: 1,
    fixedCode: `class Dosen {
    String nama;
    Dosen(String nama) {
        this.nama = nama;
    }
}`,
    modelAnswer: "Hapus kata kunci void pada deklarasi Dosen(String nama) karena constructor tidak memiliki tipe kembalian.",
    explanation: "Ketika diberi void, Java menganggap void Dosen(String nama) sebagai method biasa. Class Dosen hanya memiliki constructor default tanpa parameter sehingga new Dosen(\"Alya\") error.",
    points: 2,
  },
  {
    id: "uas-10",
    chapterId: "chapter-02",
    chapterNumber: 2,
    type: "complete-code",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Menggunakan keyword this dan new untuk instansiasi objek.",
    referenceNote: "Modul 2 — Subbab 2.6 & 2.11 (Hal. 5, 11–12)",
    question: "Lengkapi dua bagian rumpang pada program berikut:",
    code: `class Laboratorium {
    String namaLab;

    Laboratorium(String namaLab) {
        [1]__________.namaLab = namaLab;
    }
}
public class UjiLab {
    public static void main(String[] args) {
        Laboratorium lab = [2]__________ Laboratorium("Lab Multimedia");
    }
}`,
    blanks: [
      { id: "b1", label: "[1] Merujuk field objek aktif", acceptedAnswers: ["this"] },
      { id: "b2", label: "[2] Keyword instansiasi objek", acceptedAnswers: ["new"] },
    ],
    modelAnswer: "[1] this, [2] new",
    explanation: "this membedakan field namaLab dari parameter namaLab, sedangkan new menginstansiasi object Laboratorium di memori.",
    points: 2,
  },

  // ========================
  // MODUL 3 (5 soal di UAS — kuat pada pola Soal 1 & 2 UAS)
  // ========================
  {
    id: "uas-11",
    chapterId: "chapter-03",
    chapterNumber: 3,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Membedakan tingkat akses public, private, protected, dan default.",
    referenceNote: "Modul 3 — Subbab 3.5 (Hal. 2)",
    question: "Access modifier yang membatasi agar suatu atribut hanya dapat diakses oleh class tempat atribut itu dideklarasikan, serta oleh subclass-nya (atau package yang sama), adalah ...",
    options: ["private", "default (tanpa modifier)", "protected", "public"],
    correctOptionIndex: 2,
    modelAnswer: "protected",
    explanation: "Sesuai tabel Access Modifier Modul 3 (Hal. 2), protected dapat diakses dalam package yang sama atau oleh subclass (turunan), sementara private hanya di dalam class yang sama.",
    points: 2,
  },
  {
    id: "uas-12",
    chapterId: "chapter-03",
    chapterNumber: 3,
    type: "complete-code",
    difficulty: "medium",
    sourceType: "uas-inspired",
    learningObjective: "Melengkapi class terenkapsulasi beserta getter, setter, dan validasi nilai.",
    referenceNote: "UAS PBO 25-26 Soal 1 (Hal. 4) & Modul 3 Subbab 3.7–3.8",
    question: "Diadaptasi dari pola soal evaluasi UAS (Soal 1 — UAS-inspired practice): Lengkapi 5 bagian rumpang pada class Dosen berikut agar menerapkan enkapsulasi dengan benar:",
    code: `public class Dosen {
    [1]__________ String nama;
    [2]__________ double skorEdom;

    public Dosen(String nama) {
        this.nama = nama;
        this.skorEdom = 0.0;
    }

    public [3]__________ getSkorEdom() {
        return [4]__________;
    }

    public [5]__________ setSkorEdom(double skorEdomBaru) {
        if (skorEdomBaru >= 0.0 && skorEdomBaru <= 4.0) {
            this.skorEdom = skorEdomBaru;
        } else {
            System.out.println("Skor evaluasi tidak valid!");
        }
    }
}`,
    blanks: [
      { id: "b1", label: "[1] Access modifier nama", acceptedAnswers: ["private"] },
      { id: "b2", label: "[2] Access modifier skorEdom", acceptedAnswers: ["private"] },
      { id: "b3", label: "[3] Tipe kembalian getter", acceptedAnswers: ["double"] },
      { id: "b4", label: "[4] Variabel yang dikembalikan", acceptedAnswers: ["skorEdom", "this.skorEdom"] },
      { id: "b5", label: "[5] Tipe kembalian setter", acceptedAnswers: ["void"] },
    ],
    modelAnswer: "[1] private, [2] private, [3] double, [4] skorEdom, [5] void",
    explanation: "Atribut harus private agar tidak diubah langsung dari luar class. Getter mengembalikan double (skorEdom), sedangkan setter bertipe void dan memvalidasi rentang 0.0–4.0 sebelum mengubah this.skorEdom.",
    points: 3,
  },
  {
    id: "uas-13",
    chapterId: "chapter-03",
    chapterNumber: 3,
    type: "code-analysis",
    difficulty: "medium",
    sourceType: "uas-inspired",
    learningObjective: "Menganalisis pelanggaran enkapsulasi dan risiko teknis atribut public.",
    referenceNote: "UAS PBO 25-26 Soal 2a (Hal. 5) & Modul 3 Subbab 3.4, 3.8",
    question: "Diadaptasi dari pola soal evaluasi UAS (UAS-inspired practice): Pada draf class Buku terdapat deklarasi `public int stokTersedia;` dan method `pinjamBuku()` yang langsung menjalankan `stokTersedia -= 1;` tanpa pengecekan. Sebutkan konsep PBO apa yang dilanggar dan jelaskan dua risiko teknis jika class tersebut dipakai program lain!",
    code: `public class Buku {
    public String judulBuku;
    public int stokTersedia;

    public Buku(String judulBuku, int stokTersedia) {
        this.judulBuku = judulBuku;
        this.stokTersedia = stokTersedia;
    }

    public void pinjamBuku() {
        stokTersedia -= 1;
        System.out.println("Buku " + judulBuku + " berhasil dipinjam.");
    }
}`,
    modelAnswer: "Melanggar prinsip Enkapsulasi. Risiko teknis: (1) Class luar dapat memanipulasi stokTersedia secara langsung menjadi nilai tidak masuk akal seperti negatif (-10) tanpa melalui validasi; (2) Pemanggilan pinjamBuku() saat stok 0 membuat stokTersedia menjadi minus dan tetap mencetak pesan berhasil dipinjam.",
    rubric: [
      "Menyebutkan pelanggaran prinsip Enkapsulasi (data hiding / access modifier).",
      "Menjelaskan risiko manipulasi langsung dari luar class (misalnya b.stokTersedia = -5) tanpa kontrol/validasi.",
      "Menjelaskan risiko inkonsistensi logika bisnis (stok menjadi negatif saat pinjamBuku() dipanggil ketika stok habis).",
    ],
    explanation: "Dengan modifier public, tidak ada batas perlindungan (invariant) terhadap nilai stokTersedia. Perbaikannya adalah mengubah atribut menjadi private, menyediakan getter/setter bervalidasi, dan mengecek if (stokTersedia > 0) di dalam pinjamBuku().",
    points: 4,
  },
  {
    id: "uas-14",
    chapterId: "chapter-03",
    chapterNumber: 3,
    type: "implementation",
    difficulty: "hard",
    sourceType: "uas-inspired",
    learningObjective: "Menulis ulang class dengan enkapsulasi yang benar dan validasi logika bisnis.",
    referenceNote: "UAS PBO 25-26 Soal 2c (Hal. 5) & Modul 3",
    question: "Diadaptasi dari pola soal evaluasi UAS (UAS-inspired practice): Tulis ulang class Buku dari skenario perpustakaan agar menerapkan enkapsulasi yang benar (`private` atribut, getter/setter, dan `protected` atau getter untuk subclass) serta perbaiki `pinjamBuku()` agar jika `stokTersedia` bernilai 0, program mencetak `\"Stok kosong\"` dan stok tidak menjadi minus.",
    code: `// Lengkapi perbaikan class Buku:
public class Buku {
    // atribut private, constructor, getter/setter, dan pinjamBuku() bervalidasi
}`,
    modelAnswer: `public class Buku {
    private String judulBuku;
    private int stokTersedia;

    public Buku(String judulBuku, int stokTersedia) {
        this.judulBuku = judulBuku;
        setStokTersedia(stokTersedia);
    }

    public String getJudulBuku() {
        return judulBuku;
    }

    public void setJudulBuku(String judulBuku) {
        this.judulBuku = judulBuku;
    }

    public int getStokTersedia() {
        return stokTersedia;
    }

    public void setStokTersedia(int stokTersedia) {
        if (stokTersedia >= 0) {
            this.stokTersedia = stokTersedia;
        } else {
            this.stokTersedia = 0;
        }
    }

    public void pinjamBuku() {
        if (stokTersedia > 0) {
            stokTersedia -= 1;
            System.out.println("Buku " + judulBuku + " berhasil dipinjam.");
        } else {
            System.out.println("Stok kosong");
        }
    }
}`,
    rubric: [
      "Atribut judulBuku dan stokTersedia diubah menjadi private.",
      "Tersedia getter dan setter (dengan validasi stok >= 0).",
      "Method pinjamBuku() mengecek apakah stokTersedia > 0 sebelum mengurangi stok.",
      "Saat stok <= 0, tidak mengurangi stok dan mencetak pesan \"Stok kosong\".",
    ],
    explanation: "Enkapsulasi menjaga stokTersedia hanya dapat dimodifikasi lewat constructor/setter yang tervalidasi dan pinjamBuku() yang memeriksa ketersediaan stok terlebih dahulu.",
    points: 5,
  },
  {
    id: "uas-15",
    chapterId: "chapter-03",
    chapterNumber: 3,
    type: "multiple-choice",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Memahami perilaku validasi pada method setter.",
    referenceNote: "Modul 3 — Subbab 3.8 (Hal. 5)",
    question: "Jika objek `m1` memiliki `semester = 3`, lalu dipanggil `m1.setSemester(0)` dengan validasi `if (semester > 0) { this.semester = semester; }`, maka nilai `m1.getSemester()` sesudahnya adalah ...",
    options: ["0", "1", "3", "null"],
    correctOptionIndex: 2,
    modelAnswer: "3",
    explanation: "Kondisi 0 > 0 bernilai false sehingga assignment tidak dieksekusi; nilai atribut semester tetap mempertahankan nilai valid sebelumnya (3).",
    points: 2,
  },

  // ========================
  // MODUL 4 (5 soal di UAS — mencakup pola Soal 2b & 2d UAS)
  // ========================
  {
    id: "uas-16",
    chapterId: "chapter-04",
    chapterNumber: 4,
    type: "multiple-choice",
    difficulty: "easy",
    sourceType: "original",
    learningObjective: "Memahami keyword extends dan alur pewarisan multilevel.",
    referenceNote: "Modul 4 — Subbab 4.5 & 4.11 (Hal. 4, 11–12)",
    question: "Diketahui `class Anjing extends Hewan` dan `class GoldenRetriever extends Anjing`. Pernyataan yang BENAR adalah ...",
    options: [
      "GoldenRetriever hanya mewarisi anggota Anjing dan tidak mewarisi anggota Hewan.",
      "GoldenRetriever mewarisi anggota Anjing sekaligus anggota Hewan secara tidak langsung (multilevel inheritance).",
      "Hewan otomatis mewarisi method berenang() milik GoldenRetriever.",
      "Java melarang pewarisan bertingkat lebih dari dua level.",
    ],
    correctOptionIndex: 1,
    modelAnswer: "GoldenRetriever mewarisi anggota Anjing sekaligus anggota Hewan secara tidak langsung (multilevel inheritance).",
    explanation: "Pada multilevel inheritance (Modul 4 Hal. 11–12), subclass di level bawah mewarisi seluruh anggota yang diwariskan oleh superclass di atasnya.",
    points: 2,
  },
  {
    id: "uas-17",
    chapterId: "chapter-04",
    chapterNumber: 4,
    type: "short-answer",
    difficulty: "medium",
    sourceType: "uas-inspired",
    learningObjective: "Menjelaskan efisiensi inheritance dibanding membuat class-class independen.",
    referenceNote: "UAS PBO 25-26 Soal 2b (Hal. 5) & Modul 4 Subbab 4.13",
    question: "Diadaptasi dari pola soal evaluasi UAS (UAS-inspired practice): Sebuah sistem perpustakaan menangani BukuCetak dan EBook. Mengapa menjadikan class Buku sebagai Superclass jauh lebih efisien dibandingkan membuat class BukuCetak dan EBook secara terpisah/independen? Berikan dua alasan!",
    modelAnswer: "1. Mengurangi duplikasi kode (DRY / reusability): atribut umum seperti judulBuku dan stokTersedia serta method dasar cukup ditulis satu kali di superclass Buku lalu diwariskan ke BukuCetak dan EBook.\n2. Memudahkan pemeliharaan dan pengembangan: jika ada perubahan atau penambahan atribut/method umum (misalnya pengarang atau infoBuku()), cukup diubah di superclass Buku dan otomatis berlaku di semua subclass, sekaligus memungkinkan polimorfisme dengan tipe referensi Buku.",
    rubric: [
      "Alasan 1: Menghindari duplikasi kode / mendukung code reusability untuk atribut & method umum.",
      "Alasan 2: Memudahkan pemeliharaan, pengembangan fitur baru, atau mendukung polimorfisme melalui satu tipe superclass Buku.",
    ],
    explanation: "Sesuai Modul 4 Subbab 4.13 (Hal. 13), keuntungan utama inheritance adalah mengurangi duplikasi kode, membuat struktur program rapi, mendukung reusability, dan mempermudah pengembangan.",
    points: 4,
  },
  {
    id: "uas-18",
    chapterId: "chapter-04",
    chapterNumber: 4,
    type: "predict-output",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Melacak urutan eksekusi constructor superclass melalui super() dan method super.",
    referenceNote: "Modul 4 — Subbab 4.9 & 4.10 (Hal. 8–11)",
    question: "Apa output eksak ketika program berikut dijalankan?",
    code: `class Kendaraan {
    String merk;
    Kendaraan(String merk) {
        this.merk = merk;
        System.out.println("Konstruktor Kendaraan: " + merk);
    }
    void info() {
        System.out.println("Jenis: Kendaraan");
    }
}
class Motor extends Kendaraan {
    Motor(String merk) {
        super(merk);
        System.out.println("Konstruktor Motor");
    }
    @Override
    void info() {
        super.info();
        System.out.println("Merk: " + merk);
    }
}
public class UjiMotor {
    public static void main(String[] args) {
        Motor m = new Motor("Honda");
        m.info();
    }
}`,
    options: [
      "Konstruktor Kendaraan: Honda\nKonstruktor Motor\nJenis: Kendaraan\nMerk: Honda",
      "Konstruktor Motor\nKonstruktor Kendaraan: Honda\nMerk: Honda",
      "Konstruktor Kendaraan: Honda\nJenis: Kendaraan\nMerk: Honda",
      "Error karena super(merk) dan super.info() tidak boleh dipakai bersama",
    ],
    correctOptionIndex: 0,
    modelAnswer: "Konstruktor Kendaraan: Honda\nKonstruktor Motor\nJenis: Kendaraan\nMerk: Honda",
    explanation: "Saat new Motor(\"Honda\"), super(merk) menjalankan constructor Kendaraan terlebih dahulu lalu body constructor Motor. Saat m.info() dipanggil, super.info() mencetak \"Jenis: Kendaraan\" sebelum \"Merk: Honda\".",
    points: 2,
  },
  {
    id: "uas-19",
    chapterId: "chapter-04",
    chapterNumber: 4,
    type: "find-the-bug",
    difficulty: "medium",
    sourceType: "original",
    learningObjective: "Menemukan error akibat tidak memanggil super(...) saat superclass hanya punya constructor berparameter.",
    referenceNote: "Modul 4 — Subbab 4.9.1 (Hal. 9)",
    question: "Mengapa class Kucing berikut gagal dikompilasi?",
    code: `class Hewan {
    String nama;
    Hewan(String nama) {
        this.nama = nama;
    }
}
class Kucing extends Hewan {
    String ras;
    Kucing(String nama, String ras) {
        this.nama = nama;
        this.ras = ras;
    }
}`,
    options: [
      "Atribut ras seharusnya bertipe int.",
      "Class Hewan tidak memiliki constructor tanpa parameter, sehingga constructor Kucing wajib memanggil super(nama); di baris pertama.",
      "Keyword extends harus ditulis setelah body class.",
      "Class Kucing tidak boleh memiliki atribut tambahan.",
    ],
    correctOptionIndex: 1,
    fixedCode: `class Kucing extends Hewan {
    String ras;
    Kucing(String nama, String ras) {
        super(nama);
        this.ras = ras;
    }
}`,
    modelAnswer: "Tambahkan super(nama); pada baris pertama constructor Kucing karena Hewan hanya memiliki constructor berparameter Hewan(String nama).",
    explanation: "Jika superclass mendefinisikan constructor berparameter tanpa constructor default, Java tetap menyisipkan panggilan implisit super() tanpa argumen yang berujung error kompilasi jika super(nama) tidak dipanggil eksplisit.",
    points: 2,
  },
  {
    id: "uas-20",
    chapterId: "chapter-04",
    chapterNumber: 4,
    type: "implementation",
    difficulty: "medium",
    sourceType: "uas-inspired",
    learningObjective: "Membuat subclass dengan extends, super(), dan @Override method sesuai aturan bisnis.",
    referenceNote: "UAS PBO 25-26 Soal 2d (Hal. 5) & Modul 4–5",
    question: "Diadaptasi dari pola soal evaluasi UAS (UAS-inspired practice): Buatlah kode class `EBook` sebagai subclass dari class `Buku` (yang memiliki atribut private `judulBuku` dan `stokTersedia` serta constructor `Buku(String judulBuku, int stokTersedia)`). Lakukan overriding pada method `pinjamBuku()` dengan aturan: jika E-Book dipinjam, stoknya tetap/tidak berkurang, dan program hanya mencetak `\"E-Book berhasil diunduh\"`.",
    code: `public class EBook extends Buku {
    // Tulis constructor dan override pinjamBuku()
}`,
    modelAnswer: `public class EBook extends Buku {
    public EBook(String judulBuku, int stokTersedia) {
        super(judulBuku, stokTersedia);
    }

    @Override
    public void pinjamBuku() {
        System.out.println("E-Book berhasil diunduh");
    }
}`,
    rubric: [
      "Mendeklarasikan class EBook extends Buku.",
      "Menyediakan constructor EBook yang memanggil super(judulBuku, stokTersedia).",
      "Meng-override method public void pinjamBuku() dengan anotasi @Override.",
      "Tidak mengurangi stokTersedia dan hanya mencetak \"E-Book berhasil diunduh\".",
    ],
    explanation: "Subclass mewarisi struktur Buku melalui extends dan constructor super(...), lalu mengganti perilaku pinjamBuku() khusus untuk produk digital yang stoknya tidak habis saat diunduh.",
    points: 5,
  },
];
