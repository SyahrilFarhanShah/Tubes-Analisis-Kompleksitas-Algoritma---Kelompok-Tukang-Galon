# Tugas Besar Analisis Kompleksitas Algoritma
## Perbandingan Efisiensi Algoritma Quick Sort (Iteratif vs Rekursif) pada Pengurutan Data Transaksi E-Commerce

---

### 1. Identitas Kelompok
* **Mata Kuliah:** Analisis Kompleksitas Algoritma
* **Studi Kasus:** Pengurutan Data Transaksi Penjualan E-Commerce Berdasarkan Nilai Penjualan (`Sales`)
* **Algoritma:** Quick Sort (Skema Partisi Lomuto — Versi Iteratif vs Versi Rekursif)
* **Anggota Kelompok:**
  1. [Nama Anggota 1] — [NIM Anggota 1]
  2. [Nama Anggota 2] — [NIM Anggota 2]
  3. [Nama Anggota 3] — [NIM Anggota 3]

---

### 2. Deskripsi Studi Kasus & Dataset
Dalam sistem e-commerce berskala besar, proses pengurutan (*sorting*) ribuan catatan transaksi berdasarkan nilai penjualan (`Sales`) merupakan operasi fundamental untuk menyusun laporan pendapatan, mengidentifikasi transaksi bernilai tertinggi (*top sales*), maupun menganalisis performa produk.

* **Sumber Dataset:** `Ecommerce_Sales_Data_2024_2025.csv` (dikonversi menjadi modul array objek JavaScript `src/dataset.js`).
* **Jumlah Data:** 3.500 baris transaksi.
* **Atribut yang Digunakan:** `orderId`, `productName`, `category`, dan `sales` (kunci utama pengurutan).
* **Variasi Ukuran Masukan ($n$):** $100, 500, 1.000, 2.000,$ dan $3.500$ transaksi.
* **Skenario Pengujian:**
  1. **Data Asli / Acak (*Average Case*):** Mengukur performa algoritma pada kondisi data transaksi normal.
  2. **Data Sudah Terurut (*Worst Case*):** Menguji perilaku algoritma ketika pivot selalu memilih elemen ekstrem (terbesar/terkecil).

---

### 3. Struktur Direktori Proyek
```text
├── src/
│   ├── index.html       # Antarmuka web pengujian, grafik perbandingan, & preview hasil
│   ├── algoritma.js     # Implementasi manual Quick Sort Iteratif & Rekursif
│   └── dataset.js       # Dataset 3.500 transaksi e-commerce (RAW_CSV_DATA)
├── screenshots/
│   └── hasil_uji.png    # Tangkapan layar hasil running time & grafik perbandingan
└── README.md            # Laporan lengkap analisis kompleksitas algoritma
```

---

### 4. Pseudocode Algoritma

#### A. Fungsi Partisi (Skema Lomuto)
Fungsi ini membagi subarray menjadi dua bagian berdasarkan elemen *pivot* (`arr[high].sales`) untuk arah pengurutan *ascending* maupun *descending*.
```text
FUNCTION Partition(arr, low, high, order)
    pivot ← arr[high].sales
    i ← low - 1

    FOR j ← low TO high - 1 DO
        IF (order = "asc" AND arr[j].sales <= pivot) OR 
           (order = "desc" AND arr[j].sales >= pivot) THEN
            i ← i + 1
            SWAP(arr[i], arr[j])
        END IF
    END FOR

    SWAP(arr[i + 1], arr[high])
    RETURN i + 1
END FUNCTION
```

#### B. Quick Sort Versi Iteratif (Explicit Stack)
Menggantikan pemanggilan fungsi rekursif dengan struktur data tumpukan (*stack*) manual untuk menyimpan batas indeks `low` dan `high` dari setiap partisi yang belum diproses.
```text
FUNCTION QuickSortIteratif(data, order)
    n ← LENGTH(data)
    IF n <= 1 THEN RETURN data END IF

    CREATE stack[0 .. 2n - 1]
    top ← -1

    PUSH(stack, top, 0)
    PUSH(stack, top, n - 1)

    WHILE top >= 0 DO
        high ← POP(stack, top)
        low ← POP(stack, top)

        p ← Partition(data, low, high, order)

        IF p - 1 > low THEN
            PUSH(stack, top, low)
            PUSH(stack, top, p - 1)
        END IF

        IF p + 1 < high THEN
            PUSH(stack, top, p + 1)
            PUSH(stack, top, high)
        END IF
    END WHILE

    RETURN data
END FUNCTION
```

