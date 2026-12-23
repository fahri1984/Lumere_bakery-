
// ===================================
// 1. MENU NAVIGASI
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const tutupMenuNavigasi = () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu navigasi");
    menuToggle.textContent = "☰";
};

menuToggle.addEventListener("click", () => {
    const opened = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", opened);
    menuToggle.setAttribute("aria-label", opened ? "Tutup menu navigasi" : "Buka menu navigasi");
    menuToggle.textContent = opened ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", tutupMenuNavigasi);
});

document.addEventListener("click", event => {
    if (
        navLinks.classList.contains("active") &&
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        tutupMenuNavigasi();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navLinks.classList.contains("active")) {
        tutupMenuNavigasi();
    }
});


// ===================================
// 2. PENGATURAN WHATSAPP PENJUAL
// ===================================

// Nomor WhatsApp penjual
const nomorWhatsApp = "6285795127559";


// ===================================
// 3. PILIH JUMLAH DAN PESAN PRODUK
// ===================================

const tombolPesan = document.querySelectorAll(".order-btn");
const dialogPesanan = document.getElementById("orderDialog");
const formulirPesanan = document.getElementById("orderForm");
const namaProdukPesanan = document.getElementById("orderProductName");
const namaPembeli = document.getElementById("buyerName");
const labelJumlahPesanan = document.getElementById("orderQuantityLabel");
const jumlahPesanan = document.getElementById("orderQuantity");
const pilihanRasaDonat = document.getElementById("donutFlavorField");
const rasaDonat = document.querySelectorAll('input[name="donutFlavor"]');
const alamatPengantaran = document.getElementById("deliveryAddress");
const metodePembayaran = document.getElementById("paymentMethod");
const totalPesanan = document.getElementById("orderTotal");
const tombolTutupPesanan = document.getElementById("closeOrderDialog");
const tombolBatalPesanan = document.getElementById("cancelOrder");
let produkDipilih = "";
let hargaProdukDipilih = 0;
let satuanProduk = "";

dialogPesanan.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        event.preventDefault();
        dialogPesanan.close();
    }
});

const formatRupiah = (nilai) =>
    new Intl.NumberFormat("id-ID").format(nilai);

const perbaruiTotalPesanan = () => {
    const jumlah = Number(jumlahPesanan.value);
    const total = jumlah * hargaProdukDipilih;

    if (!Number.isSafeInteger(jumlah) || jumlah < 1 || !Number.isSafeInteger(total)) {
        totalPesanan.textContent = "Masukkan jumlah pesanan yang valid.";
        return;
    }

    totalPesanan.textContent = `Total: Rp${formatRupiah(total)}`;
};

tombolPesan.forEach(button => {
    button.addEventListener("click", function () {
        produkDipilih = this.dataset.product;
        hargaProdukDipilih = Number(this.dataset.price);
        satuanProduk = this.dataset.unit || "";
        namaProdukPesanan.textContent = produkDipilih;
        namaPembeli.value = "";
        labelJumlahPesanan.textContent = satuanProduk
            ? `Jumlah ${satuanProduk} yang ingin dipesan`
            : "Jumlah yang ingin dipesan";
        jumlahPesanan.value = "1";
        pilihanRasaDonat.hidden = produkDipilih !== "Donat Lumer";
        rasaDonat.forEach(input => {
            input.checked = false;
            input.setCustomValidity("");
        });
        alamatPengantaran.value = "";
        metodePembayaran.value = "";
        namaPembeli.setCustomValidity("");
        jumlahPesanan.setCustomValidity("");
        alamatPengantaran.setCustomValidity("");
        metodePembayaran.setCustomValidity("");
        perbaruiTotalPesanan();
        dialogPesanan.showModal();
        namaPembeli.focus();
    });
});

namaPembeli.addEventListener("input", () => {
    namaPembeli.setCustomValidity("");
});

rasaDonat.forEach(input => {
    input.addEventListener("change", () => {
        rasaDonat[0].setCustomValidity("");
    });
});

jumlahPesanan.addEventListener("input", () => {
    jumlahPesanan.setCustomValidity("");
    perbaruiTotalPesanan();
});

alamatPengantaran.addEventListener("input", () => {
    alamatPengantaran.setCustomValidity("");
});

metodePembayaran.addEventListener("change", () => {
    metodePembayaran.setCustomValidity("");
});

formulirPesanan.addEventListener("submit", event => {
    event.preventDefault();

    const jumlah = Number(jumlahPesanan.value);
    const total = jumlah * hargaProdukDipilih;
    const nama = namaPembeli.value.trim();
    const rasaTerpilih = Array.from(rasaDonat)
        .filter(input => input.checked)
        .map(input => input.value);
    const alamat = alamatPengantaran.value.trim();
    const pilihanPembayaran = metodePembayaran.value;

    if (!Number.isSafeInteger(jumlah) || jumlah < 1 || !Number.isSafeInteger(total)) {
        jumlahPesanan.setCustomValidity("Masukkan jumlah bulat yang valid.");
        jumlahPesanan.reportValidity();
        return;
    }

    if (!nama) {
        namaPembeli.setCustomValidity("Masukkan nama pembeli.");
        namaPembeli.reportValidity();
        return;
    }

    if (produkDipilih === "Donat Lumer" && rasaTerpilih.length === 0) {
        rasaDonat[0].setCustomValidity("Pilih minimal satu rasa donat.");
        rasaDonat[0].reportValidity();
        return;
    }

    if (!alamat) {
        alamatPengantaran.setCustomValidity("Masukkan alamat pengantaran atau tulis 'Ambil di toko'.");
        alamatPengantaran.reportValidity();
        return;
    }

    if (!pilihanPembayaran) {
        metodePembayaran.setCustomValidity("Pilih metode pembayaran terlebih dahulu.");
        metodePembayaran.reportValidity();
        return;
    }

    const pesan =
        `Halo, saya ingin memesan produk dari Lumière Bakery.

Nama pembeli: ${nama}
Nama makanan: ${produkDipilih}
${satuanProduk ? `Harga per ${satuanProduk}` : "Harga satuan"}: Rp${formatRupiah(hargaProdukDipilih)}
Jumlah pesanan: ${jumlah}${satuanProduk ? ` ${satuanProduk}` : ""}
${rasaTerpilih.length ? `Pilihan rasa: ${rasaTerpilih.join(", ")}\n` : ""}Total: Rp${formatRupiah(total)}
Alamat pengantaran: ${alamat}
Metode pembayaran: ${pilihanPembayaran}

Apakah makanan ini masih tersedia hari ini?
${pilihanPembayaran === "QRIS"
    ? "Saya akan membayar melalui QRIS. Mohon kirim kode QRIS resmi. Pesanan dikirim setelah pembayaran terverifikasi."
    : "Saya akan membayar tunai di toko sebelum pesanan diserahkan."}

Terima kasih.`;

    const linkWhatsApp =
        "https://wa.me/" + nomorWhatsApp +
        "?text=" + encodeURIComponent(pesan);

    window.location.href = linkWhatsApp;
});

[tombolTutupPesanan, tombolBatalPesanan].forEach(button => {
    button.addEventListener("click", () => dialogPesanan.close());
});

dialogPesanan.addEventListener("click", event => {
    if (event.target === dialogPesanan) {
        dialogPesanan.close();
    }
});
