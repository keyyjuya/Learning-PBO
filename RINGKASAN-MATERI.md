# Ringkasan Materi PBO — Modul 1–8

Catatan padat berisi poin-poin penting tiap modul. Untuk penjelasan lengkap, buka halaman materi di aplikasi.

## Modul 1 — Pengenalan Java dan Dasar Pemrograman

- Java memakai prinsip *Write Once, Run Anywhere*: source code dikompilasi menjadi bytecode, lalu dijalankan oleh JVM.
- Tipe data dasar: `int`, `double`, `char`, `boolean`, dan `String`. Keyword `final` membuat nilai menjadi konstanta.
- Operator: aritmatika, assignment, perbandingan, logika (`&&`, `||`, `!`), increment/decrement, dan ternary (`kondisi ? benar : salah`).
- Percabangan memakai `if`, `if-else`, dan `if-else if`.
- Array memiliki indeks `0` sampai `length - 1`; gunakan perulangan `for (int i = 0; i < arr.length; i++)`.
- Pembagian dua bilangan bulat membuang desimal: `10 / 3` menghasilkan `3`.

## Modul 2 — Konsep Dasar PBO

- Enam karakteristik OOP: abstraksi, enkapsulasi, pewarisan, polymorphism, reusability, dan komunikasi antarobjek.
- `class` adalah cetak biru; `object` adalah hasil instansiasi dengan keyword `new`.
- `field` menyimpan data, `method` mendefinisikan perilaku.
- Keyword `this` merujuk object aktif, umumnya untuk membedakan field dan parameter bernama sama.
- Constructor bernama sama dengan class, tidak punya return type, dan bisa di-overload.
- Constructor default hanya tersedia jika class belum punya constructor lain.

## Modul 3 — Enkapsulasi dan Access Modifier

- Enkapsulasi membungkus data dan method, serta membatasi akses langsung ke atribut.
- Atribut sebaiknya `private`, diakses melalui getter (membaca) dan setter (mengubah).
- Access modifier: `public` (semua), `private` (class sendiri), `protected` (package/subclass), default (package).
- Validasi data ditempatkan di setter, misalnya semester harus lebih dari 0 atau nilai berada di rentang 0–100.

## Modul 4 — Inheritance (Pewarisan)

- `class Anak extends Induk` membuat subclass mewarisi atribut dan method superclass.
- `super(...)` memanggil constructor superclass; `super.method()` memanggil method superclass.
- Multilevel inheritance: `Hewan -> Anjing -> GoldenRetriever`.
- Gunakan inheritance hanya untuk hubungan **is-a**, bukan hubungan **has-a**.
- Jangan mendeklarasikan ulang field yang sudah dimiliki superclass.

## Modul 5 — Polymorphism

- Overloading: satu class, nama method sama, parameter berbeda; ditentukan saat *compile-time*.
- Overriding: subclass menulis ulang method superclass dengan signature sama; ditentukan saat *runtime*.
- Upcasting: menyimpan object subclass ke variabel bertipe superclass.
- Dynamic method dispatch: method yang dijalankan mengikuti object nyata di memori.
- Downcasting harus didahului pengecekan `instanceof` agar tidak terjadi `ClassCastException`.

## Modul 6 — Abstract Class dan Interface

- `abstract class` tidak bisa diinstansiasi langsung, tetapi boleh punya atribut, constructor, method biasa, dan method abstract.
- `interface` adalah kontrak perilaku; diterapkan dengan `implements` dan bisa lebih dari satu.
- Method interface yang diimplementasikan wajib diberi modifier `public`.
- Satu class bisa `extends` satu class sekaligus `implements` banyak interface.
- Gunakan `instanceof` untuk memeriksa kemampuan tertentu sebelum casting.

## Modul 7 — Relasi Antarobjek

- Association (uses-a): garis biasa; kedua object tetap berdiri sendiri.
- Aggregation (has-a lemah): diamond kosong; object bagian dibuat di luar lalu dimasukkan ke pemilik.
- Composition (has-a kuat): diamond hitam; object bagian dibuat di dalam class pemilik dan bergantung padanya.
- Tidak semua relasi class perlu memakai inheritance.

## Modul 8 — Penanganan Kesalahan dan Java I/O

- Tiga jenis kesalahan: syntax error (sebelum jalan), runtime error (exception), dan logical error (hasil salah).
- `try-catch` menangani exception agar program tetap berjalan; `finally` selalu dieksekusi.
- `throw` melempar exception manual; `throws` mendeklarasikan potensi exception pada method.
- Setelah `nextInt()`, tambahkan `nextLine()` untuk membersihkan sisa karakter enter.
- Menulis file: `FileWriter`/`PrintWriter`; mode append memakai `new FileWriter("file.txt", true)`.
- Membaca file: `File` + `Scanner`; tutup resource dengan `.close()`.

## Fokus Persiapan UAS

- Perbedaan overloading dan overriding.
- Penggunaan `super` dan constructor pada inheritance.
- Enkapsulasi disertai validasi di setter.
- Perbedaan aggregation dan composition.
- Perbedaan abstract class dan interface.
- Alur `try-catch-finally`, `throw`/`throws`, serta buffer Scanner.
