/* =====================================================
   FIREBASE CONFIG — RYEDZ.ID
   Tempel konfigurasi Firebase Anda di bawah ini.
   Ambil dari: Firebase Console → Project Settings →
   General → Your apps → SDK setup and configuration
===================================================== */

// TODO: Ganti dengan config Firebase project Anda
const firebaseConfig = {
  apiKey: "PASTE_API_KEY_DISINI",
  authDomain: "PASTE_AUTH_DOMAIN_DISINI",
  projectId: "PASTE_PROJECT_ID_DISINI",
  storageBucket: "PASTE_STORAGE_BUCKET_DISINI",
  messagingSenderId: "PASTE_SENDER_ID_DISINI",
  appId: "PASTE_APP_ID_DISINI"
};

/* -----------------------------------------------------
   Status koneksi Firebase.
   Selama firebaseConfig di atas belum diisi, website akan
   otomatis berjalan dalam MODE DEMO memakai data dummy
   dan localStorage, supaya tetap bisa dicoba tanpa backend.
----------------------------------------------------- */
const RYEDZ_DEMO_MODE = firebaseConfig.apiKey.startsWith("PASTE_");

let ryedzApp = null;
let ryedzAuth = null;
let ryedzDb = null;
let ryedzStorage = null;

// Inisialisasi Firebase hanya jika config sudah diisi dan SDK sudah dimuat
if (!RYEDZ_DEMO_MODE && typeof firebase !== "undefined") {
  try {
    ryedzApp = firebase.initializeApp(firebaseConfig);
    ryedzAuth = firebase.auth();
    ryedzDb = firebase.firestore();
    ryedzStorage = firebase.storage();
    console.log("[Ryedz.id] Firebase terhubung.");
  } catch (err) {
    console.error("[Ryedz.id] Gagal inisialisasi Firebase:", err);
  }
} else {
  console.log("[Ryedz.id] Berjalan dalam MODE DEMO (localStorage). Isi js/firebase-config.js untuk mengaktifkan Firebase.");
}
