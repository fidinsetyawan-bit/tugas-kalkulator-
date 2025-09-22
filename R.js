// --- File JavaScript untuk Kalkulator ---

// Untuk menyimpan referensi ke layar display agar tidak perlu dicari berulang-ulang. Ini lebih efisien.
const display = document.getElementById("display");


function appendValue(value) {
    // Menambahkan nilai baru ke teks yang sudah ada di layar
    display.value += value;
}

function appendValue(value) {
    const currentValue = display.value;
    const lastChar = currentValue[currentValue.length - 1];
    const operators = ['+', '-', '*', '/'];

    // --- LOGIKA BARU DITAMBAHKAN DI SINI ---
    // Cek jika nilai yang ingin ditambahkan adalah operator
    if (operators.includes(value)) {
        // DAN karakter terakhir juga merupakan operator
        if (operators.includes(lastChar)) {
            // Ganti operator terakhir dengan yang baru (misal: '9+' menjadi '9-')
            display.value = currentValue.slice(0, -1) + value;
            return; // Hentikan fungsi agar tidak menambahkan operator lagi di bawah
        }
    }
    
    // Jika kondisinya tidak terpenuhi, tambahkan nilai seperti biasa
    display.value += value;
}
/**
 * Fungsi ini dipanggil saat tombol 'C' (Clear) ditekan.
 * Tujuannya adalah untuk membersihkan atau mengosongkan layar.
 */
function clearDisplay() {
    // Mengatur nilai layar menjadi string kosong
    display.value = "";
}

/**
 * Fungsi ini dipanggil saat tombol '=' (Sama Dengan) ditekan.
 * Tujuannya adalah untuk menghitung ekspresi matematika yang ada di layar.
 */
function calculate() {
    try {
        // eval() adalah fungsi bawaan JavaScript yang bisa menghitung string matematika.
        // Contoh: jika display.value adalah "5*2+1", eval() akan menghasilkan 11.
        const result = eval(display.value);
        
        // Menampilkan hasil perhitungan di layar.
        display.value = result;
    } catch (error) {
        // Jika terjadi error saat perhitungan (misal: "5++2" atau "7/0"),
        // maka tampilkan pesan "Error" di layar.
        display.value = "Error";
    }
}
