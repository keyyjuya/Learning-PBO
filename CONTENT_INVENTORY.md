# CONTENT_INVENTORY.md — PBOVERSE Source Material Audit

Dokumen ini merupakan hasil audit menyeluruh terhadap seluruh materi sumber asli (`references/`) sebelum penulisan konten pembelajaran dan bank soal PBOVERSE. Seluruh judul, topik, istilah, contoh kode, dan referensi halaman dicatat secara langsung dari berkas PDF asli tanpa fabrikasi.

---

## Ringkasan Sumber yang Diaudit

| No | File Sumber Asli | Jumlah Halaman PDF | Cakupan Utama |
|---|---|---:|---|
| 1 | `Modul 1 - Pengenalan Java dan Dasar Pemrograman.pdf` | 16 | Sejarah & karakteristik Java, JDK, NetBeans, tipe data, variabel, konstanta, operator, kondisional, array |
| 2 | `Modul 2 - Konsep Dasar Pemrograman Berorientasi Objek.pdf` | 21 | Paradigma OOP, 6 karakteristik OOP, class, object, atribut, method, field, modifier, `this`, constructor |
| 3 | `Modul 3 - Enkapsulasi dan Access Modifier.pdf` | 9 | Enkapsulasi, access modifier (`public`, `private`, `protected`, `default`), getter/setter, validasi setter |
| 4 | `Modul 4 - Inheritance (Pewarisan).pdf` | 17 | Konsep inheritance, superclass/subclass, `extends`, `super` (constructor & method), multilevel inheritance, `is-a` |
| 5 | `Modul 5 - Polymorphism (Polimorfisme).pdf` | 8 | Polymorphism, method overloading vs method overriding, referensi superclass, array objek |
| 6 | `Modul 6 - Abstract Class dan Interface.pdf` | 15 | `abstract class`, `interface`, `implements`, kombinasi `extends` + `implements`, `instanceof` |
| 7 | `Modul 7 - Relasi Antarobjek (Association, Aggregation, dan Composition).pdf` | 16 | Relasi `uses-a` dan `has-a`, Association, Aggregation, Composition, simbol UML, studi kasus kelas ITERA |
| 8 | `Modul 8 - Penanganan Kesalahan dan Java IO.pdf` | 17 | Syntax/runtime/logical error, `try-catch-finally`, `throw` & `throws`, `Scanner`, `FileWriter`, `PrintWriter`, `File` |
| 9 | `UAS PBO 25-26 (1).pdf` | 6 (hal. 4–9 dari 9) | Referensi pola soal UAS IF25-21009 (enkapsulasi, inheritance/overriding, upcasting/dispatch/downcasting, `ArrayList` & exception) |

---

## Modul 1 — Pengenalan Java dan Dasar Pemrograman

- **Module title:** BAB 1 — Pengenalan Java dan Dasar Pemrograman
- **Original source filename:** `references/Modul 1 - Pengenalan Java dan Dasar Pemrograman.pdf` (16 halaman)
- **Topics found:**
  - 1.1 Pendahuluan (hal. 1)
  - 1.2 Tujuan Pembelajaran (hal. 1)
  - 1.3 Pengenalan Bahasa Pemrograman Java — Sun Microsystems (1995), prinsip *Write Once, Run Anywhere*, JVM (hal. 1–2)
  - 1.4 Karakteristik Bahasa Java — Berorientasi Objek, Platform Independent (bytecode & JVM), Robust, Secure (hal. 2)
  - 1.5 Instalasi Java Development Kit (JDK) — JDK 21/25, verifikasi `java -version` (hal. 2–3)
  - 1.6 Instalasi Apache NetBeans (hal. 3)
  - 1.7 Membuat Program Java Pertama (`HelloITERA`) (hal. 3–4)
  - 1.8 Tipe Data, Variabel, dan Konstanta (`int`, `double`, `char`, `boolean`, `String`, `final`) (hal. 4–5)
  - 1.9 Operator dalam Java: Aritmatika (`+ - * / %`), Penugasan/Assignment (`= += -= *= /= %=`), Perbandingan/Relational (`== != > < >= <=`), Logika (`&&`, `||`, `!`), Increment/Decrement (`++`, `--`), Ternary (`? :`), Ringkasan Operator (hal. 5–10)
  - 1.10 Pernyataan Kondisional (`if`, `if-else`, `if-else if`) (hal. 10–12)
  - 1.11 Pengenalan Array (deklarasi, inisialisasi, indeks mulai dari 0, akses elemen, array dengan perulangan `for` dan `.length`) (hal. 12–14)
  - 1.12 Tugas Percobaan (4 percobaan), 1.13 Pertanyaan Diskusi (4 pertanyaan), 1.14 Tugas Laporan Praktikum (hal. 15–16)
- **Important terminology:** JDK (Java Development Kit), JVM (Java Virtual Machine), Bytecode, *Write Once, Run Anywhere*, Platform Independent, Robust, NetBeans (IDE), Tipe Data (`int`, `double`, `char`, `boolean`, `String`), Variabel, Konstanta (`final`), Operator (Aritmatika, Assignment, Relational, Logika, Increment/Decrement, Ternary), Pernyataan Kondisional, Array, Indeks, `.length`.
- **Examples found:**
  - `HelloITERA` (hal. 3–4)
  - `TipeDataContoh` (hal. 4)
  - `BiodataMahasiswa` & `KonstantaContoh` (hal. 5)
  - `OperatorAritmatika` (hal. 6)
  - `OperatorAssignment` (hal. 7)
  - `OperatorPerbandingan` & `OperatorLogika` (hal. 8)
  - `OperatorIncrement` (hal. 9)
  - `OperatorTernary` (hal. 10)
  - `ContohIf`, `ContohIfElse` (hal. 11)
  - `NilaiMahasiswa` (hal. 12)
  - `ContohArray`, `ArrayPerulangan` (hal. 13–14)
