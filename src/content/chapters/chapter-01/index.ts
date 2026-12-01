import type { ChapterData } from "@/types/curriculum";

export const chapter01: ChapterData = {
  id: "chapter-01",
  number: 1,
  slug: "pengenalan-java-dan-dasar-pemrograman",
  title: "Pengenalan Java dan Dasar Pemrograman",
  subtitle: "Menyiapkan lingkungan JDK/NetBeans serta menguasai tipe data, operator, kondisional, dan array.",
  estimatedMinutes: 25,
  sourceFile: "Modul 1 - Pengenalan Java dan Dasar Pemrograman.pdf",
  sourcePagesCount: 16,
  introduction:
    "Pemrograman merupakan keterampilan dasar mahasiswa Informatika untuk melatih cara berpikir logis dan sistematis. Pada mata kuliah Pemrograman Berorientasi Objek (PBO), bahasa yang digunakan adalah Java karena strukturnya jelas, sintaksnya relatif mudah dipahami, serta mendukung OOP secara lengkap. Sebelum masuk ke konsep class dan object, praktikan perlu menguasai fondasi dasar Java: tipe data, variabel, konstanta, operator, pernyataan kondisional, perulangan, dan array.",
  learningObjectives: [
    "Menjelaskan pengertian bahasa pemrograman Java serta prinsip Write Once, Run Anywhere.",
    "Menginstal Java Development Kit (JDK) dan Apache NetBeans serta memverifikasi instalasi melalui terminal.",
    "Menulis dan menjalankan program Java sederhana (HelloITERA).",
    "Memahami konsep tipe data dasar, variabel, dan konstanta (final).",
    "Menggunakan operator aritmatika, assignment, perbandingan, logika, increment/decrement, dan ternary.",
    "Menggunakan struktur kondisional (if, if-else, if-else if) dalam pengambilan keputusan.",
    "Menggunakan array dan perulangan for untuk menyimpan serta menampilkan sekumpulan data.",
  ],
  conceptOverview:
    "Java dikompilasi menjadi bytecode oleh compiler di dalam JDK, lalu dijalankan oleh Java Virtual Machine (JVM) di berbagai sistem operasi. Di atas fondasi arsitektur tersebut, setiap program dibangun dari deklarasi data (variabel/konstanta/array), manipulasi nilai (operator), dan pengendalian alur eksekusi (kondisional dan perulangan).",
  sections: [
    {
      id: "java-dan-karakteristik",
      title: "1. Pengenalan & Karakteristik Bahasa Java",
      sourceType: "source-based",
      sourcePage: "Hal. 1–2",
      paragraphs: [
        "Java dikembangkan oleh Sun Microsystems pada tahun 1995 dengan prinsip terkenal Write Once, Run Anywhere: program cukup ditulis satu kali dan dapat dijalankan di Windows, Linux, maupun macOS selama tersedia Java Virtual Machine (JVM).",
        "Empat karakteristik utama Java yang dibahas pada modul adalah Berorientasi Objek (berbasis class dan object), Platform Independent (dikompilasi menjadi bytecode yang dijalankan JVM), Robust (pengecekan kesalahan yang kuat), dan Secure (berjalan di lingkungan virtual machine).",
      ],
      bulletPoints: [
        "JDK (Java Development Kit) berisi compiler Java (javac) dan alat pengembangan aplikasi; modul menyarankan JDK 21 atau JDK 25 serta verifikasi dengan perintah java -version.",
        "Apache NetBeans digunakan sebagai IDE (Integrated Development Environment) untuk menulis, mengedit, dan menjalankan proyek Java (contoh: proyek pertama HelloITERA).",
      ],
    },
    {
      id: "tipe-data-variabel-konstanta",
      title: "2. Tipe Data, Variabel, dan Konstanta",
      sourceType: "source-based",
      sourcePage: "Hal. 4–5",
      paragraphs: [
        "Variabel digunakan untuk menyimpan nilai data dengan tipe data tertentu. Jika nilai tidak boleh diubah setelah diinisialisasi, gunakan konstanta dengan kata kunci final.",
      ],
      table: {
        headers: ["Tipe Data", "Keterangan", "Contoh Deklarasi di Modul"],
        rows: [
          ["int", "Bilangan bulat", "int jumlahMahasiswa = 40;"],
          ["double", "Bilangan desimal", "double ipk = 3.75;"],
          ["char", "Satu karakter (petik tunggal)", "char grade = 'A';"],
          ["boolean", "Nilai logika true atau false", "boolean lulus = true;"],
          ["String", "Teks (petik ganda)", "String kampus = \"ITERA\";"],
        ],
      },
      note: "Konstanta ditulis dengan keyword final, misalnya: final String NAMA_KAMPUS = \"ITERA\"; (Hal. 5).",
    },
    {
      id: "operator-java",
      title: "3. Operator dalam Java",
      sourceType: "source-based",
      sourcePage: "Hal. 5–10",
      paragraphs: [
        "Operator adalah simbol untuk melakukan perhitungan, perbandingan, pengambilan keputusan, dan manipulasi data.",
      ],
      table: {
        headers: ["Jenis Operator", "Operator", "Keterangan Singkat"],
        rows: [
          ["Aritmatika", "+  -  *  /  %", "Penjumlahan, pengurangan, perkalian, pembagian, sisa bagi (modulus)"],
          ["Penugasan (Assignment)", "=  +=  -=  *=  /=  %=", "Memberi dan memperbarui nilai variabel (contoh: nilai += 5)"],
          ["Perbandingan (Relational)", "==  !=  >  <  >=  <=", "Membandingkan dua nilai dan menghasilkan boolean (true/false)"],
          ["Logika", "&&  ||  !", "Menggabungkan atau membalik kondisi logika (AND, OR, NOT)"],
          ["Increment / Decrement", "++  --", "Menambah atau mengurangi nilai variabel sebesar 1"],
          ["Ternary", "kondisi ? benar : salah", "Bentuk singkat if-else dalam satu baris"],
        ],
      },
      note: "Catatan verifikasi sumber: Pada Subbab 1.9.4 (Hal. 8) tabel hanya mencantumkan && dan !, namun pada Ringkasan Operator Java Subbab 1.9.7 (Hal. 10) tercantum lengkap &&, ||, dan !.",
    },
    {
      id: "kondisional-dan-array",
      title: "4. Pernyataan Kondisional & Pengenalan Array",
      sourceType: "source-based",
      sourcePage: "Hal. 10–14",
      paragraphs: [
        "Pernyataan kondisional (if, if-else, if-else if) memungkinkan program memilih aksi berbeda berdasarkan kondisi bernilai true atau false.",
        "Array adalah struktur data untuk menyimpan beberapa nilai bertipe data sama dalam satu variabel. Setiap elemen array di Java memiliki indeks yang dimulai dari 0, dan panjang array dapat dibaca melalui properti .length.",
      ],
      bulletPoints: [
        "Deklarasi array: tipeData[] namaArray; misalnya int[] nilai = {80, 85, 90, 75, 88};.",
        "Akses elemen pertama menggunakan nilai[0], elemen kedua nilai[1], dan seterusnya hingga nilai[nilai.length - 1].",
        "Kombinasi array dan perulangan for (int i = 0; i < mahasiswa.length; i++) mempermudah pemrosesan seluruh elemen secara otomatis.",
      ],
    },
    {
      id: "pembagian-integer-suplemen",
      title: "5. Catatan Tambahan: Pembagian Integer vs Desimal & Operator Logika",
      sourceType: "supplementary",
      paragraphs: [
        "Pada contoh OperatorAritmatika di Modul 1 (Hal. 6), 10 / 3 menghasilkan 3 (bukan 3.333) karena baik a maupun b bertipe int. Dalam Java, pembagian dua bilangan bulat akan membuang bagian desimalnya (integer division).",
        "Selain itu, perhatikan bahwa tanda petik tunggal ('A') dipakai untuk char, sedangkan petik ganda (\"ITERA\") dipakai untuk String. Kesalahan menukar keduanya akan menyebabkan compile error.",
      ],
    },
  ],
  terminology: [
    { term: "JVM (Java Virtual Machine)", definition: "Mesin virtual yang mengeksekusi bytecode Java sehingga program dapat berjalan di berbagai sistem operasi.", sourcePage: "Hal. 2" },
    { term: "JDK (Java Development Kit)", definition: "Paket pengembangan yang berisi compiler Java dan berbagai alat untuk membangun serta menjalankan program Java.", sourcePage: "Hal. 2" },
    { term: "Bytecode", definition: "Hasil kompilasi source code Java yang bersifat platform-independent dan dijalankan oleh JVM.", sourcePage: "Hal. 2" },
    { term: "Konstanta (final)", definition: "Variabel yang nilainya ditetapkan sekali dan tidak dapat diubah lagi selama program berjalan.", sourcePage: "Hal. 5" },
    { term: "Operator Ternary", definition: "Bentuk singkat pernyataan if-else dengan sintaks kondisi ? nilaiTrue : nilaiFalse.", sourcePage: "Hal. 9" },
    { term: "Array", definition: "Struktur data untuk menyimpan sekumpulan nilai bertipe data sama dengan indeks dimulai dari 0.", sourcePage: "Hal. 12" },
  ],
  codeExamples: [
    {
      id: "ch01-ex-1",
      title: "HelloITERA & Tipe Data Dasar",
      description: "Program Java pertama beserta deklarasi tipe data dasar dan konstanta final.",
      sourceType: "source-based",
      sourcePage: "Hal. 3–5",
      code: `public class HelloITERA {
    public static void main(String[] args) {
        final String NAMA_KAMPUS = "ITERA";
        int jumlahMahasiswa = 40;
        double ipk = 3.75;
        char grade = 'A';
        boolean lulus = true;

        System.out.println("Halo " + NAMA_KAMPUS);
        System.out.println("Jumlah Mahasiswa : " + jumlahMahasiswa);
        System.out.println("IPK              : " + ipk);
        System.out.println("Grade            : " + grade);
        System.out.println("Status Lulus     : " + lulus);
    }
}`,
      expectedOutput: `Halo ITERA
Jumlah Mahasiswa : 40
IPK              : 3.75
Grade            : A
Status Lulus     : true`,
      walkthrough: [
        "public class HelloITERA mendefinisikan class utama (nama file harus HelloITERA.java).",
        "public static void main(String[] args) adalah titik awal eksekusi program Java.",
        "final String NAMA_KAMPUS menetapkan konstanta yang tidak dapat diubah nilainya.",
        "Variabel bertipe int, double, char, dan boolean menyimpan data sesuai jenisnya lalu dicetak dengan System.out.println().",
      ],
    },
    {
      id: "ch01-ex-2",
      title: "Operator Aritmatika, Logika & Ternary",
      description: "Demonstrasi pembagian integer, modulus, operator logika &&, dan ternary.",
      sourceType: "source-based",
      sourcePage: "Hal. 6–10",
      code: `public class OperatorDemo {
    public static void main(String[] args) {
        int a = 10;
        int b = 3;
        System.out.println("Pembagian : " + (a / b));
        System.out.println("Sisa Bagi : " + (a % b));

        int nilai = 85;
        boolean hadir = true;
        if (nilai >= 75 && hadir) {
            System.out.println("Mahasiswa lulus praktikum PBO");
        }

        int nilaiKedua = 70;
        String hasil = (nilaiKedua >= 75) ? "Lulus" : "Tidak Lulus";
        System.out.println("Hasil : " + hasil);
    }
}`,
      expectedOutput: `Pembagian : 3
Sisa Bagi : 1
Mahasiswa lulus praktikum PBO
Hasil : Tidak Lulus`,
      walkthrough: [
        "a / b menghasilkan 3 karena keduanya bertipe int (sisa pembagian dibuang).",
        "a % b menghasilkan 1 yaitu sisa pembagian 10 oleh 3.",
        "nilai >= 75 && hadir bernilai true && true -> true, sehingga blok if dieksekusi.",
        "Operator ternary memeriksa 70 >= 75 (false), sehingga memilih cabang kedua \"Tidak Lulus\".",
      ],
    },
    {
      id: "ch01-ex-3",
      title: "Array dan Perulangan For",
      description: "Menyimpan 5 nama mahasiswa dalam array String dan menampilkannya dengan indeks 0-based.",
      sourceType: "source-based",
      sourcePage: "Hal. 13–14",
      code: `public class ArrayPerulangan {
    public static void main(String[] args) {
        String[] mahasiswa = {
            "Andi",
            "Budi",
            "Citra",
            "Dewi",
            "Rafi"
        };

        for (int i = 0; i < mahasiswa.length; i++) {
            System.out.println("Mahasiswa ke-" + (i + 1) + " : " + mahasiswa[i]);
        }
    }
}`,
      expectedOutput: `Mahasiswa ke-1 : Andi
Mahasiswa ke-2 : Budi
Mahasiswa ke-3 : Citra
Mahasiswa ke-4 : Dewi
Mahasiswa ke-5 : Rafi`,
      walkthrough: [
        "Array mahasiswa berisi 5 elemen dengan indeks valid 0 sampai 4.",
        "mahasiswa.length bernilai 5.",
        "Kondisi i < mahasiswa.length menjaga agar indeks i berhenti di 4 dan tidak melampaui batas array.",
        "(i + 1) dipakai hanya untuk penomoran tampilan agar dimulai dari 1, sedangkan akses data tetap mahasiswa[i].",
      ],
    },
  ],
  diagram: {
    title: "Alur Kompilasi dan Eksekusi Program Java",
    caption: "Ilustrasi prinsip Write Once, Run Anywhere menggunakan bytecode dan JVM (Modul 1 Hal. 1–2).",
    type: "java-jvm",
  },
  commonMistakes: [
    {
      title: "Menggunakan <= pada batas perulangan array",
      description: "Karena indeks array dimulai dari 0 sampai length - 1, kondisi i <= arr.length akan memicu ArrayIndexOutOfBoundsException saat runtime.",
      wrongCode: `for (int i = 0; i <= nilai.length; i++) {
    System.out.println(nilai[i]);
}`,
      fixedCode: `for (int i = 0; i < nilai.length; i++) {
    System.out.println(nilai[i]);
}`,
      sourceType: "supplementary",
    },
    {
      title: "Mencoba mengubah nilai variabel final",
      description: "Variabel yang dideklarasikan dengan keyword final adalah konstanta. Mengubah nilainya di baris lain akan menyebabkan error kompilasi.",
      wrongCode: `final String KAMPUS = "ITERA";
KAMPUS = "ITB"; // Error kompilasi`,
      fixedCode: `final String KAMPUS = "ITERA";
// Gunakan variabel biasa tanpa final jika nilai perlu diubah`,
      sourceType: "source-based",
    },
  ],
  checkpoints: [
    {
      id: "ch01-cp-1",
      kind: "predict-output",
      title: "Checkpoint 1.1 — Tebak Output Operator & Ternary",
      prompt: "Perhatikan potongan kode Java berikut. Apa output yang dicetak ke layar?",
      code: `int a = 14;
int b = 4;
int sisa = a % b;
String status = (a / b >= 4) ? "Tinggi" : "Cukup";
System.out.println(sisa + "-" + status);`,
      options: ["2-Tinggi", "2-Cukup", "3-Tinggi", "3.5-Cukup"],
      expectedOutput: "2-Cukup",
      explanation: "14 % 4 = 2 (sisa bagi). Pada pembagian integer, 14 / 4 = 3 (bukan 3.5). Karena 3 >= 4 bernilai false, ternary mengembalikan \"Cukup\".",
      sourceType: "original",
    },
    {
      id: "ch01-cp-2",
      kind: "find-the-bug",
      title: "Checkpoint 1.2 — Temukan Bug pada Perulangan Array",
      prompt: "Kode berikut dimaksudkan untuk mencetak semua elemen array nilai, tetapi menghasilkan error saat dijalankan. Identifikasi penyebabnya.",
      buggyCode: `public class CekNilai {
    public static void main(String[] args) {
        int[] nilai = {80, 85, 90};
        for (int i = 0; i <= nilai.length; i++) {
            System.out.println(nilai[i]);
        }
    }
}`,
      hint: "Periksa indeks terakhir dari array berukuran 3 (0, 1, 2) dan bandingkan dengan kondisi perulangan.",
      options: [
        "Deklarasi int[] nilai seharusnya menggunakan kurung siku setelah nama variabel.",
        "Kondisi i <= nilai.length mengakses nilai[3] yang berada di luar batas indeks.",
        "Variabel i seharusnya dimulai dari 1.",
        "System.out.println tidak bisa mencetak tipe int.",
      ],
      correctOptionIndex: 1,
      fixedCode: `public class CekNilai {
    public static void main(String[] args) {
        int[] nilai = {80, 85, 90};
        for (int i = 0; i < nilai.length; i++) {
            System.out.println(nilai[i]);
        }
    }
}`,
      explanation: "Array dengan panjang 3 memiliki indeks 0, 1, dan 2. Menggunakan <= membuat loop mencoba mengakses indeks 3, sehingga terjadi ArrayIndexOutOfBoundsException.",
      sourceType: "original",
    },
    {
      id: "ch01-cp-3",
      kind: "quick-quiz",
      title: "Checkpoint 1.3 — Konsep JVM & Platform Independence",
      question: "Mengapa program Java disebut bersifat Platform Independent?",
      options: [
        "Karena kode sumber Java langsung diterjemahkan ke bahasa mesin khusus Windows.",
        "Karena kode Java dikompilasi menjadi bytecode yang dapat dijalankan oleh JVM di berbagai sistem operasi.",
        "Karena NetBeans otomatis mengubah Java menjadi aplikasi web.",
        "Karena Java tidak membutuhkan compiler sebelum dijalankan.",
      ],
      correctIndex: 1,
      explanation: "Sesuai Modul 1 (Hal. 2), Java dikompilasi menjadi bytecode yang dieksekusi oleh Java Virtual Machine (JVM) pada masing-masing OS.",
      sourceType: "original",
    },
  ],
  summary: [
    "Java menerapkan prinsip Write Once, Run Anywhere karena dikompilasi menjadi bytecode dan dijalankan oleh JVM.",
    "Tipe data dasar meliputi int, double, char, boolean, serta String untuk teks; kata kunci final membuat nilai konstanta tidak dapat diubah.",
    "Java menyediakan operator aritmatika, assignment, perbandingan, logika (&&, ||, !), increment/decrement, dan ternary (? :).",
    "Struktur kondisional (if, if-else, if-else if) mengatur alur keputusan program.",
    "Array menyimpan beberapa data bertipe sama dengan indeks mulai dari 0 hingga length - 1.",
  ],
  discussionQuestions: [
    "Apa yang dimaksud dengan Java Virtual Machine?",
    "Mengapa Java disebut platform independent?",
    "Jelaskan fungsi variabel dalam program.",
    "Apa perbedaan array dan variabel biasa?",
  ],
  labExperiments: [
    { title: "Percobaan 1 — Biodata Mahasiswa", instructions: ["Buat program Java yang menampilkan biodata mahasiswa ITERA (nama, NIM, prodi, kampus)."] },
    { title: "Percobaan 2 — Operator Aritmatika", instructions: ["Buat program Java yang menghitung dua bilangan menggunakan operator aritmatika (+, -, *, /, %)."] },
    { title: "Percobaan 3 — Kelulusan Kondisional", instructions: ["Buat program yang menentukan Lulus (nilai >= 75) atau Tidak Lulus (nilai < 75)."] },
    { title: "Percobaan 4 — Array Nama Mahasiswa", instructions: ["Buat array berisi 5 nama mahasiswa Informatika ITERA lalu tampilkan menggunakan perulangan."] },
  ],
  sourceReferences: [
    "Modul 1 - Pengenalan Java dan Dasar Pemrograman.pdf (Halaman 1–16)",
  ],
};
