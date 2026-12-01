import type { ChapterData } from "@/types/curriculum";

export const chapter02: ChapterData = {
  id: "chapter-02",
  number: 2,
  slug: "konsep-dasar-pbo",
  title: "Konsep Dasar Pemrograman Berorientasi Objek",
  subtitle: "Memahami paradigma OOP, class, object, field, method, modifier, keyword this, dan constructor.",
  estimatedMinutes: 30,
  sourceFile: "Modul 2 - Konsep Dasar Pemrograman Berorientasi Objek.pdf",
  sourcePagesCount: 21,
  introduction:
    "Setelah menguasai dasar sintaks Java pada BAB 1, pembahasan masuk ke cara berpikir berorientasi objek (OOP). Jika pemrograman prosedural fokus pada urutan langkah instruksi, OOP memodelkan program sebagai kumpulan objek yang memiliki data serta perilaku dan saling berinteraksi. BAB 2 menjadi jembatan penting menuju pilar inti PBO seperti enkapsulasi, pewarisan, dan polimorfisme.",
  learningObjectives: [
    "Menjelaskan pengertian pemrograman berorientasi objek (OOP).",
    "Menjelaskan enam karakteristik dasar OOP: abstraksi, enkapsulasi, pewarisan, polymorphism, reusability, dan komunikasi antarobjek.",
    "Membedakan konsep class sebagai cetak biru dan object sebagai hasil instansiasi.",
    "Mendefinisikan atribut (field), method (tanpa parameter, berparameter, dan mengembalikan nilai), serta constructor.",
    "Mengenali fungsi modifier public, private, protected, static, dan final secara sederhana.",
    "Menggunakan keyword this untuk merujuk object yang sedang aktif.",
    "Menerapkan constructor default maupun constructor overloading.",
  ],
  conceptOverview:
    "Dalam OOP, kita mengidentifikasi entitas di dalam sistem—misalnya Mahasiswa, Dosen, MataKuliah, dan Laboratorium—lalu menuangkannya ke dalam class. Dari satu class dapat diinstansiasi banyak object nyata dengan kata kunci new, masing-masing membawa nilai atribut sendiri dan berkomunikasi melalui pemanggilan method.",
  sections: [
    {
      id: "enam-karakteristik-oop",
      title: "1. Pengenalan & Enam Karakteristik Dasar OOP",
      sourceType: "source-based",
      sourcePage: "Hal. 2–3",
      paragraphs: [
        "Object Oriented Programming (OOP) memodelkan program sebagai kumpulan objek yang memiliki data (atribut) dan perilaku (method). Modul 2 menjabarkan enam karakteristik utama OOP sebagai gambaran besar:",
      ],
      bulletPoints: [
        "Abstraksi: Mengambil hal-hal penting dari objek (misalnya nama, nim, prodi pada Mahasiswa) dan mengabaikan detail yang tidak relevan.",
        "Enkapsulasi: Membungkus data dan method dalam class serta membatasi akses langsung terhadap data (misalnya melalui setNilai() dan getNilai()).",
        "Pewarisan (Inheritance): Sebuah class mewarisi atribut dan method dari class induk agar tidak menulis ulang kode (contoh: CivitasAkademika -> Mahasiswa dan Dosen).",
        "Polymorphism: Satu nama method dapat memiliki perilaku berbeda tergantung objeknya (contoh: tampilkanInfo() pada Mahasiswa vs Dosen).",
        "Reusability: Kode class yang sudah dibuat dapat digunakan kembali dan dikembangkan lebih lanjut.",
        "Message / Komunikasi Antarobjek: Objek saling bekerja sama melalui pemanggilan method (misalnya Mahasiswa memanggil method pada MataKuliah).",
      ],
    },
    {
      id: "class-object-field-method",
      title: "2. Class, Object, Atribut/Field, dan Method",
      sourceType: "source-based",
      sourcePage: "Hal. 4–10",
      paragraphs: [
        "Class adalah cetak biru (rancangan) objek, sedangkan Object adalah bentuk nyata hasil instansiasi class menggunakan operator new. Setiap object memiliki nilai field (variabel anggota class) masing-masing, kecuali yang diberi modifier static.",
        "Method adalah sekumpulan instruksi di dalam class untuk melakukan tugas tertentu. Modul 2 mengelompokkan tiga pola method dasar:",
      ],
      bulletPoints: [
        "Method tanpa parameter (void sapa()): menjalankan tugas tetap tanpa masukan.",
        "Method dengan parameter (void tampilNama(String nama)): menerima masukan data saat dipanggil agar fleksibel.",
        "Method dengan nilai kembalian (int hitungJumlah(int a, int b)): mengembalikan hasil menggunakan keyword return.",
      ],
    },
    {
      id: "modifier-dan-this",
      title: "3. Java Modifier & Keyword this",
      sourceType: "source-based",
      sourcePage: "Hal. 10–12",
      paragraphs: [
        "Modifier mengatur hak akses atau sifat class, atribut, dan method: public (dapat diakses dari luar), private (hanya di dalam class sendiri), protected (untuk package sama/inheritance), static (milik class bukan object tertentu, seperti main), dan final (nilai tidak dapat diubah/konstanta).",
        "Keyword this merujuk pada object yang sedang aktif. Penggunaan paling umum adalah membedakan atribut milik object dari parameter constructor atau method yang bernama sama (misalnya this.nama = nama;).",
      ],
    },
    {
      id: "constructor-dan-overloading",
      title: "4. Constructor, Constructor Default, dan Constructor Overloading",
      sourceType: "source-based",
      sourcePage: "Hal. 12–15",
      paragraphs: [
        "Constructor adalah method khusus yang otomatis dipanggil saat object dibuat untuk menginisialisasi nilai awal. Nama constructor wajib sama dengan nama class dan tidak memiliki tipe kembalian—bahkan tidak boleh ditulis void.",
        "Jika programmer tidak menulis constructor sama sekali (seperti pada class Buku di modul), Java menyediakan constructor default tanpa parameter. Sebaliknya, sebuah class boleh memiliki lebih dari satu constructor selama daftar parameternya berbeda; teknik ini disebut Constructor Overloading.",
      ],
    },
    {
      id: "catatan-constructor-suplemen",
      title: "5. Catatan Tambahan: Hilangnya Constructor Default Otomatis",
      sourceType: "supplementary",
      paragraphs: [
        "Penting untuk diperhatikan: Java hanya menyediakan constructor default tanpa parameter apabila class tidak mendefinisikan constructor apa pun. Begitu Anda menulis constructor berparameter seperti Mahasiswa(String nama, String nim), pemanggilan new Mahasiswa() tanpa argumen akan error kecuali Anda juga menuliskan constructor tanpa parameter secara eksplisit (overloading).",
      ],
    },
  ],
  terminology: [
    { term: "Class", definition: "Cetak biru atau rancangan yang mendefinisikan atribut dan method bagi suatu object.", sourcePage: "Hal. 4" },
    { term: "Object", definition: "Hasil nyata (instansiasi) dari sebuah class yang dibuat menggunakan keyword new.", sourcePage: "Hal. 4" },
    { term: "Field", definition: "Variabel yang menjadi anggota di dalam class untuk menyimpan data objek.", sourcePage: "Hal. 7" },
    { term: "Keyword this", definition: "Referensi yang menunjuk pada object aktif saat ini, berguna untuk membedakan field dan parameter.", sourcePage: "Hal. 11" },
    { term: "Constructor", definition: "Method khusus bernama sama dengan class tanpa return type (tanpa void) yang dijalankan saat object dibuat.", sourcePage: "Hal. 12" },
    { term: "Constructor Overloading", definition: "Memiliki lebih dari satu constructor dalam satu class dengan perbedaan jumlah atau tipe parameter.", sourcePage: "Hal. 14" },
  ],
  codeExamples: [
    {
      id: "ch02-ex-1",
      title: "Class Mahasiswa, Constructor, dan Keyword this",
      description: "Implementasi lengkap class Mahasiswa dengan constructor berparameter, this, dan method perilaku.",
      sourceType: "source-based",
      sourcePage: "Hal. 15–16",
      code: `class Mahasiswa {
    String nama;
    String nim;
    String prodi;
    int semester;

    Mahasiswa(String nama, String nim, String prodi, int semester) {
        this.nama = nama;
        this.nim = nim;
        this.prodi = prodi;
        this.semester = semester;
    }

    void tampilkanData() {
        System.out.println("Nama     : " + nama);
        System.out.println("NIM      : " + nim);
        System.out.println("Prodi    : " + prodi);
        System.out.println("Semester : " + semester);
    }

    void sapa() {
        System.out.println("Halo, saya " + nama + " dari Prodi " + prodi + ".");
    }
}

public class DemoMahasiswaITERA {
    public static void main(String[] args) {
        Mahasiswa m1 = new Mahasiswa("Andi Saputra", "123140001", "Informatika", 2);
        Mahasiswa m2 = new Mahasiswa("Dewi Lestari", "123140002", "Informatika", 2);

        m1.tampilkanData();
        m1.sapa();
        System.out.println();
        m2.tampilkanData();
        m2.sapa();
    }
}`,
      expectedOutput: `Nama     : Andi Saputra
NIM      : 123140001
Prodi    : Informatika
Semester : 2
Halo, saya Andi Saputra dari Prodi Informatika.

Nama     : Dewi Lestari
NIM      : 123140002
Prodi    : Informatika
Semester : 2
Halo, saya Dewi Lestari dari Prodi Informatika.`,
      walkthrough: [
        "Constructor Mahasiswa(...) langsung mengisi keempat field saat keyword new dipanggil.",
        "this.nama = nama memastikan parameter nama dimasukkan ke field milik object aktif, bukan menimpa variabel lokal.",
        "m1 dan m2 adalah dua object terpisah dari class yang sama sehingga menyimpan data masing-masing.",
      ],
    },
    {
      id: "ch02-ex-2",
      title: "Constructor Overloading pada MataKuliah",
      description: "Satu class memiliki dua constructor: tanpa parameter (nilai bawaan) dan dengan parameter.",
      sourceType: "source-based",
      sourcePage: "Hal. 14–15",
      code: `class MataKuliah {
    String namaMk;
    int sks;

    MataKuliah() {
        namaMk = "Pemrograman Berorientasi Objek";
        sks = 3;
    }

    MataKuliah(String namaMk, int sks) {
        this.namaMk = namaMk;
        this.sks = sks;
    }

    void tampilkanData() {
        System.out.println("Mata Kuliah : " + namaMk);
        System.out.println("SKS         : " + sks);
    }
}

public class DemoOverloadingConstructor {
    public static void main(String[] args) {
        MataKuliah mk1 = new MataKuliah();
        MataKuliah mk2 = new MataKuliah("Struktur Data", 3);

        mk1.tampilkanData();
        System.out.println();
        mk2.tampilkanData();
    }
}`,
      expectedOutput: `Mata Kuliah : Pemrograman Berorientasi Objek
SKS         : 3

Mata Kuliah : Struktur Data
SKS         : 3`,
      walkthrough: [
        "new MataKuliah() memilih constructor tanpa parameter sehingga namaMk bernilai bawaan PBO.",
        "new MataKuliah(\"Struktur Data\", 3) memilih constructor kedua yang menerima String dan int.",
      ],
    },
  ],
  diagram: {
    title: "Hubungan Class (Cetak Biru) dan Object (Instansiasi)",
    caption: "Satu rancangan class Mahasiswa dapat diinstansiasi menjadi banyak object dengan nilai atribut berbeda (Modul 2 Hal. 4–5).",
    type: "oop-class-object",
  },
  commonMistakes: [
    {
      title: "Menambahkan return type void pada Constructor",
      description: "Jika ditulis void Mahasiswa(...), Java menganggapnya sebagai method biasa, bukan constructor! Akibatnya tidak dipanggil saat new Mahasiswa(...).",
      wrongCode: `class Mahasiswa {
    String nama;
    void Mahasiswa(String nama) { // BUKAN constructor!
        this.nama = nama;
    }
}`,
      fixedCode: `class Mahasiswa {
    String nama;
    Mahasiswa(String nama) { // Tanpa return type
        this.nama = nama;
    }
}`,
      sourceType: "supplementary",
    },
    {
      title: "Lupa menggunakan keyword this saat nama parameter sama dengan field",
      description: "Menulis nama = nama; hanya mengisi ulang parameter itu sendiri, sehingga field object tetap bernilai default (null).",
      wrongCode: `void isiData(String nama) {
    nama = nama; // Field tidak berubah!
}`,
      fixedCode: `void isiData(String nama) {
    this.nama = nama;
}`,
      sourceType: "source-based",
    },
  ],
  checkpoints: [
    {
      id: "ch02-cp-1",
      kind: "match-concept",
      title: "Checkpoint 2.1 — Cocokkan Karakteristik OOP",
      prompt: "Cocokkan istilah karakteristik OOP dari Modul 2 dengan definisi yang tepat.",
      pairs: [
        { id: "p1", left: "Abstraksi", right: "Mengambil ciri penting objek dan mengabaikan detail tidak relevan" },
        { id: "p2", left: "Enkapsulasi", right: "Membungkus data dan method dalam satu class serta membatasi akses" },
        { id: "p3", left: "Constructor", right: "Method khusus tanpa return type untuk inisialisasi awal object" },
        { id: "p4", left: "Keyword this", right: "Merujuk pada object yang sedang aktif saat ini" },
      ],
      explanation: "Keempat konsep ini merupakan pondasi dari Modul 2 (Hal. 2–12) sebelum masuk ke enkapsulasi dan inheritance.",
      sourceType: "original",
    },
    {
      id: "ch02-cp-2",
      kind: "complete-code",
      title: "Checkpoint 2.2 — Lengkapi Constructor & Keyword this",
      prompt: "Lengkapi bagian rumpang pada constructor class Laboratorium berikut.",
      codeTemplate: `class Laboratorium {
    String namaLab;
    int kapasitas;

    [1]__________(String namaLab, int kapasitas) {
        [2]__________.namaLab = namaLab;
        this.kapasitas = kapasitas;
    }
}`,
      blanks: [
        { id: "b1", label: "[1] Nama constructor", acceptedAnswers: ["Laboratorium"] },
        { id: "b2", label: "[2] Keyword object aktif", acceptedAnswers: ["this"] },
      ],
      explanation: "Nama constructor harus persis sama dengan nama class (Laboratorium), dan this digunakan untuk merujuk field milik object aktif.",
      sourceType: "original",
    },
    {
      id: "ch02-cp-3",
      kind: "predict-output",
      title: "Checkpoint 2.3 — Tebak Output Field Tanpa Keyword this",
      prompt: "Perhatikan kesalahan umum berikut. Apa yang akan tercetak ketika kode dijalankan?",
      code: `class Buku {
    String judul;
    Buku(String judul) {
        judul = judul;
    }
}
public class Uji {
    public static void main(String[] args) {
        Buku b = new Buku("Java Dasar");
        System.out.println(b.judul);
    }
}`,
      options: ["Java Dasar", "null", "Error kompilasi", "judul"],
      expectedOutput: "null",
      explanation: "Karena lupa menulis this.judul = judul, assignment hanya menimpa parameter lokal judul. Field b.judul tetap bernilai default String yaitu null.",
      sourceType: "original",
    },
  ],
  summary: [
    "OOP memodelkan sistem sebagai kumpulan object yang memiliki data (atribut/field) dan perilaku (method).",
    "Enam karakteristik OOP yang dikenalkan pada Modul 2 adalah abstraksi, enkapsulasi, pewarisan, polymorphism, reusability, dan komunikasi antarobjek.",
    "Class adalah rancangan umum, sedangkan object adalah instansiasi nyata menggunakan keyword new.",
    "Constructor memiliki nama sama dengan class dan tidak memiliki return type (bahkan void); constructor dapat di-overload dengan parameter berbeda.",
    "Keyword this digunakan untuk menunjuk object aktif dan membedakan field dengan parameter bernama sama.",
  ],
  discussionQuestions: [
    "Apa yang dimaksud dengan pemrograman berorientasi objek?",
    "Apa perbedaan antara class dan object?",
    "Apa fungsi atribut dan method dalam sebuah class?",
    "Mengapa constructor memudahkan pembuatan object?",
    "Apa kegunaan keyword this dalam Java?",
    "Apa perbedaan antara field dan variabel lokal?",
    "Mengapa modifier private sering digunakan untuk atribut?",
    "Mengapa pendekatan OOP dianggap lebih terstruktur dibanding pendekatan prosedural?",
  ],
  labExperiments: [
    { title: "Percobaan 1 — Class Mahasiswa Dasar", instructions: ["Buat class Mahasiswa dengan atribut nama, nim, dan prodi lalu buat 1 object dan tampilkan datanya."] },
    { title: "Percobaan 2 — Menambah Method tampilkanData()", instructions: ["Modifikasi class Mahasiswa dengan menambahkan method tampilkanData()."] },
    { title: "Percobaan 3 — Class Dosen", instructions: ["Buat class Dosen (nama, nidn, prodi), method tampilkanData(), dan instansiasi 2 object dosen."] },
    { title: "Percobaan 4 — Constructor MataKuliah", instructions: ["Buat class MataKuliah (namaMk, sks) dengan constructor dan tampilkanData(), lalu buat 2 object berbeda."] },
    { title: "Percobaan 5 — Program Data Mahasiswa ITERA", instructions: ["Buat minimal 3 object Mahasiswa menggunakan constructor dan tampilkan seluruh datanya."] },
  ],
  sourceReferences: [
    "Modul 2 - Konsep Dasar Pemrograman Berorientasi Objek.pdf (Halaman 1–21)",
  ],
};