- **Page references:** Hal. 1–16 sesuai rincian subbab di atas.
- **Learning objectives (hal. 1):** Menjelaskan pengertian Java, menginstal JDK, menginstal dan menggunakan NetBeans, menulis dan menjalankan program Java sederhana, memahami tipe data/variabel/konstanta, menggunakan operator, menggunakan struktur kondisional & perulangan, menggunakan array.
- **Relationships with other modules:** Fondasi sintaks dasar Java sebelum memasuki paradigma OOP pada Modul 2; array dengan perulangan dipakai kembali pada Modul 5 (polymorphic array), Modul 6, dan Modul 7 (aggregation dengan array objek).
- **Potential practice question types:** Predict output (operasi integer `10 / 3`, modulus, ternary, `if-else if`, indeks array), Find the bug (kesalahan indeks array `length`, lupa `final` diubah, titik koma/kutip `char`), Complete the code, Multiple choice (JVM vs JDK, tipe data), Code challenge (biodata/kelulusan/array).
- **Verification notes:**
  - Pada subbab 1.9.4 (hal. 8), tabel Operator Logika hanya menampilkan `&&` dan `!`, namun pada subbab 1.9.7 Ringkasan Operator Java (hal. 10) tercantum lengkap `&& || !`. Penjelasan materi PBOVERSE merujuk pada ringkasan lengkap di hal. 10 dan mencatat kelengkapan operator tersebut.
  - Pada hal. 4–5 dan 10–12, tata letak PDF meletakkan beberapa kotak kode berdampingan dengan subbab; urutan dibaca sesuai label nama class dan output masing-masing.

---

## Modul 2 — Konsep Dasar Pemrograman Berorientasi Objek

- **Module title:** BAB 2 — Konsep Dasar Pemrograman Berorientasi Objek
- **Original source filename:** `references/Modul 2 - Konsep Dasar Pemrograman Berorientasi Objek.pdf` (21 halaman)
- **Topics found:**
  - 2.1 Pendahuluan (hal. 1)
  - 2.2 Tujuan Pembelajaran (hal. 1)
  - 2.3 Pengenalan Pemrograman Berorientasi Objek (hal. 2)
  - 2.4 Karakteristik Dasar OOP: 2.4.1 Abstraksi, 2.4.2 Enkapsulasi, 2.4.3 Pewarisan (Inheritance), 2.4.4 Polymorphism, 2.4.5 Reusability, 2.4.6 Message atau Komunikasi Antarobjek (hal. 2–3)
  - 2.5 Class (cetak biru/rancangan objek) (hal. 4)
  - 2.6 Object (hasil instansiasi dari class menggunakan `new`) (hal. 4–5)
  - 2.7 Atribut dan Method (hal. 6–7)
  - 2.8 Field (variabel anggota class, contoh `Mahasiswa` dan `Laboratorium`) (hal. 7–8)
  - 2.9 Method: 2.9.1 Tanpa Parameter (`sapa()`), 2.9.2 Dengan Parameter (`tampilNama(String nama)`), 2.9.3 Dengan Nilai Kembalian (`hitungJumlah(int a, int b)` dengan `return`) (hal. 8–10)
  - 2.10 Java Modifier: `public`, `private`, `protected`, `static`, `final` (hal. 10–11)
  - 2.11 Keyword `this` (merujuk object aktif, membedakan atribut dan parameter) (hal. 11–12)
  - 2.12 Constructor (nama sama dengan class, tanpa return type termasuk `void`), 2.12.1 Constructor Default (`Buku`), 2.12.2 Constructor Overloading (`MataKuliah`) (hal. 12–15)
  - 2.13 Contoh Program Lengkap (`DemoMahasiswaITERA`) (hal. 15–16)
  - 2.14 Tugas Percobaan (5 percobaan), 2.15 Pertanyaan Diskusi (8 pertanyaan), 2.16 Tugas Laporan Praktikum, 2.17 Penutup (hal. 17–21)
- **Important terminology:** OOP (Object Oriented Programming), Abstraksi, Enkapsulasi, Inheritance, Polymorphism, Reusability, Message/Komunikasi Antarobjek, Class, Object, Instansiasi (`new`), Atribut, Method, Field, Return Type, Parameter, Modifier (`public`, `private`, `protected`, `static`, `final`), `this`, Constructor, Constructor Default, Constructor Overloading.
- **Examples found:**
  - `MainMahasiswa` (hal. 5)
  - `DemoMahasiswa` (hal. 6–7)
  - `DemoField` dengan `Laboratorium` (hal. 7–8)
  - `ContohMethod1`, `ContohMethod2`, `ContohMethod3` (hal. 9–10)
  - `Kampus` & `DemoModifier` (hal. 11)
  - `DemoThis` (hal. 12)
  - `DemoConstructor` (hal. 12–13)
  - `Buku` & `DemoConstructorDefault` (hal. 13–14)
  - `MataKuliah` & `DemoOverloadingConstructor` (hal. 14–15)
  - `DemoMahasiswaITERA` (hal. 15–16)
