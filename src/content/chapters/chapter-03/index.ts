import type { ChapterData } from "@/types/curriculum";

export const chapter03: ChapterData = {
  id: "chapter-03",
  number: 3,
  slug: "enkapsulasi-dan-access-modifier",
  title: "Enkapsulasi dan Access Modifier",
  subtitle: "Melindungi integritas data objek menggunakan modifier private, getter, setter, serta validasi data.",
  estimatedMinutes: 20,
  sourceFile: "Modul 3 - Enkapsulasi dan Access Modifier.pdf",
  sourcePagesCount: 9,
  introduction:
    "Pada contoh-contoh awal di BAB 2, atribut di dalam class masih dapat diubah langsung dari luar class (misalnya mhs1.nama = ...). Ketika program berkembang, akses bebas semacam ini berbahaya karena nilai data dapat diubah menjadi tidak valid tanpa kontrol. BAB 3 membahas enkapsulasi: cara membungkus data dan mengatur aksesnya melalui access modifier, getter, dan setter.",
  learningObjectives: [
    "Menjelaskan pengertian enkapsulasi dalam OOP.",
    "Menjelaskan fungsi access modifier dalam Java.",
    "Membedakan hak akses public, private, protected, dan default.",
    "Menggunakan method getter dan setter untuk membaca dan mengubah atribut private.",
    "Menerapkan validasi data sederhana di dalam method setter.",
    "Mengenali kesalahan umum saat menerapkan enkapsulasi.",
  ],
  conceptOverview:
    "Enkapsulasi menggabungkan data (atribut) dan perilaku (method) dalam satu class sambil menyembunyikan akses langsung terhadap atribut menggunakan private. Interaksi dari luar class diarahkan melalui method public getter (mengambil nilai) dan setter (mengubah nilai sekaligus memvalidasinya).",
  sections: [
    {
      id: "pengertian-dan-manfaat-enkapsulasi",
      title: "1. Pengertian dan Manfaat Enkapsulasi",
      sourceType: "source-based",
      sourcePage: "Hal. 1–2",
      paragraphs: [
        "Enkapsulasi adalah konsep OOP untuk membungkus data (atribut) dan method dalam satu class serta mengatur hak akses terhadap data tersebut agar tidak dapat diubah sembarangan dari luar class.",
        "Modul 3 mencatat tiga manfaat utama enkapsulasi: (1) melindungi data dari perubahan tidak sah, (2) membuat struktur program lebih rapi karena akses terpusat melalui method, dan (3) memudahkan pemeliharaan serta pengembangan karena aturan perubahan data dikontrol dari satu tempat.",
      ],
    },
    {
      id: "access-modifier-table",
      title: "2. Access Modifier dalam Java",
      sourceType: "source-based",
      sourcePage: "Hal. 2",
      paragraphs: [
        "Access modifier adalah kata kunci untuk mengatur hak akses terhadap class, atribut, dan method:",
      ],
      table: {
        headers: ["Modifier", "Hak Akses"],
        rows: [
          ["public", "Dapat diakses dari mana saja (class lain maupun package berbeda)"],
          ["private", "Hanya dapat diakses di dalam class yang sama"],
          ["protected", "Dapat diakses dalam package yang sama atau oleh subclass (turunan)"],
          ["default (tanpa modifier)", "Hanya dapat diakses dalam package yang sama"],
        ],
      },
    },
    {
      id: "getter-setter-validasi",
      title: "3. Modifier private, Getter, Setter, dan Validasi",
      sourceType: "source-based",
      sourcePage: "Hal. 3–7",
      paragraphs: [
        "Dengan menjadikan atribut bertipe private (misalnya private String nama;), kode di luar class tidak bisa lagi menulis m1.nama secara langsung. Sebagai gantinya disediakan method public:",
        "Salah satu keunggulan utama setter adalah kemampuan menyisipkan validasi. Contoh pada Modul 3: setSemester(int semester) memeriksa if (semester > 0) sebelum memperbarui this.semester; jika tidak memenuhi syarat, nilai ditolak dan pesan kesalahan ditampilkan.",
      ],
      bulletPoints: [
        "Getter (accessor): mengambil nilai atribut, memiliki tipe kembalian sesuai tipe atribut dan tanpa parameter (contoh: public String getNama() { return nama; }).",
        "Setter (mutator): mengubah nilai atribut, umumnya bertipe void dengan parameter nilai baru (contoh: public void setNama(String nama) { this.nama = nama; }).",
      ],
    },
    {
      id: "kaitan-uas-enkapsulasi",
      title: "4. Catatan Tambahan: Penerapan Enkapsulasi pada Kasus Referensi UAS",
      sourceType: "supplementary",
      paragraphs: [
        "Pada pola soal evaluasi UAS PBO (seperti kasus kelas Dosen dengan skor EDOM dan kelas Buku perpustakaan dengan stokTersedia), enkapsulasi diuji bukan sekadar mengetik getter/setter secara mekanis, tetapi juga menjaga invariant bisnis—misalnya menolak skor di luar rentang 0.0–4.0 atau mencegah stokTersedia menjadi negatif saat peminjaman.",
      ],
    },
  ],
  terminology: [
    { term: "Enkapsulasi", definition: "Pembungkusan data dan method dalam satu class disertai pembatasan akses langsung terhadap atribut.", sourcePage: "Hal. 1" },
    { term: "private", definition: "Access modifier yang membatasi akses atribut atau method hanya di dalam class yang sama.", sourcePage: "Hal. 2–3" },
    { term: "public", definition: "Access modifier yang mengizinkan akses dari mana saja.", sourcePage: "Hal. 2" },
    { term: "protected", definition: "Access modifier yang mengizinkan akses dari package yang sama atau subclass.", sourcePage: "Hal. 2" },
    { term: "Getter", definition: "Method public untuk mengambil (membaca) nilai atribut yang bersifat private.", sourcePage: "Hal. 3" },
    { term: "Setter", definition: "Method public untuk mengubah nilai atribut private yang dapat dilengkapi logika validasi.", sourcePage: "Hal. 3, 5" },
  ],
  codeExamples: [
    {
      id: "ch03-ex-1",
      title: "Enkapsulasi Lengkap dengan Getter & Setter",
      description: "Class Mahasiswa melindungi nama dan nim dengan private serta menyediakan akses melalui getter dan setter.",
      sourceType: "source-based",
      sourcePage: "Hal. 4",
      code: `class Mahasiswa {
    private String nama;
    private String nim;

    public void setNama(String nama) {
        this.nama = nama;
    }

    public void setNim(String nim) {
        this.nim = nim;
    }

    public String getNama() {
        return nama;
    }

    public String getNim() {
        return nim;
    }

    public void tampilkanData() {
        System.out.println("Nama : " + nama);
        System.out.println("NIM  : " + nim);
    }
}

public class DemoMahasiswa {
    public static void main(String[] args) {
        Mahasiswa m1 = new Mahasiswa();
        m1.setNama("Andi Saputra");
        m1.setNim("123140001");
        m1.tampilkanData();
    }
}`,
      expectedOutput: `Nama : Andi Saputra
NIM  : 123140001`,
      walkthrough: [
        "Atribut nama dan nim diberi private sehingga m1.nama = \"...\" dari luar class akan ditolak compiler.",
        "DemoMahasiswa mengubah data secara aman melalui m1.setNama(...) dan m1.setNim(...).",
        "getNama() dan getNim() mengembalikan String agar bagian program lain tetap dapat membaca nilai atribut.",
      ],
    },
    {
      id: "ch03-ex-2",
      title: "Validasi Data di dalam Method Setter",
      description: "Mencegah nilai semester tidak valid (0 atau negatif) masuk ke dalam object Mahasiswa.",
      sourceType: "source-based",
      sourcePage: "Hal. 5–7",
      code: `class Mahasiswa {
    private String nama;
    private int semester;

    public void setNama(String nama) {
        this.nama = nama;
    }

    public void setSemester(int semester) {
        if (semester > 0) {
            this.semester = semester;
        } else {
            System.out.println("Semester tidak valid");
        }
    }

    public int getSemester() {
        return semester;
    }
}

public class DemoValidasi {
    public static void main(String[] args) {
        Mahasiswa m1 = new Mahasiswa();
        m1.setSemester(2);
        m1.setSemester(-1);
        System.out.println("Semester tersimpan: " + m1.getSemester());
    }
}`,
      expectedOutput: `Semester tidak valid
Semester tersimpan: 2`,
      walkthrough: [
        "m1.setSemester(2) lolos kondisi semester > 0 sehingga this.semester menjadi 2.",
        "m1.setSemester(-1) gagal memenuhi syarat > 0, sehingga masuk ke cabang else dan tidak menimpa nilai 2 yang sudah tersimpan.",
      ],
    },
  ],
  diagram: {
    title: "Mekanisme Perlindungan Data Enkapsulasi",
    caption: "Akses luar wajib melewati gerbang getter dan setter dengan validasi, bukan langsung ke atribut private (Modul 3 Hal. 1–5).",
    type: "encapsulation",
  },
  commonMistakes: [
    {
      title: "Membuat semua atribut tetap public",
      description: "Atribut public membuat siapa saja dapat mengubah nilainya menjadi data rusak (misalnya stok -5 atau semester 0).",
      wrongCode: `public class Mahasiswa {
    public int semester;
}`,
      fixedCode: `public class Mahasiswa {
    private int semester;
    public void setSemester(int semester) {
        if (semester > 0) this.semester = semester;
    }
}`,
      sourceType: "source-based",
    },
    {
      title: "Setter lupa mengubah atribut atau salah return type",
      description: "Modul 3 (Hal. 7) menekankan kesalahan umum: lupa memakai this sehingga atribut tidak berubah, atau salah menulis tipe kembalian getter/setter.",
      wrongCode: `public void setSemester(int semester) {
    semester = semester; // Tidak mengubah field!
}`,
      fixedCode: `public void setSemester(int semester) {
    this.semester = semester;
}`,
      sourceType: "source-based",
    },
  ],
  checkpoints: [
    {
      id: "ch03-cp-1",
      kind: "complete-code",
      title: "Checkpoint 3.1 — Pola UAS: Enkapsulasi Class Dosen",
      prompt: "Terapkan prinsip enkapsulasi pada deklarasi atribut, getter, dan setter class Dosen berikut (diadaptasi dari pola evaluasi UAS).",
      codeTemplate: `public class Dosen {
    [1]__________ String nama;
    [2]__________ double skorEdom;

    public Dosen(String nama) {
        this.nama = nama;
        this.skorEdom = 0.0;
    }

    public [3]__________ getSkorEdom() {
        return skorEdom;
    }

    public [4]__________ setSkorEdom(double skorEdomBaru) {
        if (skorEdomBaru >= 0.0 && skorEdomBaru <= 4.0) {
            [5]__________.skorEdom = skorEdomBaru;
        }
    }
}`,
      blanks: [
        { id: "b1", label: "[1] Modifier nama", acceptedAnswers: ["private"] },
        { id: "b2", label: "[2] Modifier skorEdom", acceptedAnswers: ["private"] },
        { id: "b3", label: "[3] Return type getter", acceptedAnswers: ["double"] },
        { id: "b4", label: "[4] Return type setter", acceptedAnswers: ["void"] },
        { id: "b5", label: "[5] Keyword object aktif", acceptedAnswers: ["this"] },
      ],
      explanation: "Atribut harus private agar terlindungi. Getter mengembalikan double sesuai tipe skorEdom, setter bertipe void, dan this.skorEdom merujuk field milik object.",
      sourceType: "uas-inspired",
    },
    {
      id: "ch03-cp-2",
      kind: "predict-output",
      title: "Checkpoint 3.2 — Prediksi Output Validasi Setter",
      prompt: "Apa output yang tercetak jika kode berikut dijalankan?",
      code: `class Akun {
    private int saldo = 50000;
    public void tarik(int jumlah) {
        if (jumlah > 0 && jumlah <= saldo) {
            saldo -= jumlah;
            System.out.println("Berhasil");
        } else {
            System.out.println("Ditolak");
        }
    }
    public int getSaldo() { return saldo; }
}
public class MainAkun {
    public static void main(String[] args) {
        Akun a = new Akun();
        a.tarik(75000);
        a.tarik(20000);
        System.out.println(a.getSaldo());
    }
}`,
      options: ["Ditolak\nBerhasil\n30000", "Berhasil\nDitolak\n30000", "Ditolak\nDitolak\n50000", "Error karena saldo private"],
      expectedOutput: "Ditolak\nBerhasil\n30000",
      explanation: "Penarikan pertama 75000 > saldo (50000) sehingga mencetak Ditolak dan saldo tetap 50000. Penarikan kedua 20000 valid, mencetak Berhasil, dan sisa saldo menjadi 30000.",
      sourceType: "original",
    },
    {
      id: "ch03-cp-3",
      kind: "find-the-bug",
      title: "Checkpoint 3.3 — Mengakses Atribut private dari Luar Class",
      prompt: "Mengapa program berikut gagal dikompilasi?",
      buggyCode: `class Mahasiswa {
    private String nim;
    public void setNim(String nim) { this.nim = nim; }
}
public class Uji {
    public static void main(String[] args) {
        Mahasiswa m = new Mahasiswa();
        m.setNim("123140001");
        System.out.println(m.nim);
    }
}`,
      hint: "Periksa bagaimana class Uji mencoba membaca nilai nim.",
      options: [
        "setNim tidak boleh menerima String.",
        "m.nim diakses langsung dari luar class padahal nim bermodifier private.",
        "Keyword this tidak boleh dipakai di setter.",
        "Class Mahasiswa harus diberi constructor.",
      ],
      correctOptionIndex: 1,
      fixedCode: `class Mahasiswa {
    private String nim;
    public void setNim(String nim) { this.nim = nim; }
    public String getNim() { return nim; }
}
public class Uji {
    public static void main(String[] args) {
        Mahasiswa m = new Mahasiswa();
        m.setNim("123140001");
        System.out.println(m.getNim());
    }
}`,
      explanation: "Atribut private hanya boleh diakses dari dalam class Mahasiswa. Class Uji wajib memanggil method public getNim() untuk membacanya.",
      sourceType: "original",
    },
  ],
  summary: [
    "Enkapsulasi membungkus atribut dan method dalam satu class serta mengontrol akses data.",
    "Empat access modifier Java: public, private, protected, dan default.",
    "Atribut sebaiknya bersifat private dan diakses melalui getter (membaca) dan setter (mengubah).",
    "Validasi di dalam setter mencegah nilai tidak valid tersimpan ke dalam object.",
  ],
  discussionQuestions: [
    "Apa itu enkapsulasi?",
    "Mengapa atribut sebaiknya dibuat private?",
    "Apa fungsi getter dan setter?",
    "Apa keuntungan enkapsulasi dalam program?",
    "Bagaimana setter bisa digunakan untuk validasi?",
  ],
  labExperiments: [
    { title: "Percobaan 1 — Getter & Setter Mahasiswa", instructions: ["Buat class Mahasiswa dengan atribut private nama, nim, prodi beserta getter dan setter."] },
    { title: "Percobaan 2 — Tampilkan Data", instructions: ["Buat program untuk menampilkan data mahasiswa melalui method."] },
    { title: "Percobaan 3 — Validasi Semester", instructions: ["Tambahkan atribut semester dengan validasi agar tidak boleh kurang dari 1."] },
    { title: "Percobaan 4 — Class MataKuliah", instructions: ["Buat class MataKuliah dengan atribut private dan getter/setter."] },
    { title: "Percobaan 5 — Multi Object ITERA", instructions: ["Buat program lengkap data mahasiswa ITERA dengan minimal 3 object."] },
  ],
  sourceReferences: [
    "Modul 3 - Enkapsulasi dan Access Modifier.pdf (Halaman 1–9)",
    "UAS PBO 25-26 (1).pdf — Pola Soal 1 & 2 (Referensi karakteristik validasi & enkapsulasi)",
  ],
};