#### C. Quick Sort Versi Rekursif
Memecah masalah pengurutan secara *divide and conquer* dengan memanggil dirinya sendiri untuk sub-array sebelah kiri dan kanan dari indeks pivot `p`.
```text
FUNCTION QuickSortRekursif(data, order, low, high)
    IF low >= high THEN
        RETURN data
    END IF

    p ← Partition(data, low, high, order)
    QuickSortRekursif(data, order, low, p - 1)
    QuickSortRekursif(data, order, p + 1, high)

    RETURN data
END FUNCTION
```

---

### 5. Analisis Kompleksitas Teoretis

#### A. Kompleksitas Waktu (*Time Complexity*)
Pada setiap pemanggilan fungsi `Partition` dengan panjang array $n$, perulangan berjalan sebanyak $n - 1$ kali sehingga membutuhkan waktu $\Theta(n)$.

1. **Kasus Terbaik (*Best Case*) & Kasus Rata-Rata (*Average Case*):**
   Terjadi ketika pivot membagi array menjadi dua sub-array yang relatif seimbang. Relasi rekurensinya adalah:
   $$T(n) = 2T\left(\frac{n}{2}\right) + \Theta(n)$$
   Berdasarkan **Master Theorem** (Kasus 2 dengan $a = 2, b = 2, f(n) = \Theta(n)$), diperoleh:
   $$T(n) = \Theta(n \log n)$$
   Berlaku baik untuk **versi iteratif** maupun **versi rekursif**.

2. **Kasus Terburuk (*Worst Case*):**
   Terjadi ketika data sudah terurut (naik atau turun) sehingga pivot selalu menjadi elemen ekstrem dan menghasilkan partisi tidak seimbang berukuran $n - 1$ dan $0$. Relasi rekurensinya adalah:
   $$T(n) = T(n - 1) + \Theta(n)$$
   Dengan penjabaran deret aritmetika $\sum_{k=1}^{n} k = \frac{n(n+1)}{2}$, diperoleh:
   $$T(n) = O(n^2)$$

#### B. Kompleksitas Ruang (*Space Complexity*)
* **Quick Sort Iteratif:** Menggunakan array `stack` eksplisit berukuran $2n$ di memori *heap*, sehingga memiliki kompleksitas ruang tambahan **$O(n)$** (namun aman dari batas kedalaman *call stack* browser).
* **Quick Sort Rekursif:** Menggunakan *call stack* sistem untuk menyimpan *activation record* setiap pemanggilan fungsi:
  * *Average Case:* Kedalaman pohon rekursi sebesar $\log_2 n$, sehingga kompleksitas ruangnya **$O(\log n)$**.
  * *Worst Case:* Kedalaman rekursi mencapai $n$ tingkat, sehingga kompleksitas ruangnya **$O(n)$** dan berisiko memicu `RangeError: Maximum call stack size exceeded` pada ukuran $n$ yang sangat besar.

---

### 6. Metodologi Pengujian Empiris
1. **Isolasi Data (*In-Place Fairness*):** Karena Quick Sort bekerja secara *in-place*, array dataset disalin ulang (`salinData`) sebelum setiap eksekusi agar kedua algoritma selalu menerima susunan input yang identik.
2. **Presisi Pengukuran:** Waktu eksekusi diukur murni menggunakan `performance.now()` (tidak termasuk waktu penyalinan data maupun rendering DOM).
3. **Stabilisasi Hasil:** Setiap ukuran $n$ dijalankan sebanyak **100 kali pengulangan** (`ULANG = 100`) untuk masing-masing algoritma, kemudian dihitung nilai rata-rata (*mean*) dalam satuan milidetik (`ms`) guna meminimalkan fluktuasi *garbage collection* maupun optimasi JIT *engine* browser.
4. **Verifikasi Kebenaran:** Setiap hasil pengurutan versi iteratif dan rekursif divalidasi secara otomatis elemen demi elemen (`verifikasiSama`) untuk memastikan keluaran identik.

---

### 7. Hasil Pengukuran & Grafik Perbandingan Running Time

#### Tabel Running Time (Skenario Data Acak / *Average Case* — Descending)