- **Page references:** Hal. 1–21.
- **Learning objectives (hal. 1):** Menjelaskan OOP, menjelaskan karakteristik dasar OOP, memahami class & object, memahami atribut/method/field/constructor, menggunakan modifier sederhana, menggunakan `this`, membuat program berbasis objek bertema ITERA.
- **Relationships with other modules:** Mengembangkan dasar Java Modul 1 menjadi pemodelan objek; menjadi pondasi langsung bagi Modul 3 (enkapsulasi), Modul 4 (inheritance), Modul 5 (overloading & overriding), dan modul-modul selanjutnya.
- **Potential practice question types:** Predict output (constructor overloading, pemanggilan method `this`), Find the bug (constructor diberi `void`, lupa `this` sehingga atribut tetap `null`/`0`), Complete the code (constructor, `new`, `this`), Match the concept (6 karakteristik OOP), Code challenge (membuat class `Dosen`/`MataKuliah`).
- **Verification notes:** Seluruh contoh kode pada PDF Modul 2 konsisten dan lengkap. Catatan penting: ketika constructor berparameter sudah dibuat (seperti pada `Mahasiswa(String, String, String)`), Java tidak lagi menyediakan constructor tanpa parameter secara otomatis (penjelasan tambahan di PBOVERSE dapat menegaskan hal ini dengan label materi tambahan).

---

## Modul 3 — Enkapsulasi dan Access Modifier

- **Module title:** BAB 3 — Enkapsulasi dan Access Modifier
- **Original source filename:** `references/Modul 3 - Enkapsulasi dan Access Modifier.pdf` (9 halaman)
- **Topics found:**
  - 3.1 Pendahuluan (kelemahan atribut diakses langsung dari luar) (hal. 1)
  - 3.2 Tujuan Pembelajaran (hal. 1)
  - 3.3 Pengertian Enkapsulasi (membungkus data dan method serta mengatur akses data) (hal. 1–2)
  - 3.4 Mengapa Enkapsulasi Penting (keamanan data, terstruktur, kontrol perubahan dari satu tempat, mudah dipelihara) (hal. 2)
  - 3.5 Access Modifier dalam Java (`public`, `private`, `protected`, `default`) (hal. 2)
  - 3.6 Modifier `private` (hal. 3)
  - 3.7 Getter dan Setter (`getNama()`, `setNama(String nama)`, `DemoMahasiswa`) (hal. 3–4)
  - 3.8 Validasi dengan Setter (`setSemester(int semester)` menolak `<= 0`) (hal. 5)
  - 3.9 Contoh Studi Kasus (`DemoITERA` dengan `Mahasiswa`) (hal. 6–7)
  - 3.10 Kesalahan Umum (semua atribut `public`, tidak pakai getter/setter, salah penulisan getter/setter, lupa `this`, setter tidak mengubah nilai atribut) (hal. 7)
  - 3.11 Tugas Percobaan (5 percobaan), 3.12 Pertanyaan Diskusi (5 pertanyaan), 3.13 Tugas Laporan Praktikum, 3.14 Penutup (hal. 8–9)
- **Important terminology:** Enkapsulasi (Encapsulation), Access Modifier, `public`, `private`, `protected`, `default` (package-private), Getter (accessor), Setter (mutator), Validasi Data.
- **Examples found:**
  - `Mahasiswa` tanpa enkapsulasi (hal. 3)
  - Potongan `getNama()` / `setNama()` (hal. 3)
  - `Mahasiswa` & `DemoMahasiswa` dengan `private nama`, `private nim` (hal. 4)
  - `Mahasiswa` dengan validasi `setSemester(int semester)` (hal. 5)
  - Studi kasus `Mahasiswa` & `DemoITERA` (hal. 6–7)
- **Page references:** Hal. 1–9.
- **Learning objectives (hal. 1):** Menjelaskan enkapsulasi, menjelaskan fungsi access modifier, membedakan `public`/`private`/`protected`, menggunakan getter & setter, menerapkan enkapsulasi dalam Java, melakukan validasi sederhana di setter.
- **Relationships with other modules:** Memperdalam pengenalan modifier pada Modul 2; akses `protected` menjadi penting untuk subclass pada Modul 4 dan terlihat langsung pada soal referensi UAS (kelas `Dosen` dengan `protected String nama` dan `private` atribut pada soal `Dosen`/`Buku`).
- **Potential practice question types:** Complete the code (sangat sesuai dengan Soal 1 UAS: melengkapi `private`, tipe return getter, `void` setter, `this.atribut`), Find the bug (atribut `public` atau setter tanpa validasi/lupa `this` — sangat sesuai dengan Soal 2a & 2c UAS), Predict output (validasi setter saat input tidak valid), Code analysis & refactoring.
- **Verification notes:** Pada hal. 4 PDF, blok kode `public class DemoMahasiswa` tercetak dua kali berdampingan secara visual. Pada konten PBOVERSE hanya disajikan satu kali secara bersih.

---

## Modul 4 — Inheritance (Pewarisan)

