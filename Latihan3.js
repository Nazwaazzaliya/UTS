class Payment {
    process(amount) {
        console.log(`Memproses pembayaran sebesar Rp${amount}`);
    }
}

class CreditCardPayment extends Payment {
    process(amount) {
        console.log(`Membayar Rp${amount} dengan kartu kredit.`);
    }
}

class EwalletPayment extends Payment {
    process(amount) {
        console.log (`Membayar Rp${amount} dengan e-wallet.`);
    }
}

class BankTransferPayment extends Payment {
    process(amount) {
        console.log(`Membayar Rp${amount} lewat transfer bank.`);
    }
}

const creditcard = new CreditCardPayment();
const ewallet = new EwalletPayment();
const bankTransfer = new BankTransferPayment();

creditcard.process(1000000);
ewallet.process(50000);
bankTransfer.process(250000);