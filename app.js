// Fungsi Memuat Logo yang Tersimpan Saat Aplikasi Dibuka
window.onload = function() {
    const logoTersimpan = localStorage.getItem("customLogoKimia");
    if (logoTersimpan) {
        document.getElementById("app-logo").src = logoTersimpan;
    }
};

// Fungsi Mengganti Logo Menggunakan URL Link Gambar
function ubahLogoUrl() {
    const urlBaru = prompt("Masukkan Link/URL Gambar Logo Baru:\n(Contoh: https://nama-situs.com)");
    if (urlBaru && urlBaru.trim() !== "") {
        document.getElementById("app-logo").src = urlBaru;
        localStorage.setItem("customLogoKimia", urlBaru); // Simpan di memori HP/Laptop
        alert("Logo berhasil diperbarui!");
    }
}

// Bank Soal Kuis Pilihan Ganda (Materi A, B, C)
const bankSoal = [
    {
        pertanyaan: "Kuis Materi A: Apa yang dimaksud dengan ilmu kimia berdasarkan kajian utamanya?",
        pilihan: "<br>A. Ilmu tentang makhluk hidup<br>B. Ilmu tentang struktur, susunan, sifat, dan perubahan materi<br>C. Ilmu tentang gaya dan gerak benda<br>D. Ilmu tentang batuan bumi",
        jawabanBenar: "b"
    },
    {
        pertanyaan: "Kuis Materi B: Mengapa ilmu kimia sering dijuluki sebagai 'The Central Science'?",
        pilihan: "<br>A. Karena letaknya di tengah laboratorium<br>B. Karena hanya dipelajari di kelas X<br>C. Karena perannya yang sangat penting dalam menghubungkan berbagai ilmu sains lainnya<br>D. Karena ilmu tertua di dunia",
        jawabanBenar: "c"
    },
    {
        pertanyaan: "Kuis Materi B: Pembuatan obat-obatan dan vaksin merupakan peran ilmu kimia di bidang...",
        pilihan: "<br>A. Pertanian<br>B. Industri Tekstil<br>C. Energi Nuklir<br>D. Kesehatan dan Farmasi",
        jawabanBenar: "d"
    },
    {
        pertanyaan: "Kuis Materi C: Dalam Kurikulum Merdeka, bagaimana kedudukan ilmu kimia?",
        pilihan: "<br>A. Ilmu dasar yang berdiri sendiri tanpa kaitan ilmu lain<br>B. Ilmu dasar yang berkolaborasi dengan Biologi dan Fisika<br>C. Ilmu tambahan yang tidak wajib dipelajari<br>D. Bagian dari ilmu sosial",
        jawabanBenar: "b"
    }
];

let kuisSedangBerjalan = false;
let soalAktif = null;

const aiDatabase = [
    {
        keywords: ["apa itu kimia", "kajian", "ilmu kimia", "pengertian"],
        response: "Kajian ilmu kimia itu fokus pada 4 hal utama materi: 1. Struktur, 2. Susunan, 3. Sifat, dan 4. Perubahan materi tersebut. Sederhananya, kimia mempelajari 'resep' pembuat segala benda di alam semesta ini!"
    },
    {
        keywords: ["peranan", "manfaat", "fungsi kimia", "contoh kimia"],
        response: "Peranan kimia sangat luas! Di bidang kesehatan untuk obat, pertanian untuk pupuk, energi untuk baterai HP-mu, hingga kosmetik yang dipakai sehari-hari. Tanpa kimia, teknologi modern tidak akan ada."
    },
    {
        keywords: ["kedudukan", "posisi", "kurikulum merdeka"],
        response: "Kedudukan ilmu kimia adalah 'The Central Science' (Pusatnya Sains). Kimia menjembatani ilmu Fisika dan Biologi. Kamu tidak bisa paham biologi sel atau hukum fisika materi tanpa mengerti interaksi kimianya dulu."
    }
];

function sendMessage() {
    const inputEl = document.getElementById("user-input");
    const chatBox = document.getElementById("chat-box");
    const userText = inputEl.value.trim();

    if (userText === "") return;

    chatBox.innerHTML += `<div class="msg user-msg">${userText}</div>`;
    inputEl.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;

    setTimeout(() => {
        const botReply = generateAIResponse(userText);
        chatBox.innerHTML += `<div class="msg bot-msg">${botReply}</div>`;
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 500);
}

function generateAIResponse(query) {
    const cleanQuery = query.toLowerCase().trim();

    if (kuisSedangBerjalan) {
        if (["a", "b", "c", "d"].includes(cleanQuery)) {
            kuisSedangBerjalan = false;
            if (cleanQuery === soalAktif.jawabanBenar) {
                return "🎉 <strong>HEBAT! JAWABANMU BENAR!</strong> Kamu sudah memahami materi ini dengan baik. Ingin coba lagi? Ketik <strong>'kuis'</strong>!";
            } else {
                return `❌ <strong>WADUH, KURANG TEPAT.</strong> Jawaban yang benar adalah <strong>${soalAktif.jawabanBenar.toUpperCase()}</strong>. Jangan menyerah, baca lagi materinya atau ketik <strong>'kuis'</strong> untuk soal yang lain!`;
            }
        } else {
            return "Silakan jawab pertanyaan kuis di atas dengan mengetik huruf pilihanmu saja: <strong>A, B, C, atau D</strong>.";
        }
    }

    if (cleanQuery.includes("kuis") || cleanQuery.includes("soal") || cleanQuery.includes("tes")) {
        kuisSedangBerjalan = true;
        const acakIndex = Math.floor(Math.random() * bankSoal.length);
        soalAktif = bankSoal[acakIndex];
        return `${soalAktif.pertanyaan}<br>${soalAktif.pilihan}<br><br>💡 <em>Ketik huruf jawabannya saja (A/B/C/D) lalu kirim!</em>`;
    }

    for (let item of aiDatabase) {
        for (let keyword of item.keywords) {
            if (cleanQuery.includes(keyword)) {
                return item.response;
            }
        }
    }

    return "Pertanyaan bagus! Mari kita fokus pada materi kita. Kamu bisa tanya tentang 'Kajian Kimia', 'Peranan Kimia', atau 'Kedudukan Kimia'. Atau ketik <strong>'kuis'</strong> untuk mulai latihan soal mandiri!";
}
