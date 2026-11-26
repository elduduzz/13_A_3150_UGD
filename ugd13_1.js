// Abstraksi
class PengirimNotifikasi {
    kirim(tujuan, pesan) {
        throw new Error("Method kirim() wajib diimplementasikan!");
    }
}

// Modul tingkat rendah
class EmailNotifier extends PengirimNotifikasi {
    constructor(nama) {
        super();
        this.nama = nama;
    }

    kirim(tujuan, pesan) {
        console.log(`[EMAIL] ${this.nama} -> ${tujuan}: ${pesan}`);
    }
}

class WhatsAppNotifier extends PengirimNotifikasi {
    constructor(nama) {
        super();
        this.nama = nama;
    }

    kirim(tujuan, pesan) {
        console.log(`[WA] ${this.nama} -> ${tujuan}: ${pesan}`);
    }
}

class PagerRusak extends PengirimNotifikasi {
    constructor(nama) {
        super();
        this.nama = nama;
    }
}

// Modul tingkat tinggi
class LayananPesanan {
    constructor(pengirim) {
        LayananPesanan.validasi(pengirim);
        this.pengirim = pengirim;
    }

    static validasi(pengirim) {
        if (!(pengirim instanceof PengirimNotifikasi)) {
            throw new Error("Pengirim harus turunan PengirimNotifikasi!");
        }
    }

    gantiPengirim(pengirimBaru) {
        LayananPesanan.validasi(pengirimBaru);
        this.pengirim = pengirimBaru;
        console.log(`[INFO] Pengirim diganti ke ${pengirimBaru.nama}.`);
    }

    buatPesanan(kodePesanan, tujuan) {
        console.log(`[PESANAN] ${kodePesanan} berhasil dibuat.`);
        this.pengirim.kirim(tujuan, `Pesanan ${kodePesanan} sedang diproses.`);
    }
}

// Skenario pengujian
console.log("=== ORDER NOTIFICATION SERVICE ===");

let layanan;

// Uji 1
try {
    layanan = new LayananPesanan(new EmailNotifier("Email_3150"));
    layanan.buatPesanan("PSN-01", "relitabrsembiring28@mail.com");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

// Uji 2
try {
    layanan.gantiPengirim(new WhatsAppNotifier("WhatsApp_3150"));
    layanan.buatPesanan("PSN-02", "081234567890");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

// Uji 3
try {
    layanan.gantiPengirim(new PagerRusak("Pager_3150"));
    layanan.buatPesanan("PSN-03", "pager-01");
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

// Uji 4
try {
    new LayananPesanan({ kirim() {} });
} catch (error) {
    console.log("[GAGAL] " + error.message);
}
