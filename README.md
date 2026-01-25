# 🦅 Bangun Apparel — Merchandise Order System

![Project Badge](https://img.shields.io/badge/Status-Active-success?style=for-the-badge&logo=meduza)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)
![Tech](https://img.shields.io/badge/Tech-HTML%20%7C%20Tailwind%20%7C%20JS-informational?style=for-the-badge)

> **Platform pemesanan merchandise yang modern, cepat, dan responsif. Didesain untuk komunitas dan organisasi masa kini.**

---

## ✨ Features

🎨 **Modern UI/UX**
Tampilan antarmuka yang bersih, responsif, dan estetik menggunakan Tailwind CSS.

📱 **Responsive Design**
Dioptimalkan untuk berbagai perangkat, dari smartphone hingga desktop.

🛍️ **User-Friendly Shop**
Katalog produk yang interaktif dengan navigasi yang mudah dan galeri foto produk.

🚀 **Local Logic System**
Sistem berjalan cepat tanpa backend kompleks, menggunakan **LocalStorage** untuk manajemen data order.

👮 **Admin Dashboard**
Panel admin lengkap untuk memonitor pesanan, melihat statistik penjualan, dan export data ke CSV.

---

## 📸 Screenshots

| Landing Page | Admin Dashboard |
|:---:|:---:|
| <img src="images/1.jpeg" width="300" alt="Home"> | <img src="images/2.jpeg" width="300" alt="Admin"> |

_(Note: Ganti path gambar di atas dengan screenshot asli proyek jika tersedia)_

---

## 🛠️ Tech Stack

*   **HTML5** — Semantic Markup
*   **Tailwind CSS** — Utility-first Styling
*   **JavaScript (ES6+)** — Client-side Logic
*   **LocalStorage** — Local Data Persistence
*   **Cloudinary** — Image Management (Optional for proofs)
*   **AOS** — Scroll Animations

---

## 🚀 Getting Started

Sistem ini didesain untuk berjalan secara **serverless** (local-first). Anda bisa menjalankannya langsung di browser atau menggunakan Live Server.

### Installation

1.  **Clone repository**
    ```bash
    git clone https://github.com/Kaa278/pre-order.git
    cd pre-order
    ```

2.  **Run Project**
    *   Buka `index.html` langsung di browser, ATAU
    *   Gunakan Extension **Live Server** di VS Code.

### 🔑 Admin Credentials

Untuk masuk ke halaman Admin Dashboard (`login.html`):

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `admin` |

> ⚠️ **Note**: Data disimpan di **LocalStorage** browser. Jika cache dibersihkan atau ganti browser, data akan hilang.

---

## 📁 Project Structure

```bash
pre-order/
├── index.html           # Landing Page
├── produk.html          # Katalog Produk
├── detail.html          # Detail Produk
├── order.html           # Form Order (Maintenance Mode)
├── login.html           # Login Admin
├── admin_dashboard.html # Panel Admin
├── css/
│   └── styles.css       # Custom Styles
└── js/
    ├── login.js         # Auth Logic
    ├── order.js         # Order Processing
    ├── admin-dashboard.js # Dashboard Stats
    └── products.js      # Product Data
```

---

## ❤️ Credits

Dibuat dengan semangat untuk kemudahan manajemen merchandise.
**© 2025 Bangun Apparel.**
