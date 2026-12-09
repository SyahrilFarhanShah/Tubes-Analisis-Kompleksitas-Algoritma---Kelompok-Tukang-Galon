// =====================================================================
//  TUGAS BESAR ANALISIS KOMPLEKSITAS ALGORITMA
//  Studi Kasus: Pengurutan Data Transaksi E-Commerce (Kolom: Sales)
//  Algoritma  : Quick Sort (Iteratif vs Rekursif) - Tanpa Array.sort()
// =====================================================================

const UKURAN_N = [100, 500, 1000, 2000, 3500];
const ULANG = 100; // Diulang 100x agar terdeteksi akurat oleh timer browser

let DATASET_TRANSAKSI = [];

// Isi awal dengan 3.500 data transaksi acak agar langsung siap pakai
// (akan otomatis tertimpa oleh data CSV asli saat muatDatasetCSV() selesai)
(function inisialisasiAwal() {
  DATASET_TRANSAKSI = new Array(3500);
  for (let i = 0; i < 3500; i++) {
    DATASET_TRANSAKSI[i] = {
      orderId: String(10001 + i),
      category: "E-Commerce",
      productName: "Produk #" + (i + 1),
      sales: Math.round((264.1 + Math.random() * 398220) * 100) / 100
    };
  }
})();

function salinData(sumber, jumlah) {
  const batas = jumlah < sumber.length ? jumlah : sumber.length;
  const hasil = new Array(batas);
  for (let i = 0; i < batas; i++) {
    hasil[i] = {
      orderId: sumber[i].orderId,
      productName: sumber[i].productName,
      category: sumber[i].category,
      sales: sumber[i].sales
    };
  }
  return hasil;
}

function partition(arr, low, high, order) {
  const pivot = arr[high].sales;
  let i = low - 1;

  for (let j = low; j < high; j++) {
    const kondisi = order === "asc"
      ? arr[j].sales <= pivot
      : arr[j].sales >= pivot;

    if (kondisi) {
      i++;
      const temp = arr[i];
      arr[i] = arr[j];
      arr[j] = temp;
    }
  }

  const temp = arr[i + 1];
  arr[i + 1] = arr[high];
  arr[high] = temp;

  return i + 1;
}

// 1. Versi ITERATIF (Explicit Stack)
function versiIteratif(data, order = "asc") {
  const n = data.length;
  if (n <= 1) return data;

  const stack = new Array(n * 2);
  let top = -1;

  stack[++top] = 0;
  stack[++top] = n - 1;

  while (top >= 0) {
    const high = stack[top--];
    const low = stack[top--];

    const p = partition(data, low, high, order);

    if (p - 1 > low) {
      stack[++top] = low;
      stack[++top] = p - 1;
    }

    if (p + 1 < high) {
      stack[++top] = p + 1;
      stack[++top] = high;
    }
  }

  return data;
}

// 2. Versi REKURSIF
function versiRekursif(data, order = "asc", low = 0, high = data.length - 1) {
  if (low >= high) return data;

  const p = partition(data, low, high, order);
  versiRekursif(data, order, low, p - 1);
  versiRekursif(data, order, p + 1, high);

  return data;
}

function parseCSVTransaksi(csvText, maksBaris = 3500) {
  const baris = csvText.split(/\r?\n/);
  const hasil = [];

  for (let i = 1; i < baris.length && hasil.length < maksBaris; i++) {
    const line = baris[i].trim();
    if (!line) continue;

    const kolom = line.split(",");
    if (kolom.length >= 12) {
      const nilaiSales = parseFloat(kolom[11]);
      if (!isNaN(nilaiSales)) {
        hasil[hasil.length] = {
          orderId: kolom[0],
          category: kolom[5],
          productName: kolom[7],
          sales: nilaiSales
        };
      }
    }
  }
  return hasil;
}

async function muatDatasetCSV() {
  try {
    const res = await fetch("../Ecommerce_Sales_Data_2024_2025.csv");
    if (!res.ok) throw new Error("CSV tidak ditemukan");
    const teks = await res.text();
    const parsed = parseCSVTransaksi(teks, 3500);
    if (parsed.length > 0) {
      DATASET_TRANSAKSI = parsed;
      return { sumber: "File CSV asli", jumlah: DATASET_TRANSAKSI.length };
    }
    throw new Error("CSV kosong");
  } catch (err) {
    return {
      sumber: "Data simulasi terkalibrasi (pilih file CSV manual di atas untuk memuat CSV lokal)",
      jumlah: DATASET_TRANSAKSI.length
    };
  }
}

function buatData(n, skenario = "acak") {
  const data = salinData(DATASET_TRANSAKSI, n);
  if (skenario === "terurut") {
    versiIteratif(data, "asc");
  }
  return data;
}