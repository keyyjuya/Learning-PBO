import type { ChapterData } from "@/types/curriculum";

export const chapter07: ChapterData = {
  id: "chapter-07",
  number: 7,
  slug: "relasi-antarobjek",
  title: "Relasi Antarobjek (Association, Aggregation, dan Composition)",
  subtitle: "Memodelkan hubungan uses-a dan has-a antar class dalam sistem nyata beserta notasi UML-nya.",
  estimatedMinutes: 25,
  sourceFile: "Modul 7 - Relasi Antarobjek (Association, Aggregation, dan Composition).pdf",
  sourcePagesCount: 16,
  introduction:
    "Dalam aplikasi nyata, object tidak bekerja sendirian. Di sistem akademik ITERA, Mahasiswa mengambil MataKuliah, KelasPraktikum menampung daftar Mahasiswa, dan Gedung memiliki RuangKelas. Tidak semua hubungan antar class cocok dimodelkan dengan inheritance (is-a). BAB 7 membahas tiga bentuk relasi antar object: Association, Aggregation, dan Composition.",
  learningObjectives: [
    "Menjelaskan pengertian relasi antar object serta perbedaan uses-a dan has-a.",
    "Membedakan association, aggregation, dan composition dari sisi ketergantungan dan siklus hidup object.",
    "Mengenali simbol UML untuk ketiga relasi (garis biasa, diamond kosong, diamond hitam).",
    "Mengimplementasikan association, aggregation, dan composition dalam Java.",
    "Menentukan jenis relasi yang tepat pada studi kasus sistem nyata.",
  ],
  conceptOverview:
    "Jika inheritance menggambarkan hubungan 'adalah' (is-a), relasi antarobjek menggambarkan hubungan 'menggunakan' (uses-a) dan 'memiliki' (has-a). Tingkat kekuatannya berjenjang dari paling longgar (Association), kepemilikan lemah di mana bagian dibuat di luar (Aggregation), hingga kepemilikan kuat di mana bagian dibuat dan dikelola langsung di dalam pemilik (Composition).",
  sections: [
    {
      id: "association",
      title: "1. Association (uses-a)",
      sourceType: "source-based",
      sourcePage: "Hal. 2–3, 8",
      paragraphs: [
        "Association adalah relasi umum di mana satu object mengenal atau menggunakan object lain (misalnya lewat parameter method), tetapi tidak memilikinya secara kuat. Kedua object tetap dapat berdiri sendiri.",
        "Contoh modul: Mahasiswa mengambil MataKuliah melalui method mhs.ambilMataKuliah(mk). Jika Mahasiswa tidak mengambil mata kuliah tertentu, object MataKuliah tetap ada.",
      ],
    },
    {
      id: "aggregation",
      title: "2. Aggregation (has-a lemah)",
      sourceType: "source-based",
      sourcePage: "Hal. 3–5, 9–10",
      paragraphs: [
        "Aggregation menunjukkan hubungan memiliki secara lemah: satu object utama menampung object-object bagian, namun object bagian dibuat terlebih dahulu di luar class pemilik sehingga tetap bisa berdiri sendiri jika object pemilik dihapus.",
        "Contoh modul: KelasPraktikum menerima array Mahasiswa[] daftarMahasiswa dari luar melalui constructor. Dalam UML, aggregation digambarkan dengan simbol diamond kosong pada sisi pemilik.",
      ],
    },
    {
      id: "composition",
      title: "3. Composition (has-a kuat)",
      sourceType: "source-based",
      sourcePage: "Hal. 5–7, 10–11",
      paragraphs: [
        "Composition adalah relasi kepemilikan yang sangat kuat. Object bagian dibuat langsung di dalam object utama (umumnya di dalam constructor) dan keberadaannya sangat bergantung pada object utama.",
        "Contoh modul: Gedung membuat RuangKelas di dalam constructor Gedung(...), atau KelasPraktikum membuat new JadwalPraktikum(...) di dalam constructor-nya. Dalam UML, composition digambarkan dengan simbol diamond hitam pada sisi pemilik.",
      ],
    },
    {
      id: "tabel-perbandingan-relasi",
      title: "4. Tabel Perbandingan Association, Aggregation, dan Composition",
      sourceType: "source-based",
      sourcePage: "Hal. 7",
      paragraphs: [
        "Ringkasan perbedaan ketiga relasi sesuai Modul 7 Halaman 7:",
      ],
      table: {
        headers: ["Aspek", "Association", "Aggregation", "Composition"],
        rows: [
          ["Makna hubungan", "Menggunakan / berhubungan", "Memiliki secara lemah", "Memiliki secara kuat"],
          ["Ketergantungan object", "Rendah", "Sedang", "Tinggi"],
          ["Object bagian bisa berdiri sendiri", "Ya", "Ya", "Tidak / sangat bergantung"],
          ["Contoh Modul", "Mahasiswa mengambil MataKuliah", "KelasPraktikum memiliki Mahasiswa", "Gedung memiliki RuangKelas"],
          ["Simbol UML", "Garis biasa", "Diamond kosong", "Diamond hitam"],
          ["Istilah umum", "uses-a", "has-a lemah", "has-a kuat"],
        ],
      },
    },
  ],
  terminology: [
    { term: "Association", definition: "Relasi umum (uses-a) di mana object saling berinteraksi namun tetap berdiri sendiri.", sourcePage: "Hal. 2, 7" },
    { term: "Aggregation", definition: "Relasi kepemilikan lemah (has-a lemah, diamond kosong); object bagian dibuat di luar class pemilik.", sourcePage: "Hal. 3–4, 7" },
    { term: "Composition", definition: "Relasi kepemilikan kuat (has-a kuat, diamond hitam); object bagian dibuat di dalam class pemilik dan bergantung padanya.", sourcePage: "Hal. 5–7" },
    { term: "uses-a vs has-a", definition: "uses-a berarti satu object memakai layanan/data object lain; has-a berarti satu object memiliki object lain sebagai atribut.", sourcePage: "Hal. 2, 7" },
  ],
  codeExamples: [
    {
      id: "ch07-ex-1",
      title: "Studi Kasus Lengkap: SistemKelasITERA",
      description: "Satu program yang menggabungkan Association (Mahasiswa-MataKuliah), Aggregation (KelasPraktikum-Mahasiswa[]), dan Composition (KelasPraktikum-JadwalPraktikum).",
      sourceType: "source-based",
      sourcePage: "Hal. 11–13",
      code: `class Mahasiswa {
    String nama;
    String nim;

    Mahasiswa(String nama, String nim) {
        this.nama = nama;
        this.nim = nim;
    }

    void ambilMataKuliah(MataKuliah mk) {
        System.out.println(nama + " mengambil mata kuliah " + mk.nama);
    }

    void tampilkanData() {
        System.out.println(nim + " - " + nama);
    }
}

class MataKuliah {
    String kode;
    String nama;

    MataKuliah(String kode, String nama) {
        this.kode = kode;
        this.nama = nama;
    }

    void tampilkanMataKuliah() {
        System.out.println("Mata Kuliah: " + kode + " - " + nama);
    }
}

class JadwalPraktikum {
    String hari;
    String jam;

    JadwalPraktikum(String hari, String jam) {
        this.hari = hari;
        this.jam = jam;
    }

    void tampilkanJadwal() {
        System.out.println("Hari Praktikum : " + hari);
        System.out.println("Jam Praktikum  : " + jam);
    }
}

class KelasPraktikum {
    String namaKelas;
    MataKuliah mataKuliah;
    Mahasiswa[] daftarMahasiswa;
    JadwalPraktikum jadwal;

    KelasPraktikum(String namaKelas, MataKuliah mataKuliah, Mahasiswa[] daftarMahasiswa) {
        this.namaKelas = namaKelas;
        this.mataKuliah = mataKuliah;
        this.daftarMahasiswa = daftarMahasiswa;
        // Composition: dibuat di dalam class KelasPraktikum
        this.jadwal = new JadwalPraktikum("Rabu", "13.00 - 15.00");
    }

    void tampilkanInfoKelas() {
        System.out.println("Nama Kelas: " + namaKelas);
        mataKuliah.tampilkanMataKuliah();
        jadwal.tampilkanJadwal();
        System.out.println("Daftar Mahasiswa:");
        for (Mahasiswa m : daftarMahasiswa) {
            m.tampilkanData();
        }
    }
}

public class SistemKelasITERA {
    public static void main(String[] args) {
        MataKuliah mk = new MataKuliah("IF221", "Pemrograman Berorientasi Objek");
        Mahasiswa m1 = new Mahasiswa("Andi", "123140001");
        Mahasiswa m2 = new Mahasiswa("Budi", "123140002");

        m1.ambilMataKuliah(mk);
        System.out.println();

        Mahasiswa[] daftar = { m1, m2 };
        KelasPraktikum kelas = new KelasPraktikum("PBO IF-01", mk, daftar);
        kelas.tampilkanInfoKelas();
    }
}`,
      expectedOutput: `Andi mengambil mata kuliah Pemrograman Berorientasi Objek

Nama Kelas: PBO IF-01
Mata Kuliah: IF221 - Pemrograman Berorientasi Objek
Hari Praktikum : Rabu
Jam Praktikum  : 13.00 - 15.00
Daftar Mahasiswa:
123140001 - Andi
123140002 - Budi`,
      walkthrough: [
        "m1.ambilMataKuliah(mk) menunjukkan Association: Mahasiswa memakai MataKuliah lewat parameter method.",
        "Mahasiswa[] daftar dibuat di main (di luar KelasPraktikum) lalu dikirim ke constructor -> Aggregation.",
        "this.jadwal = new JadwalPraktikum(...) dibuat langsung di dalam constructor KelasPraktikum -> Composition.",
      ],
    },
  ],
  diagram: {
    title: "Perbandingan Visual Association, Aggregation, dan Composition",
    caption: "Ilustrasi garis biasa (Association), diamond kosong (Aggregation), dan diamond hitam (Composition) dari Modul 7 Hal. 3, 5, 7.",
    type: "object-relations",
  },
  commonMistakes: [
    {
      title: "Menganggap semua hubungan class harus menggunakan Inheritance",
      description: "KelasPraktikum bukan turunan dari Mahasiswa; ia memiliki daftar Mahasiswa (has-a), sehingga harus memakai relasi objek, bukan extends.",
      sourceType: "source-based",
    },
    {
      title: "Tertukar cara instansiasi Aggregation vs Composition",
      description: "Pada Aggregation, object bagian di-new di luar lalu disuntikkan via parameter constructor/setter. Pada Composition, object bagian di-new di dalam class pemilik.",
      sourceType: "source-based",
    },
  ],
  checkpoints: [
    {
      id: "ch07-cp-1",
      kind: "match-concept",
      title: "Checkpoint 7.1 — Identifikasi Simbol UML & Sifat Relasi",
      prompt: "Pasangkan jenis relasi antarobjek dengan simbol UML dan karakteristiknya.",
      pairs: [
        { id: "r1", left: "Association", right: "Garis biasa (uses-a), kedua object berdiri sendiri" },
        { id: "r2", left: "Aggregation", right: "Diamond kosong (has-a lemah), bagian dibuat di luar pemilik" },
        { id: "r3", left: "Composition", right: "Diamond hitam (has-a kuat), bagian dibuat di dalam pemilik" },
        { id: "r4", left: "Inheritance", right: "Hubungan is-a menggunakan keyword extends (bukan has-a)" },
      ],
      explanation: "Perbedaan kunci antara aggregation dan composition di kode Java terlihat dari apakah object bagian dibuat di luar atau langsung di dalam class pemilik.",
      sourceType: "original",
    },
    {
      id: "ch07-cp-2",
      kind: "quick-quiz",
      title: "Checkpoint 7.2 — Analisis Kode Relasi Objek",
      question: "Pada class Gedung terdapat kode: `this.ruang1 = new RuangKelas(\"101\");` di dalam constructor Gedung. Jenis relasi apa yang ditunjukkan?",
      options: [
        "Inheritance",
        "Association",
        "Aggregation",
        "Composition",
      ],
      correctIndex: 3,
      explanation: "Karena RuangKelas dibuat (instansiasi) langsung di dalam constructor Gedung, keberadaannya bergantung pada Gedung. Ini adalah Composition.",
      sourceType: "original",
    },
  ],
  summary: [
    "Relasi antarobjek menggambarkan kerja sama antar class melalui hubungan uses-a dan has-a.",
    "Association (garis biasa): hubungan umum uses-a di mana kedua object berdiri sendiri.",
    "Aggregation (diamond kosong): hubungan has-a lemah; object bagian dibuat di luar lalu dimasukkan ke object pemilik.",
    "Composition (diamond hitam): hubungan has-a kuat; object bagian dibuat di dalam object pemilik dan siklus hidupnya bergantung penuh.",
  ],
  discussionQuestions: [
    "Apa perbedaan association, aggregation, dan composition?",
    "Mengapa tidak semua hubungan antar class harus menggunakan inheritance?",
    "Apa arti hubungan has-a dan uses-a dalam OOP?",
    "Mengapa object pada aggregation masih dapat berdiri sendiri?",
    "Mengapa composition disebut sebagai relasi kepemilikan yang kuat?",
  ],
  labExperiments: [
    { title: "Percobaan 1 — Association", instructions: ["Buat relasi Mahasiswa mengambil MataKuliah melalui parameter method ambilMataKuliah()."] },
    { title: "Percobaan 2 — Aggregation", instructions: ["Buat Mahasiswa di luar KelasPraktikum lalu simpan array-nya di KelasPraktikum."] },
    { title: "Percobaan 3 — Composition", instructions: ["Buat object RuangKelas di dalam constructor Gedung."] },
    { title: "Percobaan 4 — Studi Kasus Sistem Kelas Praktikum ITERA", instructions: ["Gabungkan Association, Aggregation, dan Composition dalam satu program."] },
  ],
  sourceReferences: [
    "Modul 7 - Relasi Antarobjek (Association, Aggregation, dan Composition).pdf (Halaman 1–16)",
  ],
};