- **Module title:** BAB 4 — Inheritance (Pewarisan)
- **Original source filename:** `references/Modul 4 - Inheritance (Pewarisan).pdf` (17 halaman)
- **Topics found:**
  - 4.1 Pendahuluan (hal. 1)
  - 4.2 Tujuan Pembelajaran (hal. 1)
  - 4.3 Pengertian Inheritance (superclass / parent class / class induk; subclass / child class / class turunan) (hal. 2)
  - 4.4 Analogi Sederhana Inheritance (`Hewan` → `Kucing`, `Anjing` → `GoldenRetriever`, Gambar 4.1) (hal. 2–4)
  - 4.5 Syntax Inheritance dalam Java (`extends`, bentuk umum) (hal. 4–5)
  - 4.6 Contoh Program Dasar Inheritance (`Hewan`, `Kucing`, `DemoInheritanceHewan`) (hal. 5–6)
  - 4.7 Memahami Alur Pewarisan (hal. 7)
  - 4.8 Menambahkan Subclass Lain: `Anjing` & `DemoInheritanceAnjing` (hal. 7–8)
  - 4.9 Keyword `super` — 4.9.1 `super(...)` memanggil constructor superclass (`DemoSuperConstructor`) (hal. 8–10)
  - 4.10 `super` untuk Memanggil Method Superclass (`super.info()`, `DemoSuperMethod`) (hal. 10–11)
  - 4.11 Inheritance Bertingkat (Multilevel Inheritance: `Hewan` → `Anjing` → `GoldenRetriever`) & 4.12 Contoh Program `DemoMultilevelInheritance` (hal. 11–12)
  - 4.13 Keuntungan Inheritance (mengurangi duplikasi, program lebih rapi, mudah dikembangkan, reusability) (hal. 13)
  - 4.14 Hal-Hal yang Perlu Diperhatikan: hubungan `"adalah"` (`is-a`) vs `"memiliki"` (`has-a`) (hal. 13)
  - 4.15 Kesalahan Umum pada Inheritance (hal. 14)
  - 4.16 Tugas Percobaan (5 percobaan), 4.17 Pertanyaan Diskusi (8 pertanyaan), 4.18 Tugas Laporan Praktikum, 4.19 Penutup (hal. 15–17)
- **Important terminology:** Inheritance (Pewarisan), Superclass (Parent Class), Subclass (Child Class), `extends`, `super` (constructor & method), Multilevel Inheritance, Hubungan `is-a` ("adalah"), Hubungan `has-a` ("memiliki"), Reusability, Duplikasi Kode.
- **Examples found:**
  - `Hewan` & `Kucing` sederhana (hal. 4–5)
  - `DemoInheritanceHewan` (hal. 5–6)
  - `Anjing` & `DemoInheritanceAnjing` (hal. 7–8)
  - `DemoSuperConstructor` (`super(nama, umur)`) (hal. 9–10)
  - `DemoSuperMethod` (`super.info()`) (hal. 10–11)
  - `DemoMultilevelInheritance` (`Hewan` → `Anjing` → `GoldenRetriever`) (hal. 11–12)
- **Page references:** Hal. 1–17 (termasuk Gambar 4.1 pada hal. 3).
- **Learning objectives (hal. 1):** Menjelaskan konsep inheritance, memahami hubungan superclass & subclass, menggunakan `extends`, mengakses atribut & method induk, menggunakan `super`, menerapkan inheritance dalam studi kasus, memahami manfaat inheritance.
- **Relationships with other modules:** Memanfaatkan konsep class/constructor dari Modul 2 dan access modifier (`protected`/`private`) dari Modul 3; menjadi syarat mutlak untuk Modul 5 (method overriding & polymorphism) dan Modul 6 (`abstract class`); dibedakan dengan relasi `has-a`/`uses-a` pada Modul 7.
- **Potential practice question types:** Predict output (urutan pemanggilan `super()`, `super.method()`), Find the bug (lupa `extends`, tidak memanggil `super(...)` saat superclass hanya punya constructor berparameter, salah menerapkan `is-a`), Complete the code (`extends`, `super`), Short answer (mengapa inheritance lebih efisien daripada class terpisah — sesuai Soal 2b UAS).
- **Verification notes:** Modul 4 sudah mengenalkan pemanggilan `super.info()` di dalam method `info()` milik `Anjing` yang menimpa method `info()` milik `Hewan` (secara konsep sudah menyentuh overriding yang dibahas eksplisit di Modul 5).

---

## Modul 5 — Polymorphism (Polimorfisme)

- **Module title:** BAB 5 — Polymorphism (Polimorfisme)
- **Original source filename:** `references/Modul 5 - Polymorphism (Polimorfisme).pdf` (8 halaman)
- **Topics found:**
  - 5.1 Pendahuluan (hal. 1)
  - 5.2 Tujuan Pembelajaran (hal. 1)
  - 5.3 Pengertian Polymorphism (*poly* = banyak, *morph* = bentuk) (hal. 1–2)
  - 5.4 Jenis Polymorphism: Method Overloading dan Method Overriding (hal. 2)
  - 5.5 Method Overloading (`Hitung.tambah(...)`, `DemoOverloading`) (hal. 2)
  - 5.6 Method Overriding (`Hewan.suara()`, `Kucing`, `Anjing`) (hal. 3)
  - 5.7 Polymorphism dengan Referensi Superclass (`Hewan h = new Kucing();`) (hal. 3–4)
  - 5.8 Contoh Studi Kasus Lengkap (`DemoPolymorphism` dengan array `Hewan[] daftarHewan`) (hal. 4–5)
  - 5.9 Perbedaan Overloading dan Overriding (tabel: dalam satu class vs inheritance, parameter berbeda vs sama, compile-time vs runtime) (hal. 5)
  - 5.10 Keuntungan Polymorphism (hal. 5)
  - 5.11 Kesalahan Umum (hal. 5)
  - 5.12 Tugas Percobaan (5 percobaan), 5.13 Tugas Laporan Praktikum, 5.14 Penutup (hal. 6–8)
