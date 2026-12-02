# PBO dalam Satu Modul — Ringkasan Inti

Satu modul ini merangkum seluruh materi PBO dari dasar Java sampai penanganan error. Fokusnya bukan hafal definisi, tetapi memahami alur berpikir: menulis data dan logika, memodelkannya sebagai object, lalu menyusun object-object itu menjadi program yang rapi dan tahan error.

## 1. Fondasi Java

Program Java ditulis sekali lalu dijalankan di mana saja karena source code dikompilasi menjadi **bytecode**, kemudian dieksekusi oleh **JVM**. JDK menyediakan compiler dan alat pengembangan; NetBeans hanyalah editor tempat menulis kode.

Setiap program dibangun dari tiga hal: **data** (variabel dan konstanta), **operasi** (operator), dan **alur** (percabangan serta perulangan). Tipe data dasar yang sering dipakai adalah `int` untuk bilangan bulat, `double` untuk desimal, `char` untuk satu karakter, `boolean` untuk `true/false`, dan `String` untuk teks. Keyword `final` mengubah variabel menjadi konstanta yang tidak bisa diubah.

Satu jebakan penting: pembagian dua bilangan bulat membuang desimal. `10 / 3` menghasilkan `3`, bukan `3.33`. Gunakan `double` jika butuh hasil desimal.

Percabangan `if`, `if-else`, dan `if-else if` memilih aksi berdasarkan kondisi. Perulangan `for` dipakai untuk memproses banyak data. Array menyimpan banyak nilai bertipe sama dengan indeks mulai `0` sampai `length - 1`, sehingga kondisi loop yang aman adalah `i < arr.length`, bukan `i <= arr.length`.

## 2. Dari Prosedural ke Object

Pemrograman prosedural berpusat pada urutan langkah. PBO berpusat pada **object**: entitas yang punya data sekaligus perilaku. Perubahan cara berpikir ini adalah inti seluruh materi berikutnya.

**Class** adalah cetak biru, sedangkan **object** adalah hasil nyata dari class yang dibuat dengan `new`. Dari satu class bisa lahir banyak object dengan data masing-masing. Di dalam class, **field** menyimpan data dan **method** mendefinisikan perilaku.

Keyword `this` menunjuk object yang sedang aktif. Penggunaan paling penting: membedakan field dari parameter yang namanya sama, misalnya `this.nama = nama;`. Tanpa `this`, yang berubah hanya parameter, bukan field object.

**Constructor** adalah method khusus yang otomatis dijalankan saat object dibuat. Namanya wajib sama dengan class dan tidak punya return type, bahkan tidak boleh `void`. Constructor bisa di-*overload*: beberapa constructor dengan parameter berbeda. Constructor default hanya otomatis tersedia jika class belum punya constructor lain.

## 3. Enkapsulasi — Menjaga Data Tetap Valid

Enkapsulasi berarti membungkus data dan method dalam satu class, lalu membatasi akses langsung ke data. Atribut dibuat `private`, sedangkan akses dari luar lewat method `public`: **getter** untuk membaca dan **setter** untuk mengubah.

Kekuatan utama enkapsulasi bukan sekadar getter/setter, tetapi **validasi**. Di dalam setter, nilai dicek dulu sebelum disimpan. Contoh: semester harus lebih dari `0`, nilai harus berada di rentang `0–100`, atau stok tidak boleh negatif. Dengan begitu object tidak bisa masuk ke kondisi tidak valid.

Access modifier yang perlu diingat: `public` bisa diakses dari mana saja, `private` hanya di dalam class, `protected` dari package yang sama atau subclass, dan default hanya dalam package yang sama.

## 4. Pewarisan — Berbagi Kode Antar Class

Pewarisan memungkinkan subclass mewarisi atribut dan method superclass dengan keyword `extends`. Tujuannya mengurangi duplikasi: perilaku umum cukup ditulis sekali di induk, lalu subclass menambahkan ciri khususnya.

Keyword `super` menghubungkan subclass ke superclass. `super(...)` memanggil constructor induk dan biasanya diletakkan di baris pertama constructor subclass, sedangkan `super.method()` memanggil method induk. Pewarisan bisa bertingkat, misalnya `Hewan -> Anjing -> GoldenRetriever`.

Aturan penting: inheritance hanya cocok untuk hubungan **is-a** (Kucing adalah Hewan). Jika hubungannya **has-a** (KelasPraktikum memiliki Mahasiswa), gunakan relasi antarobjek, bukan `extends`.

## 5. Polimorfisme — Satu Nama, Banyak Perilaku

Polimorfisme membuat satu method bisa berperilaku berbeda tergantung object yang menjalankannya. Ada dua bentuk:

- **Overloading**: beberapa method dengan nama sama dalam satu class, tetapi parameter berbeda. Dipilih saat kompilasi (*compile-time*).
- **Overriding**: subclass menulis ulang method superclass dengan nama dan parameter sama. Dipilih saat program berjalan (*runtime*).

Kekuatan polymorphism muncul saat memakai referensi superclass untuk menampung berbagai subclass, misalnya `Hewan h = new Kucing();` atau array `Hewan[]`. Saat method dipanggil, JVM memilih implementasi sesuai object aslinya, bukan sesuai tipe variabelnya. Ini disebut **dynamic method dispatch**.

