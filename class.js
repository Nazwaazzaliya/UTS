class Karyawan {
    constructor(nama, jabatan,gaji) {
        this.nama = nama;
        this.jabatan = jabatan;
        this.gaji = gaji;
    }

getInformation() {
    return `nama karyawan adalah ${this.nama}, dengan jabatan ${this.jabatan} memiliki gaji ${this.gaji}`
}
getHistoryOccupation() {
    this.occupations = ["Ojol","Reelawan","Komisaris"];
        return this.occupations;
}
}

const Karyawan1 = new Karyawan("Nazwa","Manager","1500000000")
console.log(Karyawan1.getInformation());
console.log(Karyawan1.getHistoryOccupation()); 