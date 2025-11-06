// Parent Class
class Karyawan {
    constructor(nama, gaji) { //property
        this.nama = nama;
        this.gaji = gaji;
    }

    calculateBonus() { //method
        return 0;
    }
}

// Child Class – Karyawan Tetap
class KaryawanTetap extends Karyawan {
    calculateBonus() {
        return this.gaji * 0.10;
    }
}

// Child Class – Karyawan Kontrak
class KaryawanKontrak extends Karyawan {
    calculateBonus() {
        return this.gaji * 0.05;
    }
}

//Untuk membuat objek
const budi = new KaryawanTetap("Budi", 8000000); //object
const sita = new KaryawanKontrak("Sita", 6000000);

//Untuk hitung dan menampilkan bonus
console.log("Bonus Budi:", budi.calculateBonus());
console.log("Bonus Sita:", sita.calculateBonus());

const total = budi.calculateBonus() + sita.calculateBonus();
console.log("Total Bonus", total);
