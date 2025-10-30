class Karyawan {
    constructor(nama, gaji, bonusPersen) {
        this.nama = nama;
        this.gaji = gaji;
        this.bonusPersen = bonusPersen;
    }

    hitungBonus() {
        return this.gaji * this.bonusPersen;
    }
}

// Membuat objek langsung tanpa perlu 2 kelas turunan
const daftarKaryawan = [
    new Karyawan("Budi", 80000000, 0.10), // Karyawan Tetap
    new Karyawan("Sita", 60000000, 0.05)  // Karyawan Kontrak
];

let totalBonus = 0;

daftarKaryawan.forEach(k => {
    const bonus = k.hitungBonus();
    console.log(`${k.nama} mendapatkan bonus: Rp ${bonus.toLocaleString()}`);
    totalBonus += bonus;
});

console.log("Total bonus seluruh karyawan: Rp " + totalBonus.toLocaleString());
