const products = [
    {
        id: "tshirt-1",
        name: "T-Shirt Bangun",
        price: 65000,
        category: "T-Shirt",
        description: "Cotton combed 30s premium, nyaman untuk aktivitas harian & event.",
        images: ["images/1.jpeg", "images/1d.jpeg"],
        isFeatured: true,
        isStock: true,
        isCustom: false
    },
    {
        id: "tshirt-2",
        name: "T-Shirt Bangun Heavyweight",
        price: 75000,
        category: "T-Shirt",
        description: "Bahan lebih tebal dengan jahitan rapi untuk komunitas & kerja.",
        images: ["images/2.jpeg", "images/2.jpeg"],
        isFeatured: true,
        isStock: true,
        isCustom: false
    },
    {
        id: "custom",
        name: "Kaos Custom Design",
        price: 70000,
        category: "Custom",
        description: "Kirim desain sendiri, kami cetak dengan kualitas terbaik.",
        images: ["images/c.jpeg"],
        isFeatured: true,
        isStock: true,
        isCustom: true
    }
];

// Helper untuk format rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0
    }).format(angka);
}
