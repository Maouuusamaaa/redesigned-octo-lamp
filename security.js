const Security = {
    violationCount: 0,
    violationLogs: [],
    isExamActive: false,

    init() {
        // 1. Deteksi jika tab kehilangan fokus (pindah aplikasi/tab)
        window.addEventListener('blur', () => {
            if (this.isExamActive) {
                this.recordViolation("Pindah aplikasi atau tab browser");
            }
        });

        // 2. Deteksi jika layar disembunyikan (minimize/pindah tab)
        document.addEventListener('visibilitychange', () => {
            if (document.hidden && this.isExamActive) {
                this.recordViolation("Halaman ujian tidak terlihat (Minimize/Tab)");
            }
        });

        // 3. Mencegah Klik Kanan (mencegah inspeksi kode)
        document.addEventListener('contextmenu', (e) => {
            if (this.isExamActive) e.preventDefault();
        });

        // 4. Mencegah Shortcut Copy/Paste/Print Screen
        document.addEventListener('keydown', (e) => {
            if (!this.isExamActive) return;
            
            // Block Ctrl+C, Ctrl+V, Ctrl+U (view source), F12 (DevTools)
            if (e.ctrlKey && (e.key === 'c' || e.key === 'v' || e.key === 'u' || e.key === 'p')) {
                e.preventDefault();
                this.recordViolation(`Mencoba akses shortcut keyboard (Ctrl+${e.key.toUpperCase()})`);
            }
            if (e.key === 'F12') {
                e.preventDefault();
            }
        });
    },

    recordViolation(reason) {
        this.violationCount++;
        const time = new Date().toLocaleTimeString('id-ID');
        const logEntry = `${time} - ${reason}`;
        this.violationLogs.push(logEntry);

        // Update tampilan di UI
        const vCountEl = document.getElementById('v-count');
        if (vCountEl) vCountEl.innerText = this.violationCount;

        // Munculkan Overlay Peringatan
        const overlay = document.getElementById('security-overlay');
        if (overlay) overlay.style.display = 'flex';
        
        console.warn("Pelanggaran dicatat:", logEntry);
    },

    closeWarning() {
        const overlay = document.getElementById('security-overlay');
        if (overlay) overlay.style.display = 'none';
    },

    activate() {
        this.isExamActive = true;
        this.violationCount = 0;
        this.violationLogs = [];
        console.log("Sistem Keamanan Aktif");
    },

    deactivate() {
        this.isExamActive = false;
        console.log("Sistem Keamanan Nonaktif");
    },

    getReport() {
        return {
            total: this.violationCount,
            logs: this.violationLogs
        };
    }
};

// Jalankan inisialisasi saat script dimuat
Security.init();
