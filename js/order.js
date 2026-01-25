// order.js - LocalStorage Version (No Firestore)

(function () {
  // =========================
  // === CLOUDINARY CONFIG ===
  // =========================
  const CLOUD_NAME = "dfaraowbe";
  const UPLOAD_PRESET = "eavvapvy";
  const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;
  // =========================

  // Product mapping
  const productNames = {
    kaos: "Kaos UDB",
    workshirt: "Workshirt UDB",
    hoodie: "Hoodie UDB",
    polo: "Polo Shirt UDB",
    jaket: "Jaket UDB",
    topi: "Topi Cap UDB"
  };

  // Price mapping
  const productPrices = {
    kaos: 65000,
    workshirt: 85000,
    hoodie: 125000,
    polo: 75000,
    jaket: 150000,
    topi: 45000
  };

  let paymentProofFile = null;
  let selected =
    localStorage.getItem("selectedProduct") ||
    new URLSearchParams(window.location.search).get("product") ||
    "kaos";

  const productSelect = document.getElementById("productSelect");
  if (productSelect) productSelect.value = selected;

  function updateDpDisplay() {
    const qtyInput = document.getElementById("qty");
    if (!qtyInput) return;

    const qty = Number(qtyInput.value) || 1;
    const price = productPrices[selected] || 0;
    const total = price * qty;
    const dp = Math.ceil(total * 0.5);

    const dpElem = document.getElementById("dpAmount");
    if (dpElem) {
      dpElem.textContent =
        "Rp " +
        dp.toLocaleString("id-ID") +
        " (50% dari total Rp " +
        total.toLocaleString("id-ID") +
        ")";
    }
  }

  if (productSelect) {
    productSelect.addEventListener("change", function (e) {
      selected = e.target.value;
      localStorage.setItem("selectedProduct", selected);
      updateDpDisplay();
    });
  }

  const qtyEl = document.getElementById("qty");
  if (qtyEl) qtyEl.addEventListener("input", updateDpDisplay);

  const proofInput = document.getElementById("paymentProof");
  if (proofInput) {
    proofInput.addEventListener("change", function (e) {
      const file = e.target.files[0];
      const uploadContainer = document.getElementById("uploadProgress");
      const uploadBar = document.getElementById("uploadBar");

      if (!file) {
        paymentProofFile = null;
        if (uploadContainer) uploadContainer.classList.add("hidden");
        return;
      }
      paymentProofFile = file;
      if (uploadBar) uploadBar.style.width = "0%";
      if (uploadContainer) uploadContainer.classList.remove("hidden");
    });
  }

  window.addEventListener("load", updateDpDisplay);

  const form = document.getElementById("orderForm");
  if (!form) return;

  function withTimeout(promise, ms = 15000) {
    return Promise.race([
      promise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("upload-timeout")), ms)
      )
    ]);
  }

  async function uploadToCloudinary(file, progressBar) {
    if (!CLOUD_NAME) throw new Error("cloudinary-not-configured");

    const fd = new FormData();
    fd.append("file", file);
    fd.append("upload_preset", UPLOAD_PRESET);
    fd.append("folder", "orders");

    if (progressBar) {
      progressBar.style.width = "10%";
      progressBar.textContent = "10%";
    }

    const res = await fetch(CLOUDINARY_URL, {
      method: "POST",
      body: fd
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error("Cloudinary response error:", data);
      throw new Error(data?.error?.message || "cloudinary-upload-failed");
    }

    if (progressBar) {
      progressBar.style.width = "100%";
      progressBar.textContent = "100%";
    }

    return data.secure_url;
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const qtyVal = Number(document.getElementById("qty").value) || 1;
    const unitPrice = productPrices[selected] || 0;
    const totalPrice = unitPrice * qtyVal;
    const dpRequired = Math.ceil(totalPrice * 0.5);

    if (!document.getElementById("size").value) {
      alert("Silakan pilih ukuran!");
      return;
    }
    if (!document.getElementById("color").value) {
      alert("Silakan pilih warna!");
      return;
    }

    const submitBtn = document.querySelector('#orderForm button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = "Mengirim order...";

    const progressBar = document.getElementById("uploadBar");
    const resultEl = document.getElementById("result");
    if (resultEl) {
      resultEl.classList.remove("hidden");
      resultEl.className = "mt-6 p-4 bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-lg";
      resultEl.innerHTML = "<div class='text-center'>⏳ Sedang memproses order...</div>";
    }

    // 1. Upload Bukti (Optional)
    let buktiUrl = "-";
    let uploadStatus = "no-proof";

    if (paymentProofFile) {
      try {
        submitBtn.textContent = "Mengunggah bukti...";
        buktiUrl = await withTimeout(
          uploadToCloudinary(paymentProofFile, progressBar),
          15000
        );
        uploadStatus = "uploaded";
      } catch (uploadErr) {
        console.warn("Upload gagal:", uploadErr);
        uploadStatus = "failed";
      }
    }

    // 2. Simpan ke LocalStorage
    const order = {
      id: "ORD-" + Date.now(),
      nama: document.getElementById("nama").value,
      nim: document.getElementById("nim").value,
      kelas: document.getElementById("kelas").value,
      telepon: document.getElementById("phone").value, // Matches admin dashboard expectation
      phone: document.getElementById("phone").value,   // Dual property just in case
      produk: productNames[selected] || selected,      // Matches admin dashboard expectation
      productName: productNames[selected] || selected, // Dual property
      jumlah: qtyVal,
      qty: qtyVal,
      ukuran: document.getElementById("size").value,
      size: document.getElementById("size").value,
      warna: document.getElementById("color").value,
      color: document.getElementById("color").value,
      catatan: document.getElementById("notes").value,
      notes: document.getElementById("notes").value,
      hargaTotal: totalPrice,
      totalPrice: totalPrice,
      dpRequired: dpRequired,
      buktiUrl: buktiUrl,
      uploadStatus: uploadStatus,
      createdAt: new Date().toLocaleDateString("id-ID") + ", " + new Date().toLocaleTimeString("id-ID") // Simple string format
    };

    try {
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");
      orders.push(order);
      // Simpan max 100 order terakhir saja biar ga penuh localStorage (optional safeguard)
      if (orders.length > 200) orders.shift();
      localStorage.setItem("orders", JSON.stringify(orders));
    } catch (err) {
      alert("Gagal menyimpan ke LocalStorage (Quota exceeded?)");
      submitBtn.disabled = false;
      return;
    }

    // 3. UI Result
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;

    if (resultEl) {
      resultEl.className = "mt-6 p-6 bg-green-100 border border-green-400 text-green-800 rounded-lg";

      let msg = `<h3 class="text-xl font-bold mb-2">✓ Order Berhasil Disimpan</h3>`;
      msg += `<p class="mb-2">Terima kasih <strong>${order.nama}</strong>.</p>`;

      if (uploadStatus === "uploaded") {
        msg += `<p class="text-sm mb-2">Bukti pembayaran berhasil diupload.</p>`;
      } else if (uploadStatus === "failed") {
        msg += `<p class="text-sm text-red-600 mb-2">⚠️ Bukti GAGAL diupload, tapi order tetap tersimpan.</p>`;
      } else {
        msg += `<p class="text-sm mb-2">Tanpa bukti pembayaran.</p>`;
      }

      resultEl.innerHTML = `<div class="text-center">${msg}</div>`;
    }

    // Reset Form
    form.style.display = "none";
    paymentProofFile = null;
    if (proofInput) proofInput.value = "";
    if (uploadBar && uploadBar.parentElement) uploadBar.parentElement.classList.add("hidden");

  });

  const cancelBtn = document.getElementById("cancelBtn");
  if (cancelBtn) cancelBtn.addEventListener("click", () => window.history.back());

  const backBtn = document.getElementById("backBtn");
  if (backBtn) backBtn.addEventListener("click", () => window.history.back());

})();