- **Important terminology:** Polymorphism (*poly*, *morph*), Method Overloading (compile-time polymorphism), Method Overriding (runtime polymorphism), Referensi Superclass, Array Object Superclass, `@Override` (digunakan secara konsisten mulai Modul 6 dan pada Soal 3 UAS).
- **Examples found:**
  - `Hitung` & `DemoOverloading` (hal. 2)
  - `Hewan`, `Kucing`, `Anjing` dasar overriding (hal. 3)
  - Referensi superclass `Hewan h = new Kucing(); h.suara(); h = new Anjing();` (hal. 3–4)
  - `DemoPolymorphism` dengan `Hewan[] daftarHewan` dan enhanced for-loop (hal. 4–5)
- **Page references:** Hal. 1–8.
- **Learning objectives (hal. 1):** Menjelaskan polymorphism, membedakan method overloading dan overriding, mengimplementasikan method overriding pada subclass, menggunakan polymorphism dalam Java, memahami manfaat polymorphism.
- **Relationships with other modules:** Bergantung langsung pada constructor overloading (Modul 2) dan inheritance (Modul 4); menjadi dasar bagi dynamic method dispatch & `instanceof`/casting yang muncul pada Modul 6 (hal. 11–12) serta Soal 3 UAS (`Upcasting`, `Dynamic Method Dispatch`, `Downcasting`, `instanceof`).
- **Potential practice question types:** Predict output (dynamic method dispatch melalui array referensi superclass), Find the bug (overriding dengan signature/parameter berbeda sehingga menjadi overloading bukan overriding, memanggil method khusus subclass lewat referensi superclass tanpa downcasting), Match the concept (Overloading vs Overriding), Code analysis (menjelaskan upcasting & dispatch sesuai pola Soal 3 UAS).
- **Verification notes:** Modul 5 memaparkan konsep referensi superclass (`Hewan h = new Kucing()`) dan eksekusi runtime-nya, sementara istilah eksplisit *upcasting*, *downcasting*, dan operator `instanceof` baru dipraktikkan pada Modul 6 (`if (h instanceof Terbang) { Terbang t = (Terbang) h; }`) dan diuji mendalam pada Soal 3 UAS. Materi tambahan di PBOVERSE perlu menjembatani penamaan istilah ini dengan jelas dan berlabel materi tambahan/adaptasi UAS.

---

## Modul 6 — Abstract Class dan Interface

- **Module title:** BAB 6 — Abstract Class dan Interface
- **Original source filename:** `references/Modul 6 - Abstract Class dan Interface.pdf` (15 halaman)
- **Topics found:**
  - 6.1 Pendahuluan (hal. 1)
  - 6.2 Tujuan Pembelajaran (hal. 1)
  - 6.3 Pengertian Abstract Class (tidak bisa dibuat object langsung, template untuk subclass) (hal. 1–2)
  - 6.4 Ilustrasi Abstract Class (Gambar 6.1) (hal. 2–3)
  - 6.5 Ciri-Ciri Abstract Class (`abstract`, tidak bisa `new Hewan()`, method abstract & biasa, atribut & constructor, kewajiban implementasi di subclass konkret) (hal. 3)
  - 6.6 Contoh Abstract Class dalam Java (`DemoAbstractClass`) (hal. 3–4)
  - 6.7 Pengertian Interface (kontrak perilaku: apa yang harus dilakukan) (hal. 4–5)
  - 6.8 Ilustrasi Interface (Gambar 6.2) (hal. 5–6)
  - 6.9 Ciri-Ciri Interface (`interface`, `implements`, tidak bisa instansiasi langsung, multi-interface, mendefinisikan kemampuan) (hal. 6)
  - 6.10 Contoh Interface dalam Java (`Terbang`, `Burung`, `Pesawat`, `DemoInterface`) (hal. 6–7)
  - 6.11 Perbedaan Abstract Class dan Interface (tabel perbandingan 7 aspek) (hal. 7)
  - 6.12 Kombinasi Abstract Class dan Interface (`class Burung extends Hewan implements Terbang`, `DemoAbstractInterface`) (hal. 7–9)
  - 6.13 Studi Kasus Praktikum: Data Hewan dan Kemampuan Terbang (`SistemHewan` menggunakan `Hewan[] daftarHewan` dan `if (h instanceof Terbang) { Terbang t = (Terbang) h; t.terbang(); }`) (hal. 9–12)
  - 6.14 Kesalahan Umum (instansiasi langsung abstract class, lupa implementasi method abstract, tertukar `extends` dan `implements`, lupa `public` pada method interface, mengira interface sama dengan class biasa) (hal. 12)
  - 6.15 Tugas Percobaan (4 percobaan), 6.16 Pertanyaan Diskusi (8 pertanyaan), 6.17 Tugas Laporan Praktikum, 6.18 Penutup (hal. 13–15)
- **Important terminology:** Abstract Class, `abstract`, Abstract Method, Concrete Method, Template, Interface, `interface`, `implements`, Kontrak Perilaku, Multiple Interface Implementation, `@Override`, `instanceof`, Type Casting.
- **Examples found:**
  - `Hewan` abstract sederhana + `new Hewan()` error (hal. 2–3)
  - `DemoAbstractClass` (`Hewan`, `Kucing`, `Anjing`) (hal. 3–4)
  - `DemoInterface` (`Terbang`, `Burung`, `Pesawat`) (hal. 5–7)
  - `DemoAbstractInterface` (`Burung extends Hewan implements Terbang`) (hal. 8)
  - `SistemHewan` (studi kasus lengkap dengan `instanceof` dan casting) (hal. 9–12)
