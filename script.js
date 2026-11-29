
// ===================================
// KONFIGURASI SUPABASE
// ===================================

const SUPABASE_URL = "https://btalrrhhwlwzozghbgrj.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_u16RS9C4PoORA3-LCBUBAQ_SOjXiHRr";

// GANTI DENGAN UID ADMINISTRATOR DARI SUPABASE
const ADMIN_UID = "8105e12e-d914-4113-8406-a1f26f8a7e3b";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

// ===================================
// ELEMEN LOGIN
// ===================================

const loginForm = document.getElementById("loginForm");
const loginSection = document.getElementById("loginSection");
const pesanLogin = document.getElementById("pesanLogin");
const loginButton = document.getElementById("loginButton");

// ===================================
// MEMERIKSA AKSES ADMINISTRATOR
// ===================================

async function periksaAdmin(user) {
    if (!user || user.id !== ADMIN_UID) {
        await supabaseClient.auth.signOut();

        if (pesanLogin) {
            pesanLogin.textContent =
                "Akun ini tidak memiliki akses administrator.";
        }

        if (loginSection) {
            loginSection.style.display = "block";
        }

        return false;
    }

    if (loginSection) {
        loginSection.style.display = "none";
    }

    await ambilDataPegawai();

    return true;
}

// ===================================
// PROSES LOGIN ADMINISTRATOR
// ===================================

loginForm?.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("emailLogin").value;
    const password = document.getElementById("passwordLogin").value;

    loginButton.disabled = true;
    loginButton.textContent = "Memproses...";

    pesanLogin.textContent = "";

    try {
        const { data, error } = await supabaseClient.auth
            .signInWithPassword({
                email: email,
                password: password
            });

        if (error) {
            pesanLogin.textContent = "Login gagal: " + error.message;
            return;
        }

        if (ADMIN_UID === "GANTI_DENGAN_UID_ADMIN") {
            await supabaseClient.auth.signOut();
            pesanLogin.textContent =
                "UID administrator belum dikonfigurasi.";
            return;
        }

        await periksaAdmin(data.user);

    } catch (error) {
        console.error("Kesalahan login:", error);
        pesanLogin.textContent = "Terjadi kesalahan saat login.";
    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Login";
    }
});

// ===================================
// MENGAMBIL DATA PEGAWAI
// ===================================

let dataPegawai = [];

async function ambilDataPegawai() {
    const tabel = document.getElementById("tabelPegawai");

    if (!tabel) return;

    tabel.innerHTML = `
        <tr>
            <td colspan="6">Sedang mengambil data...</td>
        </tr>
    `;

    const { data, error } = await supabaseClient
        .from("pegawai")
        .select("*")
        .order("id", { ascending: true });

    if (error) {
        console.error("Kesalahan:", error.message);

        tabel.innerHTML = `
            <tr>
                <td colspan="6">Gagal mengambil data pegawai.</td>
            </tr>
        `;

        return;
    }

    dataPegawai = data || [];

    tampilkanDataPegawai(dataPegawai);
    hitungStatistik(dataPegawai);
}

// ===================================
// MENAMPILKAN DATA PEGAWAI
// ===================================

function tampilkanDataPegawai(data) {
    const tabel = document.getElementById("tabelPegawai");

    if (!tabel) return;

    if (data.length === 0) {
        tabel.innerHTML = `
            <tr>
                <td colspan="6">Data pegawai belum tersedia.</td>
            </tr>
        `;
        return;
    }

    tabel.innerHTML = data.map((pegawai, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${escapeHTML(pegawai.nip)}</td>
            <td>${escapeHTML(pegawai.nama)}</td>
            <td>${escapeHTML(pegawai.jabatan || "-")}</td>
            <td>${escapeHTML(pegawai.unit_kerja || "-")}</td>
            <td>${escapeHTML(pegawai.status_kepegawaian || "-")}</td>
        </tr>
    `).join("");
}

// ===================================
// MENGHITUNG STATISTIK
// ===================================

function hitungStatistik(data) {
    const total = data.length;

    const tetap = data.filter(
        pegawai => pegawai.status_kepegawaian === "Tetap"
    ).length;

    const kontrak = data.filter(
        pegawai => pegawai.status_kepegawaian === "Kontrak"
    ).length;

    document.getElementById("totalPegawai").textContent = total;
    document.getElementById("pegawaiTetap").textContent = tetap;
    document.getElementById("pegawaiKontrak").textContent = kontrak;
}

// ===================================
// PENCARIAN PEGAWAI
// ===================================

document.getElementById("pencarian")?.addEventListener(
    "input",
    function() {
        const kataKunci = this.value.toLowerCase();

        const hasil = dataPegawai.filter(pegawai =>
            (pegawai.nama || "").toLowerCase().includes(kataKunci) ||
            (pegawai.nip || "").toLowerCase().includes(kataKunci)
        );

        tampilkanDataPegawai(hasil);
    }
);

// ===================================
// MEMBERSIHKAN TEKS HTML
// ===================================

function escapeHTML(teks) {
    return String(teks ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ===================================
// MEMERIKSA SESSION SAAT HALAMAN DIBUKA
// ===================================

async function mulaiAplikasi() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error("Gagal memeriksa session:", error.message);
        return;
    }

    if (data.session) {
        if (ADMIN_UID === "GANTI_DENGAN_UID_ADMIN") {
            await supabaseClient.auth.signOut();
            return;
        }

        await periksaAdmin(data.session.user);
    }
}

mulaiAplikasi();