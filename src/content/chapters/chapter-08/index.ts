import type { ChapterData } from "@/types/curriculum";

export const chapter08: ChapterData = {
  id: "chapter-08",
  number: 8,
  slug: "error-handling-dan-java-io",
  title: "Penanganan Kesalahan dan Java I/O",
  subtitle: "Menangani exception dengan try-catch-finally, throw/throws, serta membaca/menulis data lewat Scanner dan file teks.",
  estimatedMinutes: 30,
  sourceFile: "Modul 8 - Penanganan Kesalahan dan Java IO.pdf",
  sourcePagesCount: 17,
  introduction:
    "Program yang baik tidak hanya bekerja saat kondisi ideal, tetapi juga tangguh ketika pengguna salah mengetik input, file yang dicari belum ada, atau terjadi pembagian dengan nol. Selain itu, aplikasi nyata perlu menyimpan data ke file agar tidak hilang saat program ditutup. BAB 8 membahas dua materi penutup penting: Error Handling dan Java I/O.",
  learningObjectives: [
    "Menjelaskan pengertian error dan exception dalam Java.",
    "Membedakan syntax error, runtime error, dan logical error.",
    "Menggunakan blok try-catch dan finally untuk menangani exception tanpa menghentikan program mendadak.",
    "Memahami penggunaan keyword throw dan throws.",
    "Membaca input keyboard menggunakan Scanner beserta penanganan InputMismatchException dan buffer enter.",
    "Menulis data ke file teks dengan FileWriter dan PrintWriter (termasuk mode append).",
    "Membaca data dari file teks menggunakan File dan Scanner.",
  ],
  conceptOverview:
    "Java memisahkan kode berisiko error ke dalam blok try dan menanganinya di blok catch, sementara blok finally menjamin kode pembersihan (seperti menutup resource) tetap dieksekusi. Untuk validasi manual dipakai throw, dan untuk mendeklarasikan potensi exception pada method dipakai throws. Pada Java I/O, input keyboard ditangani Scanner sedangkan penyimpanan permanen memakai FileWriter/PrintWriter dan pembacaan memakai File + Scanner.",
  sections: [
    {
      id: "jenis-kesalahan",
      title: "1. Pengertian Exception & Tiga Jenis Kesalahan Program",
      sourceType: "source-based",
      sourcePage: "Hal. 1–3",
      paragraphs: [
        "Exception adalah kesalahan yang terjadi saat program sedang berjalan (runtime), misalnya pembagian dengan nol (ArithmeticException), input huruf saat diminta angka (InputMismatchException), file tidak ditemukan (FileNotFoundException), atau indeks array melampaui batas.",
      ],
      table: {
        headers: ["Jenis Kesalahan", "Waktu Terdeteksi", "Contoh di Modul"],
        rows: [
          ["Syntax Error", "Sebelum program dijalankan (kompilasi/IDE)", "Lupa tanda titik koma (;) setelah System.out.println()"],
          ["Runtime Error", "Saat program sedang berjalan", "int hasil = 10 / 0; memicu ArithmeticException"],
          ["Logical Error", "Program berjalan lancar, tetapi hasil salah", "Menghitung luas persegi panjang dengan panjang + lebar bukan *"],
        ],
      },
    },
    {
      id: "try-catch-finally-throw",
      title: "2. try-catch, finally, throw, dan throws",
      sourceType: "source-based",
      sourcePage: "Hal. 3–7",
      paragraphs: [
        "Blok try membungkus kode yang berpotensi menghasilkan exception, sedangkan catch menangkap exception tersebut agar program tetap berjalan. Blok finally selalu dijalankan baik terjadi exception maupun tidak (cocok untuk menutup file atau pesan penutup).",
      ],
      bulletPoints: [
        "throw: Melempar exception secara manual di dalam method untuk aturan validasi (contoh: if (nilai < 0) throw new IllegalArgumentException(\"Nilai tidak boleh negatif.\");).",
        "throws: Ditulis pada deklarasi method untuk memberi tahu pemanggil bahwa method berpotensi melempar checked exception (contoh: static void bacaFile() throws FileNotFoundException).",
      ],
    },
    {
      id: "java-io-scanner-file",
      title: "3. Java I/O: Scanner, Menulis File, dan Membaca File",
      sourceType: "source-based",
      sourcePage: "Hal. 7–13",
      paragraphs: [
        "Class Scanner membaca input keyboard melalui nextLine() (satu baris), next() (satu kata), nextInt(), dan nextDouble(). Kesalahan umum: memanggil nextInt() lalu langsung nextLine() tanpa membersihkan sisa karakter enter (input.nextLine();).",
        "Untuk menulis file teks digunakan FileWriter dan PrintWriter (tambahkan argumen true pada new FileWriter(\"mahasiswa.txt\", true) untuk mode append agar isi lama tidak tertimpa). Untuk membaca file digunakan File dan Scanner bersama loop while (baca.hasNextLine()), serta jangan lupa memanggil .close().",
      ],
    },
    {
      id: "arraylist-dan-exception-uas-suplemen",
      title: "4. Materi Tambahan & Adaptasi UAS: ArrayList<Integer> dan Exception Handling",
      sourceType: "supplementary",
      paragraphs: [
        "Pada Soal 4 referensi UAS PBO, studi kasus menggabungkan Java Collection (ArrayList<Integer>) dengan exception handling untuk mencatat daftar nilai mahasiswa dan menghitung rata-rata:",
      ],
      bulletPoints: [
        "Mengapa ArrayList<Integer> cocok? Ukurannya dinamis (bertambah otomatis via .add(nilai) tanpa perlu menentukan kapasitas tetap seperti array biasa) serta menyediakan method praktis seperti .size() dan .isEmpty().",
        "Tiga potensi masalah pada kasus nilai: (1) Input bukan angka -> InputMismatchException; (2) Nilai di luar rentang 0..100 -> dapat ditolak dengan throw new IllegalArgumentException(...); (3) Daftar nilai kosong saat menghitung rata-rata -> pembagian jumlah / daftar.size() berisiko nol (ArithmeticException pada int atau NaN pada double), sehingga perlu dicek daftar.isEmpty() atau exception handling.",
      ],
    },
  ],
  terminology: [
    { term: "Exception", definition: "Kondisi kesalahan yang terjadi saat program berjalan (runtime) dan dapat ditangani agar program tidak langsung berhenti.", sourcePage: "Hal. 1" },
    { term: "Syntax / Runtime / Logical Error", definition: "Tiga kategori kesalahan: salah aturan penulisan, gagal saat eksekusi, atau salah logika perhitungan.", sourcePage: "Hal. 2–3" },
    { term: "try-catch-finally", definition: "Blok percobaan kode berisiko (try), penangan kesalahan (catch), dan blok yang selalu dieksekusi (finally).", sourcePage: "Hal. 3–6" },
    { term: "throw vs throws", definition: "throw melempar objek exception secara manual; throws mendeklarasikan bahwa method dapat melempar exception tertentu.", sourcePage: "Hal. 6–7" },
    { term: "Mode Append FileWriter", definition: "Parameter true pada new FileWriter(\"nama.txt\", true) agar data baru ditambahkan di akhir file tanpa menghapus isi lama.", sourcePage: "Hal. 10" },
  ],
  codeExamples: [
    {
      id: "ch08-ex-1",
      title: "try-catch, InputMismatchException, dan finally",
      description: "Penanganan pembagian nol dan blok finally yang selalu dieksekusi.",
      sourceType: "source-based",
      sourcePage: "Hal. 4–6",
      code: `public class DemoFinally {
    public static void main(String[] args) {
        try {
            int hasil = 10 / 2;
            System.out.println("Hasil: " + hasil);
        } catch (ArithmeticException e) {
            System.out.println("Terjadi kesalahan pembagian.");
        } finally {
            System.out.println("Blok finally tetap dijalankan.");
        }
        System.out.println("Program selesai.");
    }
}`,
      expectedOutput: `Hasil: 5
Blok finally tetap dijalankan.
Program selesai.`,
      walkthrough: [
        "10 / 2 berhasil menghasilkan 5 sehingga blok catch dilewati.",
        "Blok finally tetap dijalankan setelah try selesai.",
        "Jika pembagi diganti 0, catch akan mencetak pesan kesalahan, lalu finally tetap dijalankan sebelum \"Program selesai.\".",
      ],
    },
    {
      id: "ch08-ex-2",
      title: "Menulis dan Membaca File Teks dengan Error Handling",
      description: "Kombinasi FileWriter/PrintWriter (mode append) dan File/Scanner serta throws/throw.",
      sourceType: "source-based",
      sourcePage: "Hal. 10–13",
      code: `import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Scanner;

public class SistemDataMahasiswa {
    static void simpanData(String nama, String nim, String prodi) {
        try {
            FileWriter fw = new FileWriter("data_mahasiswa.txt", true);
            PrintWriter pw = new PrintWriter(fw);
            pw.println("Nama : " + nama);
            pw.println("NIM  : " + nim);
            pw.println("Prodi: " + prodi);
            pw.close();
            System.out.println("Data mahasiswa berhasil disimpan.");
        } catch (IOException e) {
            System.out.println("Terjadi kesalahan saat menyimpan data.");
        }
    }

    static void bacaData() {
        try {
            File file = new File("data_mahasiswa.txt");
            Scanner baca = new Scanner(file);
            while (baca.hasNextLine()) {
                System.out.println(baca.nextLine());
            }
            baca.close();
        } catch (FileNotFoundException e) {
            System.out.println("File data_mahasiswa.txt belum ditemukan.");
        }
    }
}`,
      expectedOutput: `(Saat file belum ada, bacaData() mencetak:)
File data_mahasiswa.txt belum ditemukan.`,
      walkthrough: [
        "FileWriter(\"data_mahasiswa.txt\", true) membuka file dalam mode append.",
        "pw.close() dan baca.close() menutup aliran file agar data tersimpan sempurna dan resource dilepaskan.",
        "IOException dan FileNotFoundException ditangani oleh try-catch agar program tidak crash.",
      ],
    },
  ],
  diagram: {
    title: "Alur Error Handling dan Java I/O",
    caption: "Siklus penerimaan input, validasi dengan try-catch-throw, penyimpanan ke file, dan pembacaan kembali (Modul 8 Gambar 8.2 Hal. 14).",
    type: "exception-io-flow",
  },
  commonMistakes: [
    {
      title: "Mencampur nextInt() dan nextLine() tanpa membersihkan enter",
      description: "Setelah nextInt() membaca angka, karakter baris baru (enter) masih tersisa di buffer sehingga nextLine() berikutnya terbaca kosong.",
      wrongCode: `int umur = input.nextInt();
String nama = input.nextLine(); // Terlewat kosong!`,
      fixedCode: `int umur = input.nextInt();
input.nextLine(); // Membersihkan enter
String nama = input.nextLine();`,
      sourceType: "source-based",
    },
    {
      title: "Lupa menutup file (.close()) atau lupa try-catch pada I/O",
      description: "Operasi baca/tulis file di Java melempar checked exception (FileNotFoundException / IOException) yang wajib ditangani dengan try-catch atau throws, dan file harus ditutup setelah dipakai.",
      sourceType: "source-based",
    },
  ],
  checkpoints: [
    {
      id: "ch08-cp-1",
      kind: "predict-output",
      title: "Checkpoint 8.1 — Alur Eksekusi try-catch-finally",
      prompt: "Tentukan output eksak ketika program berikut dijalankan.",
      code: `public class UjiFinally {
    public static void main(String[] args) {
        try {
            int[] arr = {10, 20};
            System.out.println(arr[5]);
            System.out.println("Setelah akses");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Indeks tidak valid");
        } finally {
            System.out.println("Blok finally");
        }
    }
}`,
      options: [
        "Setelah akses\nIndeks tidak valid\nBlok finally",
        "Indeks tidak valid\nBlok finally",
        "Indeks tidak valid",
        "Program berhenti tanpa mencetak apa pun",
      ],
      expectedOutput: "Indeks tidak valid\nBlok finally",
      explanation: "arr[5] memicu ArrayIndexOutOfBoundsException, sehingga baris \"Setelah akses\" dilewati, eksekusi melompat ke catch (\"Indeks tidak valid\"), lalu finally selalu dijalankan (\"Blok finally\").",
      sourceType: "original",
    },
    {
      id: "ch08-cp-2",
      kind: "find-the-bug",
      title: "Checkpoint 8.2 — Bug Buffer Scanner",
      prompt: "Saat pengguna mengetik umur 20 lalu menekan Enter, program langsung selesai tanpa memberi kesempatan mengetik nama lengkap. Mengapa?",
      buggyCode: `Scanner input = new Scanner(System.in);
System.out.print("Umur: ");
int umur = input.nextInt();
System.out.print("Nama lengkap: ");
String nama = input.nextLine();
System.out.println("Nama: " + nama);`,
      hint: "Ingat perilaku nextInt() terhadap karakter newline (Enter) di buffer input.",
      options: [
        "nextInt() tidak bisa membaca angka dua digit.",
        "Sisa karakter Enter setelah nextInt() langsung dikonsumsi oleh nextLine(), sehingga perlu input.nextLine() tambahan sebelum membaca nama.",
        "Scanner harus dibuat dua kali untuk int dan String.",
        "nextLine() seharusnya diganti nextDouble().",
      ],
      correctOptionIndex: 1,
      fixedCode: `Scanner input = new Scanner(System.in);
System.out.print("Umur: ");
int umur = input.nextInt();
input.nextLine(); // Membersihkan enter
System.out.print("Nama lengkap: ");
String nama = input.nextLine();
System.out.println("Nama: " + nama);`,
      explanation: "Modul 8 Subbab 8.10 (Hal. 9) secara khusus mencontohkan masalah ini: tambahkan input.nextLine(); setelah nextInt() untuk membuang sisa Enter.",
      sourceType: "original",
    },
    {
      id: "ch08-cp-3",
      kind: "code-challenge",
      title: "Checkpoint 8.3 — Pola UAS: Validasi Nilai ArrayList dengan try-catch",
      prompt: "Susun potongan logika Java menggunakan try-catch untuk membaca sebuah nilai integer dari Scanner input, menolak nilai di luar rentang 0..100 dengan IllegalArgumentException, serta menangani InputMismatchException bila pengguna memasukkan teks.",
      starterCode: `import java.util.*;

public class InputNilaiAman {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        ArrayList<Integer> daftarNilai = new ArrayList<>();
        // Tulis try-catch di bawah ini
        
    }
}`,
      hint: "Tangkap InputMismatchException untuk input non-angka, dan gunakan throw new IllegalArgumentException(...) jika nilai < 0 || nilai > 100.",
      modelSolution: `import java.util.*;

public class InputNilaiAman {
    public static void main(String[] args) {
        Scanner input = new Scanner(System.in);
        ArrayList<Integer> daftarNilai = new ArrayList<>();
        try {
            System.out.print("Masukkan nilai (0-100): ");
            int nilai = input.nextInt();
            if (nilai < 0 || nilai > 100) {
                throw new IllegalArgumentException("Nilai harus antara 0 sampai 100.");
            }
            daftarNilai.add(nilai);
            System.out.println("Nilai tersimpan: " + daftarNilai);
        } catch (InputMismatchException e) {
            System.out.println("Input salah: masukkan angka bulat!");
        } catch (IllegalArgumentException e) {
            System.out.println("Validasi gagal: " + e.getMessage());
        } finally {
            input.close();
        }
    }
}`,
      expectedOutput: `Jika input "abc" -> Input salah: masukkan angka bulat!
Jika input 120   -> Validasi gagal: Nilai harus antara 0 sampai 100.
Jika input 85    -> Nilai tersimpan: [85]`,
      rubric: [
        "Menggunakan blok try untuk membaca input.nextInt() dan menambahkannya ke ArrayList.",
        "Memvalidasi rentang nilai < 0 || nilai > 100 dan melempar exception (IllegalArgumentException) atau menolak secara eksplisit.",
        "Menangkap InputMismatchException dengan pesan kesalahan yang jelas.",
        "Menangkap IllegalArgumentException (atau Exception) dan menutup/membersihkan resource di finally bila perlu.",
      ],
      sourceType: "uas-inspired",
    },
  ],
  summary: [
    "Tiga jenis kesalahan program: syntax error (penulisan), runtime error (saat berjalan/exception), dan logical error (hasil keliru).",
    "Blok try-catch menangani exception agar program tidak berhenti mendadak; blok finally selalu dieksekusi.",
    "throw melempar exception manual, sedangkan throws mendeklarasikan potensi exception pada method.",
    "Scanner membaca input keyboard (hati-hati sisa enter setelah nextInt()), FileWriter/PrintWriter menulis ke file, dan File+Scanner membaca file.",
  ],
  discussionQuestions: [
    "Apa perbedaan syntax error, runtime error, dan logical error?",
    "Apa fungsi blok try, catch, dan finally?",
    "Apa perbedaan keyword throw dan throws?",
    "Mengapa membaca file perlu menggunakan error handling?",
    "Mengapa exception handling penting saat bekerja dengan ArrayList?",
  ],
  labExperiments: [
    { title: "Percobaan 1 — Try-Catch Dasar", instructions: ["Buat program pembagian dua angka dengan try-catch menangani ArithmeticException saat pembagi nol."] },
    { title: "Percobaan 2 — Validasi Input Nilai", instructions: ["Tangani InputMismatchException dan validasi nilai berada di rentang 0–100."] },
    { title: "Percobaan 3 — Menulis dan Membaca File", instructions: ["Simpan data mahasiswa ke mahasiswa.txt lalu baca kembali dengan try-catch."] },
    { title: "Percobaan 4 — Studi Kasus Sistem Data Mahasiswa", instructions: ["Gunakan try-catch, finally, dan minimal satu throw untuk menolak data kosong atau semester < 1."] },
  ],
  sourceReferences: [
    "Modul 8 - Penanganan Kesalahan dan Java IO.pdf (Halaman 1–17)",
    "UAS PBO 25-26 (1).pdf — Pola Soal 4 (ArrayList<Integer> dan Exception Handling)",
  ],
};