- **Page references:** Hal. 1–15 (termasuk Gambar 6.1 hal. 2 dan Gambar 6.2 hal. 5).
- **Learning objectives (hal. 1):** Menjelaskan abstract class dan interface, membedakan keduanya, mengimplementasikan keduanya dalam Java, membuat program kombinasi abstract class dan interface.
- **Relationships with other modules:** Melanjutkan konsep inheritance (Modul 4) dan overriding/polymorphism (Modul 5); penggunaan `instanceof` dan casting pada `SistemHewan` (hal. 11) berkaitan erat dengan pola Soal 3 UAS.
- **Potential practice question types:** Find the bug (lupa `public` saat mengimplementasikan method interface, mencoba `new Hewan()`, lupa override salah satu method abstract), Complete the code (`abstract`, `extends`, `implements`, `instanceof`), Predict output (`SistemHewan`), Match the concept (tabel perbedaan abstract class vs interface), Code challenge.
- **Verification notes:** Pada hal. 2 & 5 PDF terdapat instruksi editorial penulis modul ("Letakkan gambar pertama pada bagian ini..."). Pada PBOVERSE, diagram divisualisasikan secara bersih dengan komponen diagram konsep yang sesuai deskripsi Gambar 6.1 dan 6.2.

---

## Modul 7 — Relasi Antarobjek (Association, Aggregation, dan Composition)

- **Module title:** BAB 7 — Relasi Antar Object: Association, Aggregation, dan Composition
- **Original source filename:** `references/Modul 7 - Relasi Antarobjek (Association, Aggregation, dan Composition).pdf` (16 halaman)
- **Topics found:**
  - 7.1 Pendahuluan (hal. 1)
  - 7.2 Tujuan Pembelajaran (hal. 1)
  - 7.3 Pengertian Relasi Antar Object (`uses-a` vs `has-a`) (hal. 1–2)
  - 7.4 Association (hubungan umum `uses-a`, kedua object berdiri sendiri: `Mahasiswa` mengambil `MataKuliah`, Gambar 7.1) (hal. 2–3)
  - 7.5 Aggregation (kepemilikan lemah `has-a`, object bagian dibuat di luar dan dapat berdiri sendiri, UML diamond kosong: `KelasPraktikum` memiliki `Mahasiswa[]`, Gambar 7.2) (hal. 3–5)
  - 7.6 Composition (kepemilikan kuat `has-a`, object bagian dibuat di dalam object utama & bergantung penuh, UML diamond hitam: `Gedung` memiliki `RuangKelas`, Gambar 7.3) (hal. 5–7)
  - 7.7 Perbedaan Association, Aggregation, dan Composition (tabel perbandingan 6 aspek: makna, ketergantungan, berdiri sendiri, contoh, simbol UML, istilah umum) (hal. 7)
  - 7.8 Implementasi Association dalam Java (`PraktikAssociation`) (hal. 8)
  - 7.9 Implementasi Aggregation dalam Java (`PraktikAggregation`) (hal. 9–10)
  - 7.10 Implementasi Composition dalam Java (`PraktikComposition`: `KelasPraktikum` & `JadwalPraktikum`) (hal. 10–11)
  - 7.11 Studi Kasus Praktikum: Sistem Kelas Mahasiswa ITERA (`SistemKelasITERA` menggabungkan ketiganya) (hal. 11–13)
  - 7.12 Kesalahan Umum dalam Relasi Antar Object (semua dianggap inheritance, tertukar aggregation vs composition, object dibuat di tempat keliru, tidak paham `has-a` & `uses-a`, terlalu banyak class tanpa relasi jelas) (hal. 13–14)
  - 7.13 Tugas Percobaan (4 percobaan) & Pertanyaan Diskusi (8 pertanyaan), 7.14 Tugas Laporan Praktikum, 7.15 Penutup (hal. 14–16)
- **Important terminology:** Relasi Antar Object, `uses-a`, `has-a` (lemah vs kuat), Association, Aggregation, Composition, UML Diamond Kosong (Aggregation), UML Diamond Hitam (Composition), Garis Biasa (Association), Object Bagian vs Object Utama.
- **Examples found:**
  - `DemoAssociation` (`Mahasiswa` & `MataKuliah`) (hal. 2–3)
  - `DemoAggregation` (`KelasPraktikum` & `Mahasiswa[]`) (hal. 4–5)
  - `DemoComposition` (`Gedung` & `RuangKelas`) (hal. 6)
  - `PraktikAssociation`, `PraktikAggregation`, `PraktikComposition` (hal. 8–11)
  - `SistemKelasITERA` (gabungan association, aggregation, composition) (hal. 11–13)
