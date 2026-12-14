// ===== HITUNG UMUR OTOMATIS =====
// Menerima id "birthDate" maupun "birtDate" (salah ketik di HTML lama)
const inputLahir =
  document.getElementById("birthDate") || document.getElementById("birtDate");

function updateAge() {
  const ageDisplay = document.getElementById("age");
  const ageDetail = document.getElementById("ageDetail");
  if (!inputLahir || !ageDisplay || !ageDetail) return;

  // Nilai input tanggal selalu berurutan tahun-bulan-hari
  const [year, month, day] = inputLahir.value.split("-").map(Number);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  // Kosong atau tanggal di masa depan
  if (!inputLahir.value || new Date(year, month - 1, day) > today) {
    ageDisplay.textContent = "—";
    ageDetail.textContent = "—";
    return;
  }

  // Tanggal lahir digeser n bulan (aman untuk tanggal 29, 30, 31)
  const geser = (n) => {
    const akhirBulan = new Date(year, month + n, 0).getDate();
    return new Date(year, month - 1 + n, Math.min(day, akhirBulan));
  };

  let totalBulan =
    (today.getFullYear() - year) * 12 + (today.getMonth() - (month - 1));
  if (geser(totalBulan) > today) totalBulan--;

  const hari = Math.round((today - geser(totalBulan)) / 86400000);

  ageDisplay.textContent = `${Math.floor(totalBulan / 12)} tahun`;
  ageDetail.textContent = `${totalBulan % 12} bulan ${hari} hari`;
}

// ===== TAMPILAN TANGGAL LAHIR (tanggal/bulan/tahun) =====
function siapkanTanggalLahir() {
  if (!inputLahir) return;

  let tombol = document.getElementById("btnLahir");
  let teks = document.getElementById("teksLahir");

  // Buat tombol otomatis jika belum ada di HTML
  if (!tombol || !teks) {
    tombol = document.createElement("button");
    tombol.type = "button";
    tombol.id = "btnLahir";
    tombol.className = "btn";
    teks = document.createElement("span");
    teks.id = "teksLahir";
    tombol.append(teks, " 📅");
    inputLahir.before(tombol);
  }

  // Sembunyikan kotak bawaan browser, kalendernya tetap dipakai
  inputLahir.type = "date";
  inputLahir.tabIndex = -1;
  inputLahir.setAttribute("aria-hidden", "true");
  inputLahir.style.cssText =
    "position:absolute;width:1px;height:1px;opacity:0;pointer-events:none";

  const tampil = () => {
    const [y, m, d] = inputLahir.value.split("-");
    teks.textContent = y ? `${d}/${m}/${y}` : "Pilih tanggal";
    updateAge();
  };

  tombol.addEventListener("click", () => inputLahir.showPicker());
  inputLahir.addEventListener("input", tampil);
  tampil();
}

siapkanTanggalLahir();

// ===== JAM DAN TANGGAL =====
let tanggalTerakhir = "";

function updateJam() {
  const jam = document.getElementById("jam");
  const tanggal = document.getElementById("tanggal");
  if (!jam || !tanggal) return;

  const now = new Date();
  jam.textContent = [now.getHours(), now.getMinutes(), now.getSeconds()]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");

  const teksTanggal = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  // Saat hari berganti, perbarui tanggal dan umur
  if (teksTanggal !== tanggalTerakhir) {
    tanggalTerakhir = teksTanggal;
    tanggal.textContent = teksTanggal;
    updateAge();
  }
}

updateJam();
setInterval(updateJam, 1000);

// ===== MODE GELAP / TERANG =====
const btnTema = document.getElementById("btnTema");
function setTema(gelap) {
  document.body.classList.toggle("gelap", gelap);
  btnTema.textContent = gelap ? "☀️ Mode terang" : "🌙 Mode gelap";
  btnTema.setAttribute("aria-pressed", String(gelap));
  try {
    localStorage.setItem("tema", gelap ? "gelap" : "terang");
  } catch (e) {
    /* abaikan */
  }
}
let temaTersimpan = null;
try {
  temaTersimpan = localStorage.getItem("tema");
} catch (e) {
  /* abaikan */
}
setTema(temaTersimpan === "gelap");
btnTema.addEventListener("click", () =>
  setTema(!document.body.classList.contains("gelap")),
);

// ===== TAB RIWAYAT PENDIDIKAN =====
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => {
      t.classList.remove("aktif");
      t.setAttribute("aria-selected", "false");
    });
    panels.forEach((p) => p.classList.remove("aktif"));
    tab.classList.add("aktif");
    tab.setAttribute("aria-selected", "true");
    document.getElementById("tab-" + tab.dataset.tab).classList.add("aktif");
  });
});

// ===== DATA KEAHLIAN =====
const dataKeahlian = [
  { nama: "HTML & CSS", level: 70 },
  { nama: "JavaScript", level: 10 },
  { nama: "ESP32 / Mikrokontroler", level: 10 },
  { nama: "Jaringan Komputer", level: 10 },
  { nama: "Cybersecurity (dasar)", level: 10 },
];

const daftarSkill = document.getElementById("daftarSkill");
dataKeahlian.forEach((skill, i) => {
  const li = document.createElement("li");
  li.style.animationDelay = i * 0.1 + "s";
  li.innerHTML =
    '<div class="skill-top"><span>' +
    skill.nama +
    "</span><span>" +
    skill.level +
    "%</span></div>" +
    '<div class="bar"><span data-level="' +
    skill.level +
    '"></span></div>';
  daftarSkill.appendChild(li);
});
// Animasi bar saat halaman siap
requestAnimationFrame(() => {
  setTimeout(() => {
    document.querySelectorAll(".bar span").forEach((b) => {
      b.style.width = b.dataset.level + "%";
    });
  }, 100);
});

// ===== 6. VALIDASI FORM (pesan di halaman, tanpa alert) =====
const form = document.getElementById("formKontak");
const pesanForm = document.getElementById("pesanForm");
const polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function tampilPesan(teks, jenis) {
  pesanForm.textContent = teks;
  pesanForm.className = "pesan-form " + jenis;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const kolom = ["nama", "email", "subjek", "pesan"];
  kolom.forEach((id) => document.getElementById(id).classList.remove("salah"));

  for (const id of kolom) {
    const el = document.getElementById(id);
    if (el.value.trim() === "") {
      el.classList.add("salah");
      el.focus();
      tampilPesan("Kolom " + id + " tidak boleh kosong.", "error");
      return;
    }
  }
  const emailEl = document.getElementById("email");
  if (!polaEmail.test(emailEl.value.trim())) {
    emailEl.classList.add("salah");
    emailEl.focus();
    tampilPesan("Format email tidak valid. Contoh: nama@email.com", "error");
    return;
  }
  tampilPesan(
    "Terima kasih, " +
      document.getElementById("nama").value.trim() +
      "! Pesan Anda berhasil dikirim.",
    "sukses",
  );
  form.reset();
});

// ===== 7. TOMBOL KEMBALI KE ATAS =====
const btnAtas = document.getElementById("btnAtas");
window.addEventListener("scroll", () => {
  btnAtas.classList.toggle("tampil", window.scrollY > 300);
});
btnAtas.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" }),
);
