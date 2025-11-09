const btn = document.getElementById("fetchBtn");
const input = document.getElementById("videoUrl");
const result = document.getElementById("result");

function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(() => {
    // Create a custom notification instead of alert
    const notification = document.createElement("div");
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #28a745, #20c997);
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      font-weight: 500;
      z-index: 1000;
      animation: slideInRight 0.3s ease-out;
    `;
    notification.innerHTML = "✅ Copied to clipboard!";
    document.body.appendChild(notification);

    // Add animation keyframes dynamically if not already added
    if (!document.getElementById("notification-styles")) {
      const style = document.createElement("style");
      style.id = "notification-styles";
      style.textContent = `
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
        @keyframes slideOutRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }

    setTimeout(() => {
      notification.style.animation = "slideOutRight 0.3s ease-out";
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 2000);
  });
}

// Fungsi bantu: konversi ISO date ke GMT+7
function convertToGMT7(isoDate) {
  // isoDate: "2025-10-18T05:00:31-07:00"
  const parts = isoDate.split("T");
  const datePart = parts[0]; // "2025-10-18"
  const timePart = parts[1].split("-")[0]; // "05:00:31", ambil sebelum "-07:00"
  const [h, m, s] = timePart.split(":").map(Number);

  // buat objek Date tanpa offset
  const d = new Date(datePart);
  d.setHours(h + 14); // tambah 14 jam ke jam
  d.setMinutes(m);
  d.setSeconds(s);

  // format YYYY-MM-DD HH:mm:ss
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd} ${hh}:${min}:${ss}`;
}

btn.addEventListener("click", async () => {
  const value = input.value.trim();
  if (!value) {
    // Create a custom error notification
    const notification = document.createElement("div");
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: linear-gradient(135deg, #dc3545, #c82333);
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      font-weight: 500;
      z-index: 1000;
      animation: slideInRight 0.3s ease-out;
    `;
    notification.innerHTML = "⚠️ Masukkan URL atau Video ID YouTube";
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = "slideOutRight 0.3s ease-out";
      setTimeout(() => {
        document.body.removeChild(notification);
      }, 300);
    }, 3000);
    return;
  }

  // Show loading state
  btn.disabled = true;
  btn.innerHTML = '<span class="loading"></span>Mengambil Data...';
  result.innerHTML = "";

  try {
    const res = await axios.get(`https://get-ytapi.vercel.app/api/video?id=${encodeURIComponent(value)}`);
    const data = res.data;

    // Render field ke HTML
    result.innerHTML = `
  <div class="result-row">
    <span class="label">Judul:</span>
    <div class="value"><br/> ${data.title}
      <button class="copy-btn" onclick="copyToClipboard('${data.title.replace(/'/g, "\\'").replace(/"/g, '\\"')}')">Copy</button>
    </div>
  </div>

  <div class="result-row">
    <span class="label">Channel:</span>
    <div class="value"><br/> ${data.channel}
      <button class="copy-btn" onclick="copyToClipboard('${data.channel.replace(/'/g, "\\'").replace(/"/g, '\\"')}')">Copy</button>
    </div>
  </div>

  <div class="result-row">
    <span class="label">Kategori:</span>
    <div class="value"><br/> ${data.category}
      <button class="copy-btn" onclick="copyToClipboard('${data.category.replace(/'/g, "\\'").replace(/"/g, '\\"')}')">Copy</button>
    </div>
  </div>

  <div class="result-row">
    <span class="label">Waktu Publish:</span>
    <div class="value"><br/> ${convertToGMT7(data.publishDate)}
      <button class="copy-btn" onclick="copyToClipboard('${convertToGMT7(data.publishDate).replace(/'/g, "\\'").replace(/"/g, '\\"')}')">Copy</button>
    </div>
  </div>

  <div class="result-row">
    <span class="label">Tags:</span>
    <div class="value"><br/> ${data.tags.join(", ")}
      <button class="copy-btn" onclick="copyToClipboard('${data.tags.join(", ").replace(/'/g, "\\'").replace(/"/g, '\\"')}')">Copy</button>
    </div>
  </div>

  <div class="result-row">
    <span class="label">Deskripsi:</span>
    <div class="value"><br/>${data.description}
      <button class="copy-btn" onclick="copyToClipboard(\`${data.description.replace(/`/g, "\\`").replace(/\$/g, "\\$")}\`)">Copy</button>
    </div>
  </div>
`;

    // Fungsi copy
  } catch (err) {
    result.innerHTML = `
      <div class="result-row" style="animation: fadeIn 0.5s ease-out;">
        <div class="value" style="color: #dc3545; text-align: center; padding: 1.5rem;">
          ❌ Terjadi error: ${err.response?.data?.error || err.message}
        </div>
      </div>
    `;
  } finally {
    // Reset button state
    btn.disabled = false;
    btn.innerHTML = "Dapatkan Detail";
  }
});