Jika ingin memanggil method khusus milik subclass dari referensi superclass, lakukan **downcasting** setelah memeriksa `instanceof`. Tanpa pengecekan, cast bisa gagal dengan `ClassCastException`.

## 6. Abstraksi — Abstract Class dan Interface

Kadang sebuah konsep terlalu umum untuk dibuat object langsung. Di sinilah **abstract class** berperan: ia adalah template dasar yang tidak bisa di-`new`, tetapi boleh punya atribut, constructor, method biasa, dan method abstract yang wajib diisi subclass.

**Interface** adalah kontrak perilaku: ia menentukan apa yang harus bisa dilakukan, bukan bagaimana caranya. Class menerapkannya dengan `implements` dan boleh mengimplementasikan lebih dari satu interface. Semua method interface yang diimplementasikan wajib `public`.

Perbedaan intinya: abstract class untuk hubungan **is-a** dengan template umum dan hanya bisa di-`extends` satu kali; interface untuk **kemampuan tambahan** dan bisa di-`implements` banyak sekaligus. Satu class boleh memakai keduanya: `class Burung extends Hewan implements Terbang`.

## 7. Relasi Antarobjek — Object Tidak Bekerja Sendiri

Dalam program nyata, object saling berhubungan. Tiga bentuk hubungan yang perlu dibedakan:

- **Association** (uses-a): object memakai object lain, misalnya Mahasiswa mengambil MataKuliah. Keduanya tetap mandiri.
- **Aggregation** (has-a lemah): object pemilik menampung bagian yang sudah dibuat di luar, misalnya KelasPraktikum menerima daftar Mahasiswa. Bagian tetap bisa hidup sendiri.
- **Composition** (has-a kuat): object bagian dibuat langsung di dalam pemilik, misalnya Gedung membuat RuangKelas di constructor-nya. Bagian bergantung pada pemilik.

Dalam UML: association = garis biasa, aggregation = diamond kosong, composition = diamond hitam.

## 8. Error Handling — Program Tetap Jalan

Kesalahan program dibagi tiga: **syntax error** (salah penulisan, terdeteksi sebelum jalan), **runtime error** (exception saat program berjalan), dan **logical error** (program jalan tetapi hasilnya salah).

Blok `try` membungkus kode berisiko, `catch` menangani exception agar program tidak berhenti mendadak, dan `finally` selalu dijalankan, biasanya untuk menutup resource. Keyword `throw` melempar exception secara manual untuk validasi, sedangkan `throws` mendeklarasikan bahwa sebuah method mungkin melempar exception tertentu.

## 9. Java I/O — Input dan Simpan Data

`Scanner` membaca input keyboard dengan `nextLine()`, `next()`, `nextInt()`, atau `nextDouble()`. Jebakan klasik: setelah `nextInt()`, karakter enter masih tersisa, sehingga `nextLine()` berikutnya terbaca kosong. Solusinya tambahkan satu `nextLine()` untuk membersihkan buffer.

Untuk menyimpan data, gunakan `FileWriter` dan `PrintWriter`. Tambahkan argumen `true` pada `new FileWriter("file.txt", true)` agar data baru ditambahkan tanpa menghapus isi lama. Untuk membaca file, gunakan `File` dan `Scanner`, lalu panggil `.close()` setelah selesai. Operasi file wajib ditangani dengan `try-catch` atau `throws`.

## 10. Tabel Pembeda Cepat

| Pasangan | Pembeda inti |
|---|---|
| Overloading vs Overriding | Overloading: satu class, parameter beda, compile-time. Overriding: superclass-subclass, signature sama, runtime. |
| Abstract class vs Interface | Abstract: template is-a, punya atribut/constructor, extends satu. Interface: kontrak kemampuan, implements banyak, method public. |
| Association vs Aggregation vs Composition | Uses-a vs has-a lemah vs has-a kuat. Bagian mandiri, dibuat di luar, atau dibuat di dalam pemilik. |
| `throw` vs `throws` | `throw` melempar exception di dalam kode; `throws` mendeklarasikan potensi exception pada method. |
| `public` vs `private` vs `protected` | Semua tempat vs class sendiri vs package/subclass. |

## 11. Alur Berpikir Saat Mengerjakan Soal

1. Tentukan dulu entitas dan datanya: class apa saja yang dibutuhkan.
2. Tentukan perilaku tiap class: method apa yang mengolah data.
3. Lindungi data dengan `private` dan validasi di setter.
4. Jika ada kemiripan kuat dan hubungan is-a, gunakan inheritance.
5. Jika butuh banyak bentuk perilaku, gunakan overriding dan referensi superclass.
6. Jika butuh template atau kontrak, pilih abstract class atau interface.
7. Jika antar object saling memakai atau memiliki, pilih association, aggregation, atau composition.
8. Terakhir, pikirkan input, validasi, dan kemungkinan error.

Inti seluruh modul: **data dijaga, perilaku diwariskan atau dibentuk ulang, object dihubungkan dengan tepat, dan error ditangani dengan tenang.**
