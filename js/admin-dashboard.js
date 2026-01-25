// admin-dashboard.js - LocalStorage Version

(function () {
  // === 1. CEK AUTH (Simple) ===
  const session = localStorage.getItem('adminSession');
  if (!session) {
    alert('Anda belum login!');
    window.location.href = 'login.html';
    return;
  }

  const userSession = JSON.parse(session);
  const adminNameEl = document.getElementById("adminName");
  if (adminNameEl) {
    adminNameEl.textContent = `👤 ${userSession.username || 'Admin'}`;
  }

  // === 2. LOAD DATA DARI LOCALSTORAGE ===
  function getOrders() {
    return JSON.parse(localStorage.getItem('orders') || '[]');
  }

  function renderOrders() {
    const orders = getOrders();
    // Sort descending by date (newest first)
    // Asumsi createdAt string format locale ID, agak susah sort string, 
    // tapi karena data baru di push ke array, kita bisa reverse array nya.
    // Atau kalau mau proper sort, simpan timestamp di object order.
    // Di login.js/order.js kita simpan createdAt sebagai string locale. 
    // Kita reverse saja biar yang baru tampil diatas (asumsi push).
    const reversedOrders = [...orders].reverse();

    const ordersTable = document.getElementById('ordersTable');
    const emptyState = document.getElementById('emptyState');

    if (!reversedOrders || reversedOrders.length === 0) {
      ordersTable.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      calculateStats([]);
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    ordersTable.innerHTML = reversedOrders.map((order, idx) => `
      <tr class="hover:bg-gray-50 transition">
        <td class="py-3 px-4 text-gray-700">${idx + 1}</td>
        <td class="py-3 px-4 text-gray-700 font-medium">${order.nama || '-'}</td>
        <td class="py-3 px-4 text-gray-700">${order.productName || order.produk || '-'}</td>
        <td class="py-3 px-4 text-gray-700">
          <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
            ${order.qty || order.jumlah || 1} pcs
          </span>
        </td>
        <td class="py-3 px-4 text-gray-700">${order.size || order.ukuran || '-'}</td>
        <td class="py-3 px-4 text-gray-600 text-sm">
          ${order.createdAt || '-'}
        </td>
        <td class="py-3 px-4">
          <button class="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
            onclick="viewOrderDetailLocal(${orders.length - 1 - idx})"> <!-- Index asli sebelum reverse -->
            Lihat
          </button>
        </td>
      </tr>
    `).join('');

    calculateStats(orders);
  }

  function calculateStats(orders) {
    const now = new Date();
    // Format tanggal locale ID string "D/M/YYYY, HH.mm.ss" roughly
    // Kita coba simple parsing atau string matching untuk "Today"
    const dateStringToday = now.toLocaleDateString('id-ID'); // e.g., "25/1/2026"

    document.getElementById('totalOrders').textContent = orders.length;

    const todayOrders = orders.filter(o => {
      // o.createdAt string: "25/1/2026, 19.30.00"
      if (!o.createdAt) return false;
      return o.createdAt.split(',')[0] === dateStringToday; // Simple check
    }).length;
    document.getElementById('todayOrders').textContent = todayOrders;

    const totalRevenue = orders.reduce((sum, order) => sum + (order.totalPrice || order.hargaTotal || 0), 0);
    document.getElementById('totalRevenue').textContent = 'Rp ' + totalRevenue.toLocaleString('id-ID');

    const uniqueCustomers = new Set(orders.map(o => o.nama)).size;
    document.getElementById('totalCustomers').textContent = uniqueCustomers;

    const productStats = {};
    orders.forEach(order => {
      const key = order.productName || order.product || 'Unknown';
      productStats[key] = (productStats[key] || 0) + (order.qty || order.jumlah || 1);
    });

    const statsContainer = document.getElementById('productStats');
    if (statsContainer) {
      statsContainer.innerHTML = Object.entries(productStats)
        .sort((a, b) => b[1] - a[1])
        .map(([product, qty]) => `
          <div class="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
            <span class="font-medium text-gray-700">${product}</span>
            <span class="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-semibold">
              ${qty} pcs
            </span>
          </div>
        `).join('');
    }

    const topProd = Object.entries(productStats).sort((a, b) => b[1] - a[1])[0];
    const topProdContainer = document.getElementById('topProduct');
    if (topProd && topProdContainer) {
      topProdContainer.innerHTML = `
        <div class="text-center">
          <p class="text-3xl mb-2">🏆</p>
          <p class="text-lg font-bold text-gray-800">${topProd[0]}</p>
          <p class="text-sm text-gray-600 mt-1">${topProd[1]} unit terjual</p>
        </div>
      `;
    }

    const lastUpdate = document.getElementById('lastUpdate');
    if (lastUpdate) lastUpdate.textContent = new Date().toLocaleTimeString('id-ID');
  }

  // Global function untuk onclick
  window.viewOrderDetailLocal = function (index) {
    const orders = getOrders();
    const o = orders[index];
    if (!o) { alert('Order tidak ditemukan'); return; }

    alert(`
📋 Detail Order

Nama: ${o.nama || '-'}
NIM: ${o.nim || '-'}
Kelas: ${o.kelas || '-'}
Telepon: ${o.telepon || o.phone || '-'}

Produk: ${o.produk || o.productName || '-'}
Jumlah: ${o.jumlah || o.qty || 1} pcs
Ukuran: ${o.ukuran || o.size || '-'}
Warna: ${o.warna || o.color || '-'}

Catatan: ${o.catatan || o.notes || '-'}
DP: Rp ${(o.dp || o.dpRequired || 0).toLocaleString('id-ID')}
Total: Rp ${(o.hargaTotal || o.totalPrice || 0).toLocaleString('id-ID')}
Waktu: ${o.createdAt || '-'}

Bukti: ${o.buktiUrl || '-'}
    `);
  };

  // === 3. EVENT LISTENERS ===
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function () {
      if (confirm('Apakah Anda yakin ingin logout?')) {
        localStorage.removeItem('adminSession');
        window.location.href = 'index.html';
      }
    });
  }

  const refreshBtn = document.getElementById('refreshBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', function () {
      this.textContent = '⏳ Loading...';
      setTimeout(() => {
        renderOrders();
        this.textContent = '🔄 Refresh';
      }, 500); // Fake delay
    });
  }

  const downloadBtn = document.getElementById('downloadBtn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function () {
      const orders = getOrders();
      if (!orders || orders.length === 0) { alert('Tidak ada data order untuk didownload'); return; }

      const headers = ['No.', 'Nama', 'NIM', 'Telepon', 'Produk', 'Jumlah', 'Ukuran', 'Warna', 'Total', 'Tanggal Order', 'Bukti URL'];
      const rows = orders.map((o, idx) => [
        idx + 1,
        o.nama || '-',
        o.nim || '-',
        o.telepon || o.phone || '-',
        o.produk || o.productName || '-',
        o.jumlah || o.qty || 1,
        o.ukuran || o.size || '-',
        o.warna || o.color || '-',
        'Rp ' + (o.hargaTotal || o.totalPrice || 0).toLocaleString('id-ID'),
        o.createdAt || '-',
        o.buktiUrl || '-'
      ]);

      let csvContent = 'REKAP ORDER MERCHANDISE UDB\n';
      csvContent += 'Dibuat: ' + new Date().toLocaleString('id-ID') + '\n\n';
      csvContent += headers.map(h => '"' + h + '"').join(',') + '\n';
      csvContent += rows.map(row => row.map(cell => '"' + String(cell).replace(/"/g, '""') + '"').join(',')).join('\n');

      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', 'Rekap_Order_' + new Date().toISOString().split('T')[0] + '.csv');
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }

  // Init
  renderOrders();

  // Auto refresh interval (optional but good)
  setInterval(renderOrders, 5000);

})();
