import type { ChapterData } from "@/types/curriculum";

export const chapter04: ChapterData = {
  id: "chapter-04",
  number: 4,
  slug: "inheritance-pewarisan",
  title: "Inheritance (Pewarisan)",
  subtitle: "Mewariskan atribut dan method antar class menggunakan extends, super, serta multilevel inheritance.",
  estimatedMinutes: 30,
  sourceFile: "Modul 4 - Inheritance (Pewarisan).pdf",
  sourcePagesCount: 17,
  introduction:
    "Ketika membangun sistem dengan banyak class yang memiliki kemiripan—seperti Kucing dan Anjing yang sama-sama merupakan Hewan—menulis ulang atribut nama, umur, serta method makan() dan tidur() pada setiap class akan menimbulkan duplikasi. BAB 4 membahas Inheritance (pewarisan), pilar utama OOP yang memungkinkan subclass mewarisi anggota dari superclass.",
  learningObjectives: [
    "Menjelaskan konsep inheritance dalam OOP.",
    "Memahami hubungan antara superclass (parent class) dan subclass (child class).",
    "Menggunakan keyword extends untuk membuat class turunan.",
    "Mengakses atribut dan method milik superclass dari subclass.",
    "Menggunakan keyword super untuk memanggil constructor dan method superclass.",
    "Menerapkan inheritance bertingkat (multilevel inheritance).",
    "Membedakan kapan menggunakan inheritance (hubungan is-a) dibanding relasi has-a.",
  ],
  conceptOverview:
    "Inheritance membentuk hierarki dari konsep umum ke konsep spesifik. Superclass menyimpan atribut dan perilaku umum (seperti Hewan dengan makan() dan tidur()), sementara subclass mewarisinya lewat extends lalu menambahkan ciri spesifik (seperti Kucing dengan mengeong() atau GoldenRetriever yang mewarisi Anjing).",
  sections: [
    {
      id: "konsep-superclass-subclass",
      title: "1. Pengertian & Analogi Inheritance (extends)",
      sourceType: "source-based",
      sourcePage: "Hal. 2–8",
      paragraphs: [
        "Inheritance adalah mekanisme di mana sebuah class mewarisi atribut dan method dari class lain. Class yang mewariskan disebut Superclass (class induk), sedangkan class yang menerima warisan disebut Subclass (class turunan).",
        "Dalam Java, pewarisan dinyatakan menggunakan kata kunci extends: class Kucing extends Hewan. Dengan deklarasi ini, object Kucing otomatis memiliki field nama, umur, serta method makan() dan tidur() dari Hewan tanpa perlu menulis ulang.",
      ],
    },
    {
      id: "keyword-super",
      title: "2. Penggunaan Keyword super (Constructor & Method)",
      sourceType: "source-based",
      sourcePage: "Hal. 8–11",
      paragraphs: [
        "Keyword super digunakan di dalam subclass untuk mengakses anggota milik superclass secara eksplisit. Modul 4 menekankan dua penggunaan penting:",
      ],
      bulletPoints: [
        "Memanggil constructor superclass: super(nama, umur); di baris pertama constructor subclass agar inisialisasi atribut induk tidak ditulis ulang.",
        "Memanggil method superclass: super.info(); di dalam method subclass untuk tetap menjalankan perilaku asli induk sebelum atau sesudah perilaku tambahan subclass.",
      ],
    },
    {
      id: "multilevel-dan-is-a",
      title: "3. Multilevel Inheritance & Kapan Memakai Inheritance (is-a)",
      sourceType: "source-based",
      sourcePage: "Hal. 11–14",
      paragraphs: [
        "Pewarisan dapat terjadi bertingkat (multilevel inheritance): Hewan -> Anjing -> GoldenRetriever. Artinya GoldenRetriever mewarisi anggota Anjing sekaligus anggota Hewan secara tidak langsung. Semakin ke bawah hierarki, class menjadi semakin spesifik.",
        "Inheritance hanya tepat digunakan jika hubungan antar class memenuhi prinsip \"adalah\" (is-a), seperti Kucing adalah Hewan dan EBook adalah Buku. Jika hubungannya \"memiliki\" (has-a), misalnya KelasPraktikum memiliki Mahasiswa, gunakan relasi antarobjek (BAB 7), bukan inheritance.",
      ],
      bulletPoints: [
        "Keuntungan inheritance (Hal. 13): mengurangi duplikasi kode, program lebih rapi, memudahkan pengembangan (tambah method di superclass otomatis diwariskan), dan mendukung reusability.",
      ],
    },
    {
      id: "akses-private-vs-protected-suplemen",
      title: "4. Catatan Tambahan: Hak Akses Atribut Superclass di Subclass",
      sourceType: "supplementary",
      paragraphs: [
        "Pada contoh Modul 4 awal, atribut Hewan ditulis default (tanpa modifier) sehingga masih terbaca langsung oleh subclass di package yang sama. Jika superclass mengenkapsulasi atribut dengan private (seperti di Modul 3), maka subclass tidak dapat langsung mengakses nama secara langsung kecuali atribut tersebut diubah menjadi protected atau diakses lewat getter/setter public.",
      ],
    },
  ],
  terminology: [
    { term: "Superclass", definition: "Class induk yang atribut dan method umumnya diwariskan kepada class turunan.", sourcePage: "Hal. 2" },
    { term: "Subclass", definition: "Class turunan yang mewarisi anggota superclass dan dapat menambah ciri khusus.", sourcePage: "Hal. 2" },
    { term: "extends", definition: "Keyword Java untuk menyatakan bahwa suatu class mewarisi class lain.", sourcePage: "Hal. 4" },
    { term: "super", definition: "Keyword untuk memanggil constructor (super(...)) atau method (super.namaMethod()) milik superclass.", sourcePage: "Hal. 8–10" },
    { term: "Multilevel Inheritance", definition: "Pewarisan bertingkat di mana subclass diturunkan lagi menjadi subclass baru.", sourcePage: "Hal. 11" },
    { term: "Hubungan is-a", definition: "Syarat logis penggunaan inheritance di mana subclass memang merupakan jenis dari superclass.", sourcePage: "Hal. 13" },
  ],
  codeExamples: [
    {
      id: "ch04-ex-1",
      title: "Superclass, Subclass, dan super() Constructor",
      description: "Constructor subclass Kucing memanggil constructor Hewan menggunakan super(nama, umur).",
      sourceType: "source-based",
      sourcePage: "Hal. 9–10",
      code: `class Hewan {
    String nama;
    int umur;

    Hewan(String nama, int umur) {
        this.nama = nama;
        this.umur = umur;
    }
}

class Kucing extends Hewan {
    String ras;

    Kucing(String nama, int umur, String ras) {
        super(nama, umur);
        this.ras = ras;
    }

    void tampilData() {
        System.out.println("Nama : " + nama);
        System.out.println("Umur : " + umur + " tahun");
        System.out.println("Ras  : " + ras);
    }
}

public class DemoSuperConstructor {
    public static void main(String[] args) {
        Kucing k1 = new Kucing("Milo", 2, "Persia");
        k1.tampilData();
    }
}`,
      expectedOutput: `Nama : Milo
Umur : 2 tahun
Ras  : Persia`,
      walkthrough: [
        "super(nama, umur) memanggil constructor Hewan(String, int) terlebih dahulu.",
        "Setelah nama dan umur terisi oleh superclass, this.ras = ras mengisi atribut khusus Kucing.",
      ],
    },
    {
      id: "ch04-ex-2",
      title: "super.method() & Multilevel Inheritance",
      description: "Memanggil method superclass dengan super.info() serta contoh multilevel Hewan -> Anjing -> GoldenRetriever.",
      sourceType: "source-based",
      sourcePage: "Hal. 10–12",
      code: `class Hewan {
    String nama;
    int umur;

    void makan() {
        System.out.println(nama + " sedang makan.");
    }
}

class Anjing extends Hewan {
    void menggonggong() {
        System.out.println(nama + " sedang menggonggong.");
    }
}

class GoldenRetriever extends Anjing {
    void berenang() {
        System.out.println(nama + " suka berenang.");
    }

    void mengambil() {
        System.out.println(nama + " sedang mengambil bola.");
    }
}

public class DemoMultilevelInheritance {
    public static void main(String[] args) {
        GoldenRetriever g1 = new GoldenRetriever();
        g1.nama = "Max";
        g1.umur = 4;

        System.out.println("Nama : " + g1.nama);
        System.out.println("Umur : " + g1.umur + " tahun");
        g1.makan();
        g1.menggonggong();
        g1.berenang();
        g1.mengambil();
    }
}`,
      expectedOutput: `Nama : Max
Umur : 4 tahun
Max sedang makan.
Max sedang menggonggong.
Max suka berenang.
Max sedang mengambil bola.`,
      walkthrough: [
        "GoldenRetriever mewarisi menggonggong() secara langsung dari Anjing.",
        "GoldenRetriever juga mewarisi nama, umur, dan makan() dari Hewan melalui Anjing.",
      ],
    },
  ],
  diagram: {
    title: "Hierarki Inheritance dan Multilevel Inheritance",
    caption: "Diagram struktur class Hewan sebagai superclass dengan Kucing, Anjing, dan GoldenRetriever (Modul 4 Gambar 4.1 Hal. 3).",
    type: "inheritance-hierarchy",
  },
  commonMistakes: [
    {
      title: "Menulis ulang atribut yang sudah dimiliki Superclass",
      description: "Mendeklarasikan ulang String nama; di subclass Kucing akan menutupi (shadow) atribut nama milik Hewan dan menimbulkan kebingungan.",
      wrongCode: `class Kucing extends Hewan {
    String nama; // Duplikasi, tidak perlu!
}`,
      fixedCode: `class Kucing extends Hewan {
    String ras; // Cukup tambahkan atribut khusus
}`,
      sourceType: "source-based",
    },
    {
      title: "Menerapkan inheritance pada hubungan has-a",
      description: "Misalnya membuat class Mobil extends Mesin. Mobil bukan jenis mesin; Mobil memiliki mesin (gunakan relasi objek di BAB 7).",
      sourceType: "source-based",
    },
  ],
  checkpoints: [
    {
      id: "ch04-cp-1",
      kind: "predict-output",
      title: "Checkpoint 4.1 — Tebak Output Pemanggilan super.info()",
      prompt: "Perhatikan pemanggilan super pada kode berikut. Apa output yang dihasilkan?",
      code: `class Hewan {
    void info() {
        System.out.println("Ini adalah hewan.");
    }
}
class Anjing extends Hewan {
    void info() {
        super.info();
        System.out.println("Anjing adalah turunan dari class Hewan.");
    }
}
public class DemoSuperMethod {
    public static void main(String[] args) {
        Anjing a1 = new Anjing();
        a1.info();
    }
}`,
      options: [
        "Anjing adalah turunan dari class Hewan.",
        "Ini adalah hewan.\nAnjing adalah turunan dari class Hewan.",
        "Ini adalah hewan.",
        "Error karena nama method sama.",
      ],
      expectedOutput: "Ini adalah hewan.\nAnjing adalah turunan dari class Hewan.",
      explanation: "super.info() di dalam Anjing.info() memanggil method info() milik Hewan terlebih dahulu, baru mencetak baris kedua.",
      sourceType: "original",
    },
    {
      id: "ch04-cp-2",
      kind: "complete-code",
      title: "Checkpoint 4.2 — Lengkapi Keyword extends dan super",
      prompt: "Lengkapi deklarasi pewarisan dan pemanggilan constructor superclass berikut.",
      codeTemplate: `class Buku {
    protected String judul;
    public Buku(String judul) { this.judul = judul; }
}
class EBook [1]__________ Buku {
    private double ukuranMb;
    public EBook(String judul, double ukuranMb) {
        [2]__________(judul);
        this.ukuranMb = ukuranMb;
    }
}`,
      blanks: [
        { id: "b1", label: "[1] Keyword pewarisan", acceptedAnswers: ["extends"] },
        { id: "b2", label: "[2] Panggil constructor induk", acceptedAnswers: ["super"] },
      ],
      explanation: "extends menyatakan EBook adalah subclass dari Buku, dan super(judul) meneruskan parameter ke constructor superclass Buku.",
      sourceType: "uas-inspired",
    },
    {
      id: "ch04-cp-3",
      kind: "quick-quiz",
      title: "Checkpoint 4.3 — Evaluasi Hubungan is-a",
      question: "Manakah pasangan class yang PALING tepat dimodelkan menggunakan Inheritance (extends)?",
      options: [
        "Mahasiswa dan MataKuliah (Mahasiswa mengambil MataKuliah)",
        "Gedung dan RuangKelas (Gedung memiliki RuangKelas)",
        "Buku dan BukuCetak (BukuCetak adalah jenis Buku)",
        "KelasPraktikum dan JadwalPraktikum",
      ],
      correctIndex: 2,
      explanation: "BukuCetak adalah (is-a) Buku, sehingga tepat menggunakan inheritance. Ketiga pilihan lain merupakan hubungan menggunakan (uses-a) atau memiliki (has-a).",
      sourceType: "uas-inspired",
    },
  ],
  summary: [
    "Inheritance memungkinkan subclass mewarisi atribut dan method superclass dengan keyword extends.",
    "Keyword super dipakai untuk memanggil constructor superclass (super(...)) dan method superclass (super.method()).",
    "Multilevel inheritance terjadi ketika subclass diturunkan lagi menjadi subclass baru (Hewan -> Anjing -> GoldenRetriever).",
    "Gunakan inheritance hanya untuk hubungan is-a (adalah), bukan has-a (memiliki).",
  ],
  discussionQuestions: [
    "Apa yang dimaksud dengan inheritance dalam OOP?",
    "Apa perbedaan superclass dan subclass?",
    "Mengapa inheritance dapat mengurangi duplikasi kode?",
    "Apa fungsi keyword extends?",
    "Apa fungsi keyword super?",
    "Mengapa GoldenRetriever dapat menggunakan method milik Hewan?",
    "Apa yang dimaksud dengan multilevel inheritance?",
    "Kapan inheritance sebaiknya digunakan?",
  ],
  labExperiments: [
    { title: "Percobaan 1 — Superclass Hewan", instructions: ["Buat class Hewan dengan atribut nama, umur serta method makan() dan tidur()."] },
    { title: "Percobaan 2 — Subclass Kucing", instructions: ["Buat class Kucing extends Hewan dengan ras, mengeong(), dan berburu()."] },
    { title: "Percobaan 3 — Subclass Anjing", instructions: ["Buat class Anjing extends Hewan dengan jenisGolongan, menggonggong(), dan bermain()."] },
    { title: "Percobaan 4 — Constructor & super", instructions: ["Tambahkan constructor pada Hewan, Kucing, dan Anjing menggunakan keyword super."] },
    { title: "Percobaan 5 — Multilevel GoldenRetriever", instructions: ["Buat GoldenRetriever extends Anjing dan buktikan ia dapat memanggil method dari Hewan, Anjing, dan dirinya sendiri."] },
  ],
  sourceReferences: [
    "Modul 4 - Inheritance (Pewarisan).pdf (Halaman 1–17)",
    "UAS PBO 25-26 (1).pdf — Pola Soal 2b (Efisiensi Inheritance Buku -> BukuCetak & EBook)",
  ],
};