- **Page references:** Hal. 1–16 (termasuk Gambar 7.1 hal. 3, Gambar 7.2 hal. 5, Gambar 7.3 hal. 7).
- **Learning objectives (hal. 1):** Menjelaskan relasi antar object, membedakan association/aggregation/composition, membuat relasi antar class dalam Java, menggunakan object sebagai atribut, menentukan jenis relasi tepat dalam studi kasus.
- **Relationships with other modules:** Melengkapi pembahasan `is-a` (inheritance pada Modul 4) dengan `uses-a` dan `has-a`; menunjukkan kerja sama beberapa class sebelum masuk ke keamanan runtime dan I/O pada Modul 8.
- **Potential practice question types:** Match the concept (Association vs Aggregation vs Composition beserta simbol UML dan makna), Code analysis (mengidentifikasi mana aggregation dan mana composition dari letak `new`), Predict output (`SistemKelasITERA`), Multiple choice (studi kasus menentukan jenis relasi), Code challenge.
- **Verification notes:** Di halaman 10 PDF, output dari `PraktikAggregation` (hal. 9) diletakkan di bawah subjudul 7.9 sebelum subbab 7.10; struktur kode dan output sudah cocok satu sama lain.

---

## Modul 8 — Penanganan Kesalahan dan Java IO

- **Module title:** BAB 8 — Error Handling dan Java I/O
- **Original source filename:** `references/Modul 8 - Penanganan Kesalahan dan Java IO.pdf` (17 halaman)
- **Topics found:**
  - 8.1 Pendahuluan (hal. 1)
  - 8.2 Tujuan Pembelajaran (hal. 1)
  - 8.3 Pengertian Error dan Exception (`ArithmeticException` contoh `10 / 0`, penyebab umum exception) (hal. 1–2)
  - 8.4 Jenis-Jenis Kesalahan dalam Program: 8.4.1 Syntax Error, 8.4.2 Runtime Error, 8.4.3 Logical Error (hal. 2–3)
  - 8.5 Exception Handling dengan `try-catch` (`DemoTryCatch`) (hal. 3–4)
  - 8.6 Menangani Input yang Salah (`InputMismatchException`, perbandingan `InputTanpaHandling` vs `InputDenganHandling`) (hal. 4–5)
  - 8.7 Blok `finally` (`DemoFinally`: selalu dijalankan baik terjadi exception maupun tidak) (hal. 5–6)
  - 8.8 Keyword `throw` dan `throws` (`DemoThrow` dengan `IllegalArgumentException`, `DemoThrows` dengan `FileNotFoundException`) (hal. 6–7)
  - 8.9 Pengenalan Java I/O (aliran input/output keyboard & file teks, Gambar 8.1) (hal. 7–8)
  - 8.10 Membaca Input dengan `Scanner` (`nextLine()`, `next()`, `nextInt()`, `nextDouble()`, bug buffer enter setelah `nextInt()` pada `ScannerNextLine`) (hal. 8–9)
  - 8.11 Menulis Data ke File (`FileWriter`, `PrintWriter`, `IOException`, mode append `new FileWriter("mahasiswa.txt", true)`) (hal. 10)
  - 8.12 Membaca Data dari File (`File`, `Scanner`, `hasNextLine()`, `FileNotFoundException`) (hal. 11)
  - 8.13 Studi Kasus Praktikum: Data Mahasiswa dengan File (`SistemDataMahasiswa`) (hal. 12–13)
  - 8.14 Alur Error Handling dan Java I/O (Gambar 8.2) (hal. 13–14)
  - 8.15 Kesalahan Umum dalam Error Handling dan Java I/O (hal. 14–15)
  - 8.16 Tugas Percobaan (4 percobaan) & Pertanyaan Diskusi (8 pertanyaan), 8.17 Tugas Laporan Praktikum, 8.18 Penutup (hal. 15–17)
- **Important terminology:** Error, Exception, Syntax Error, Runtime Error, Logical Error, Exception Handling, `try`, `catch`, `finally`, `throw`, `throws`, `ArithmeticException`, `InputMismatchException`, `IllegalArgumentException`, `FileNotFoundException`, `IOException`, Java I/O, `Scanner`, `FileWriter`, `PrintWriter`, `File`, Mode Append (`true`), Buffer Enter (`nextInt()` diikuti `nextLine()`).
- **Examples found:**
  - `ContohException`, `ContohSyntaxError` (hal. 2)
  - `ContohRuntimeError`, `ContohLogicalError` (hal. 3)
  - `DemoTryCatch` (hal. 4)
  - `InputTanpaHandling` (hal. 4) & `InputDenganHandling` (hal. 5)
  - `DemoFinally` (hal. 6)
  - `DemoThrow` (hal. 6) & `DemoThrows` (hal. 7)
  - `DemoScanner` & `ScannerNextLine` (hal. 9)
  - `TulisFile` (hal. 10) & `BacaFile` (hal. 11)
  - `SistemDataMahasiswa` (hal. 12–13)
- **Page references:** Hal. 1–17 (termasuk Gambar 8.1 hal. 8 dan Gambar 8.2 hal. 14).
- **Learning objectives (hal. 1):** Menjelaskan error dan exception, membedakan syntax/runtime/logical error, menggunakan `try-catch`, menggunakan `finally`, memahami `throw` & `throws`, membaca input `Scanner`, menulis & membaca file teks, membuat program lengkap yang menangani error & menyimpan ke file.
- **Relationships with other modules:** Menggunakan validasi seperti pada setter Modul 3 tetapi meningkat menjadi mekanisme `throw` exception; terhubung langsung dengan Soal 4 UAS (`try-catch`, `InputMismatchException`, validasi rentang 0–100, serta `ArrayList`).
- **Potential practice question types:** Predict output (`try-catch-finally`), Find the bug (buffer `Scanner` setelah `nextInt()`, lupa `try-catch` saat baca file, lupa `close()`, catching exception atau salah jenis error), Complete the code (`try`, `catch`, `finally`, `throw`, `throws`), Short answer / Code design (pola Soal 4 UAS).
- **Verification notes:** Pada hal. 13 PDF, potongan string `"Data tidak boleh kosong."` terpotong di baris PDF saat ekstraksi teks; kode aslinya adalah `throw new IllegalArgumentException("Data tidak boleh kosong.");`. Hal ini diperbaiki sintaksnya agar valid saat dikompilasi Java.

