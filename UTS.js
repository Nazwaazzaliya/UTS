// Parent Class
class Cuti {
    constructor(nama, maxKuota) {
        this.nama = nama;
        this.maxKuota = maxKuota;
    }

    ajukan(hari) {
        if (hari > this.maxKuota) {
            return `Ditolak: Kuota tidak cukup untuk ${this.nama}`;
        }
        return `Diterima: ${this.nama} selama ${hari} hari`;
    }
}

// Child Classes
class CutiTahunan extends Cuti {
    constructor() {
        super("Cuti Tahunan", 12);
    }
}

class CutiSakit extends Cuti {
    constructor() {
        super("Cuti Sakit", 2);
    }
}

class CutiMelahirkan extends Cuti {
    constructor() {
        super("Cuti Melahirkan", 90);
    }
}

// Contoh penggunaan
const tahunan = new CutiTahunan();
const sakit = new CutiSakit();
const melahirkan = new CutiMelahirkan();

console.log(tahunan.ajukan(5));
console.log(sakit.ajukan(3));
console.log(melahirkan.ajukan(90));
