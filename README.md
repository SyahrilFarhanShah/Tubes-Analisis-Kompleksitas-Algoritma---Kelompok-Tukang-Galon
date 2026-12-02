# Pengelola toko online membutuhkan fitur pengurutan ribuan catatan transaksi penjualan dari nilai tertinggi ke terendah (descending) maupun sebaliknya (ascending) untuk mengevaluasi performa penjualan produk tanpa menggunakan fungsi sort()/sorted() bawaan dengan Quick Sort Iteratif vs Rekursif

> Tugas Besar Analisis Kompleksitas Algoritma · Kelas SS1SE-08-REG-01 · Gasal 2025/2026
> Nomor studi kasus (Bank Referensi Tubes): 10. Quick Sort

## 1. Judul
Pengelola toko online membutuhkan fitur pengurutan ribuan catatan transaksi penjualan dari nilai tertinggi ke terendah (descending) maupun sebaliknya (ascending) untuk mengevaluasi performa penjualan produk tanpa menggunakan fungsi sort()/sorted() bawaan dengan Quick Sort Iteratif vs Rekursif

## 2. Anggota Kelompok

|       NIM    | Nama Lengkap          | Kontribusi |
| --- | --- | --- |
| 108082500022 | Ferdinan Hoyono       | - |
| 108082500028 | Keren Samuel Saapang  | - |
| 108082500002 | Riyan Dwi Cahyadi     | - |
| 108082530004 | Syahril Farhan Shah   | - |

## 3. Deskripsi Studi Kasus
Kami akan membangun aplikasi berbasis web yang mengimplementasikan algoritma Quick Sort versi iteratif dan rekursif secara manual untuk mengurutkan 3.500 data transaksi e-commerce berdasarkan nilai penjualan (Sales) secara ascending maupun descending. Melalui antarmuka aplikasi, pengguna dapat memilih variasi ukuran masukan ($n$), menjalankan pengurutan tanpa fungsi sort() bawaan, serta melihat tabel hasil dan waktu eksekusi murni (running time) masing-masing algoritma dalam milidetik. Program ini bertujuan memvalidasi kesesuaian antara analisis kompleksitas asimtotik di atas kertas dengan performa empiris kedua versi algoritma pada dataset nyata.

## 4. Deskripsi Dua Algoritma
### 4.1 Versi Iteratif
Penjelasan singkat + potongan kode/pseudocode.

### 4.2 Versi Rekursif
Penjelasan singkat + potongan kode/pseudocode. Sebutkan **base case** dan **recursive case**.

### 4.3 Alasan Pemilihan
Quick Sort dipilih karena memiliki kompleksitas waktu rata-rata Theta(n log n) yang efisien untuk mengurutkan ribuan catatan transaksi secara in-place tanpa memerlukan alokasi array tambahan sebesar O(n) seperti pada Merge Sort. Karakteristik dataset ecommerce yang berjumlah 3.500 baris acak dengan tingkat keunikan nilai Sales tinggi (2.377 nilai unik) sangat mendukung pembagian partisi yang seimbang sehingga algoritma bekerja optimal pada kasus rata-ratanya. Selain itu, sifat alami Quick Sort yang berbasis rekursi menjadikannya ideal untuk membandingkan overhead manajemen call stack pada versi rekursif terhadap penggunaan explicit stack pada versi iteratif.

## 5. Cara Menjalankan Aplikasi
```bash
# contoh untuk HTML/JS murni
git clone https://github.com/[username]/[nama-repo].git
cd [nama-repo]/src
# buka index.html di browser (atau pakai ekstensi Live Server di VS Code)
```
Tuliskan juga kebutuhan instalasi jika memakai Flask, Django, Node.js, dan lain-lain.

## 6. Screenshot Aplikasi
Simpan gambar di folder `screenshots/`, lalu tampilkan:

![Tampilan utama](screenshots/tampilan-utama.png)
![Hasil pengukuran](screenshots/hasil-pengukuran.png)

## 7. Grafik Perbandingan Running Time
![Grafik running time](screenshots/grafik-running-time.png)

| n (ukuran masukan) | Iteratif (ms) | Rekursif (ms) |
|---|---|---|
| | | |

Jelaskan cara mengukur: fungsi yang dipakai (misalnya `performance.now()` / `time.perf_counter()`), berapa kali diulang, dan bahwa yang diukur **hanya proses algoritma**, bukan tampilan.

## 8. Tabel Kelas Kompleksitas
| Versi | Relasi / Hitungan | Best case | Worst case | Average case | Kelas |
|---|---|---|---|---|---|
| Iteratif | T(n) = … | | | | O(…) |
| Rekursif | T(n) = … | | | | O(…) |

Tuliskan langkah perhitungannya (aturan penjumlahan untuk iteratif, metode substitusi untuk rekursif).

## 9. Analisis Perbandingan
Bandingkan hasil grafik dengan hasil perhitungan:
- Apakah bentuk grafik sesuai dengan kelas kompleksitas?
- Versi mana yang lebih cepat dan kenapa? (overhead pemanggilan fungsi, stack, dll.)
- Kapan sebaiknya memakai versi iteratif atau rekursif?

## 10. Referensi
1. Levitin, A. *Introduction to the Design and Analysis of Algorithms*, 3rd ed.
2. Neapolitan, R. *Foundations of Algorithms*, 5th ed.
3. [Sumber dataset]
4. [Sumber lain]