---

## Referensi UAS — `UAS PBO 25-26 (1).pdf`

- **Original source filename:** `references/UAS PBO 25-26 (1).pdf`
- **Format & Metadata yang teramati:**
  - Mata Kuliah: `IF25-21009 – Pemrograman Berorientasi Objek` (Teknik Informatika ITERA)
  - Waktu: `120 menit`, Sifat: `Close Book`
  - Dokumen PDF terdiri dari **6 halaman hasil pindaian (gambar)** yang memuat **halaman 4 sampai 9** dari naskah soal 9 halaman (Soal Uraian Total 80 poin). Halaman 1–3 tidak terdapat di dalam berkas PDF sumber ini.
- **Pola Soal & Kompetensi yang Diuji:**
  1. **Soal 1 (Halaman 4 PDF asli — Enkapsulasi / Code Completion):**
     - Konteks: `public class Dosen` (sistem evaluasi akademik / skor EDOM).
     - Kompetensi: Melengkapi access modifier `private` pada atribut, return type dan nilai kembali getter, `void` pada setter, serta `this.skorEdom = skorEdomBaru;` dalam validasi rentang `0.0` hingga `4.0`.
     - Catatan verifikasi sumber: Deskripsi soal menyebut `[1], [2], [3], [4], dan [5]`, sementara di blok kode terdapat slot `[1]` sampai `[7]`.
  2. **Soal 2 (Halaman 5 PDF asli — Analisis Enkapsulasi, Efisiensi Inheritance, Refactoring & Overriding):**
     - Konteks: `public class Buku` dengan `public String judulBuku; public int stokTersedia;` dan `pinjamBuku()` tanpa validasi stok (`stokTersedia -= 1`).
     - Kompetensi:
       - (a) Mengidentifikasi pelanggaran prinsip enkapsulasi & risiko teknis akses `public`.
       - (b) Menjelaskan 2 alasan mengapa Inheritance (`Buku` → `BukuCetak`, `EBook`) lebih efisien daripada dua class terpisah.
       - (c) Menulis ulang class `Buku` dengan enkapsulasi (`private`) dan validasi agar stok tidak minus (cetak `"Stok kosong"` jika 0).
       - (d) Membuat subclass `EBook extends Buku` dengan `@Override pinjamBuku()` (stok tidak berkurang, cetak `"E-Book berhasil diunduh"`).
  3. **Soal 3 (Halaman 6–8 PDF asli — Polymorphism, Upcasting, Dynamic Method Dispatch, Downcasting, `instanceof`, & Exact Output Prediction):**
     - Konteks: `Dosen` (`protected String nama`, `laporanPenelitian()`), `DosenTetapAktif` (`validasiKinerja()`), `DosenTugasBelajar` (`private final String kampusTujuan`, `ajuPerpanjangan()`), `DosenLuarBiasa`, dan driver `SistemPendataanPenelitian`.
     - Kompetensi:
       - (a) Memprediksi output console secara eksak baris demi baris (termasuk pemisah `"-----------------------------------"`).
       - (b) Menjelaskan mekanisme teknis di balik layar: **Upcasting** (`Dosen d1 = new DosenTetapAktif(...)`), **Dynamic Method Dispatch** (`d.laporanPenelitian()` dalam loop array `Dosen[]`), dan **Downcasting + `instanceof`** (`if (d instanceof DosenTugasBelajar)` lalu cast untuk memanggil method khusus subclass).
  4. **Soal 4 (Halaman 9 PDF asli — Collection `ArrayList<Integer>` & Exception Handling):**
     - Konteks: Program pencatatan nilai mahasiswa dengan `ArrayList<Integer>` untuk menghitung rata-rata dengan potensi masalah: input bukan angka, nilai di luar rentang 0–100, daftar kosong saat hitung rata-rata.
     - Kompetensi:
       - (a) Alasan kecocokan `ArrayList<Integer>` dibanding array biasa.
       - (b) Identifikasi minimal 2 jenis exception (`InputMismatchException`, `IllegalArgumentException`, `ArithmeticException` / pembagian nol) dan penyebabnya.
       - (c) Merancang blok `try-catch` untuk input non-angka & validasi rentang `0..100`.
       - (d) Menjelaskan pentingnya exception handling pada penggunaan collection.
- **Catatan Penting Integritas Konten:**
  - Seluruh soal di dalam bank soal dan simulasi UAS PBOVERSE yang terinspirasi dari pola-pola di atas wajib diberi label **`UAS-inspired practice`** (bukan diklaim sebagai soal resmi UAS), dan soal yang disusun murni dari modul diberi label **`Original practice`**.
  - Topik `ArrayList<Integer>` (yang muncul pada Soal 4 UAS) serta istilah *upcasting*, *downcasting*, dan *dynamic method dispatch* (yang muncul pada Soal 3 UAS) dijelaskan secara eksplisit pada bagian suplemen/jembatan materi di modul terkait agar mahasiswa tidak menemukan celah antara Modul 1–8 dan kompetensi UAS.
