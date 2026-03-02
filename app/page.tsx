"use client";

import { useState } from "react";
// Pastikan anda sudah membuat file lib/crypto-utils.ts dengan kode sebelumnya
import { vigenere, affine, playfair, hill, enigma } from "@/lib/crypto-utils";

export default function CryptoPage() {
  const [inputText, setInputText] = useState("");
  const [key, setKey] = useState("");
  const [method, setMethod] = useState("vigenere");
  const [result, setResult] = useState("");
  const [isDecrypt, setIsDecrypt] = useState(false);

  // Fungsi Utama untuk Memproses Enkripsi/Dekripsi
  const handleProcess = (decryptMode: boolean) => {
    setIsDecrypt(decryptMode);
    let output = "";

    try {
      switch (method) {
        case "vigenere":
          output = vigenere(inputText, key, decryptMode);
          break;
        case "affine":
          // Menggunakan parameter default a=5, b=8 sesuai contoh laporan
          output = affine(inputText, 5, 8, decryptMode);
          break;
        case "playfair":
          output = playfair(inputText, key, decryptMode);
          break;
        case "hill":
          // Masukkan kunci matriks 2x2 dipisahkan spasi, cth: "3 3 2 5"
          output = hill(inputText, key, decryptMode);
          break;
        case "enigma":
          // Enigma bersifat simetris (enkripsi = dekripsi)
          output = enigma(inputText);
          break;
        default:
          output = "Metode tidak dikenal";
      }
      setResult(output);
    } catch (error) {
      setResult("Error: Periksa format input atau kunci Anda!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header Laporan */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400 mb-2">
            Kalkulator Kriptografi Klasik
          </h1>
          <p className="text-slate-400">Tugas Proyek Semester Genap 2025/2026</p>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl">
          <div className="grid gap-6">
            
            {/* Pemilihan Metode */}
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Pilih Algoritma</label>
              <select 
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="vigenere">Vigenere Cipher (Standard 26)</option>
                <option value="affine">Affine Cipher (a=5, b=8)</option>
                <option value="playfair">Playfair Cipher</option>
                <option value="hill">Hill Cipher (Matrix 2x2)</option>
                <option value="enigma">Enigma Cipher (Rotor Simulation)</option>
              </select>
            </div>

            {/* Input Teks */}
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">Plainteks / Cipherteks</label>
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Masukkan pesan di sini..."
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 h-32 focus:ring-2 focus:ring-blue-500 outline-none resize-none transition-all"
              />
            </div>

            {/* Input Kunci */}
            <div>
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Kata Kunci (Key) 
                <span className="text-xs text-slate-500 ml-2">
                  {method === 'hill' ? '*Gunakan 4 angka spasi (cth: 3 3 2 5)' : '*Gunakan huruf'}
                </span>
              </label>
              <input 
                type="text"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder={method === 'hill' ? "3 3 2 5" : "KUNCIRAHASIA"}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              />
            </div>

            {/* Tombol Aksi */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <button 
                onClick={() => handleProcess(false)}
                className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg shadow-lg transform active:scale-95 transition-all"
              >
                ENKRIPSI
              </button>
              <button 
                onClick={() => handleProcess(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-lg shadow-lg transform active:scale-95 transition-all"
              >
                DEKRIPSI
              </button>
            </div>

            {/* Hasil Akhir */}
            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-medium text-slate-400">Hasil Akhir ({isDecrypt ? 'Dekripsi' : 'Enkripsi'}):</label>
                <button 
                  onClick={() => navigator.clipboard.writeText(result)}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Salin Hasil
                </button>
              </div>
              <div className="w-full bg-black border border-blue-900/50 rounded-lg p-6 min-h-[100px] break-all">
                <p className="text-2xl font-mono font-bold text-blue-400 tracking-widest leading-relaxed">
                  {result || "MENUNGGU INPUT..."}
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Footer Identitas untuk Laporan */}
        <footer className="mt-12 text-center text-slate-500 text-sm">
          <p>Dibuat oleh: Saiful Mustofa - 21120123130049</p>
          <p>© 2026 Tugas Proyek Kriptografi Klasik</p>
        </footer>
      </div>
    </div>
  );
}