| n (ukuran masukan) | Iteratif (ms) | Rekursif (ms) | Selisih (ms) | Algoritma Lebih Cepat |
| :---: | :---: | :---: | :---: | :---: |
| **100** | 0.0020 | 0.0040 | 0.0020 | Iteratif |
| **500** | 0.0160 | 0.0140 | 0.0020 | Rekursif |
| **1.000** | 0.0240 | 0.0240 | 0.0000 | Seimbang |
| **2.000** | 0.0450 | 0.0590 | 0.0140 | Iteratif |
| **3.500** | 0.1670 | 0.1840 | 0.0170 | Iteratif |

#### Dokumentasi Tampilan Aplikasi & Grafik
![Grafik Perbandingan Running Time Quick Sort](screenshots/hasil_uji.png)

*(Catatan: Simpan tangkapan layar aplikasi ke dalam folder `screenshots/hasil_uji.png` agar gambar tampil otomatis di GitHub).*

---

### 8. Analisis & Pembahasan Hasil Pengujian
1. **Kesesuaian Kurva Empiris dengan Teori:**
   Berdasarkan grafik perbandingan *running time*, kenaikan waktu eksekusi dari $n = 100$ hingga $n = 3.500$ mengikuti pola pertumbuhan linear-logaritmik $\Theta(n \log n)$. Saat ukuran masukan diperbesar $35\times$ (dari $100$ ke $3.500$), waktu eksekusi meningkat dari $0.0020\text{ ms}$ menjadi $0.1670\text{ ms}$, jauh lebih efisien dibandingkan pertumbuhan kuadratik $O(n^2)$ yang secara teoretis akan meningkat sekitar $35^2 = 1.225\times$.
2. **Perbandingan Performa Iteratif vs Rekursif:**
   * Pada ukuran masukan kecil ($n = 100$ hingga $n = 1.000$), selisih waktu eksekusi kedua pendekatan sangat tipis ($0.0000 - 0.0020\text{ ms}$) karena manajemen *call stack* modern pada mesin JavaScript V8 masih sangat ringan.
   * Pada ukuran masukan yang lebih besar ($n = 2.000$ dan $n = 3.500$), **Quick Sort Iteratif terbukti lebih cepat** ($0.0450\text{ ms}$ vs $0.0590\text{ ms}$ pada $n=2.000$, dan $0.1670\text{ ms}$ vs $0.1840\text{ ms}$ pada $n=3.500$). Hal ini disebabkan oleh eliminasi *overhead* pembuatan dan penghapusan *stack frame* fungsi berulang kali pada versi rekursif, yang digantikan oleh operasi indeks array sederhana (`stack[++top]`) pada versi iteratif.
3. **Stabilitas Memori pada Kasus Terburuk (*Worst Case*):**
   Pada skenario *worst case* (data sudah terurut), versi iteratif tetap dapat menyelesaikan pengurutan tanpa kendala memori karena menggunakan array *heap*, sedangkan versi rekursif memiliki risiko mengalami *Stack Overflow* jika ukuran $n$ diperbesar melampaui batas kedalaman *call stack* browser.

---

### 9. Cara Menjalankan Aplikasi
1. Clone atau unduh repositori ini ke komputer lokal:
   ```bash
   git clone <url-repositori-github>
   ```
2. Masuk ke direktori proyek dan buka file `src/index.html` langsung menggunakan peramban web modern (Google Chrome, Microsoft Edge, atau Firefox) atau melalui ekstensi **Live Server** di VS Code.
3. Pilih **Arah Pengurutan** (`Descending` atau `Ascending`) serta **Skenario Input Dataset**, lalu klik tombol **Jalankan Pengukuran**.
4. Tabel waktu eksekusi, grafik perbandingan, serta pratinjau 10 data transaksi teratas akan ditampilkan secara otomatis.

---

### 10. Kesimpulan
1. Baik **Quick Sort Iteratif** maupun **Quick Sort Rekursif** memiliki kelas kompleksitas waktu asimtotik yang sama, yakni $\Theta(n \log n)$ pada kasus rata-rata dan $O(n^2)$ pada kasus terburuk.
2. Secara empiris pada dataset 3.500 transaksi e-commerce, **pendekatan iteratif memberikan waktu eksekusi yang lebih cepat dan stabil pada skala data besar** dibandingkan pendekatan rekursif karena terhindar dari *overhead* pemanggilan fungsi berulang dan risiko *call stack overflow*.